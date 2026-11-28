import { useEffect, useRef, useState } from 'react';
import * as THREE from 'three';
import {
  ILLUSTRATIVE_GLOBE_ARCS,
  ILLUSTRATIVE_GLOBE_NODES,
  WORLD_CONTINENT_POLYGONS,
} from '../../config/worldLandData';

export interface GlobalNetworkGlobeProps {
  isDark: boolean;
  reducedMotion: boolean;
  pointerOffsetRef: React.MutableRefObject<{ x: number; y: number }>;
}

const GLOBE_RADIUS = 2.45;
const PARTICLES_PER_ARC = 3;

function detectSoftwareWebGL(): boolean {
  if (typeof document === 'undefined') return false;
  try {
    const probe = document.createElement('canvas');
    const gl = (probe.getContext('webgl2') ||
      probe.getContext('webgl') ||
      probe.getContext('experimental-webgl')) as
      | WebGL2RenderingContext
      | WebGLRenderingContext
      | null;
    if (!gl) return true;
    const ext = gl.getExtension('WEBGL_debug_renderer_info');
    const param = ext ? ext.UNMASKED_RENDERER_WEBGL : gl.RENDERER;
    const gpu = String(gl.getParameter(param) || '');
    gl.getExtension('WEBGL_lose_context')?.loseContext();
    return /SwiftShader|llvmpipe|softpipe|Software|Basic Render/i.test(gpu);
  } catch {
    return true;
  }
}

function latLonToVec3(latDeg: number, lonDeg: number, radius: number, out = new THREE.Vector3()): THREE.Vector3 {
  const phi = THREE.MathUtils.degToRad(90 - latDeg);
  const theta = THREE.MathUtils.degToRad(lonDeg + 180);
  out.set(
    -radius * Math.sin(phi) * Math.cos(theta),
    radius * Math.cos(phi),
    radius * Math.sin(phi) * Math.sin(theta)
  );
  return out;
}

function createProceduralEarthDataTexture(maxAnisotropy: number): THREE.CanvasTexture {
  const width = 2048;
  const height = 1024;
  const canvas = document.createElement('canvas');
  canvas.width = width;
  canvas.height = height;
  const ctx = canvas.getContext('2d');

  if (ctx) {
    ctx.fillStyle = '#000000';
    ctx.fillRect(0, 0, width, height);

    const project = (lon: number, lat: number): [number, number] => [
      ((lon + 180) / 360) * width,
      ((90 - lat) / 180) * height,
    ];

    ctx.strokeStyle = 'rgb(0, 0, 155)';
    ctx.lineWidth = 1.2;
    for (let lat = -60; lat <= 75; lat += 15) {
      const y = ((90 - lat) / 180) * height;
      ctx.beginPath();
      ctx.moveTo(0, y);
      ctx.lineTo(width, y);
      ctx.stroke();
    }
    for (let lon = -180; lon <= 180; lon += 20) {
      const x = ((lon + 180) / 360) * width;
      ctx.beginPath();
      ctx.moveTo(x, 0);
      ctx.lineTo(x, height);
      ctx.stroke();
    }

    ctx.save();
    ctx.globalCompositeOperation = 'lighter';
    ctx.fillStyle = 'rgb(255, 0, 0)';
    ctx.lineJoin = 'round';
    ctx.lineCap = 'round';

    for (const poly of WORLD_CONTINENT_POLYGONS) {
      if (poly.length < 3) continue;
      ctx.beginPath();
      poly.forEach(([lon, lat], idx) => {
        const [x, y] = project(lon, lat);
        if (idx === 0) ctx.moveTo(x, y);
        else ctx.lineTo(x, y);
      });
      ctx.closePath();
      ctx.fill();
    }

    ctx.strokeStyle = 'rgb(0, 230, 0)';
    ctx.lineWidth = 3.2;
    for (const poly of WORLD_CONTINENT_POLYGONS) {
      if (poly.length < 3) continue;
      ctx.beginPath();
      poly.forEach(([lon, lat], idx) => {
        const [x, y] = project(lon, lat);
        if (idx === 0) ctx.moveTo(x, y);
        else ctx.lineTo(x, y);
      });
      ctx.closePath();
      ctx.stroke();
    }
    ctx.restore();
  }

  const texture = new THREE.CanvasTexture(canvas);
  texture.wrapS = THREE.RepeatWrapping;
  texture.wrapT = THREE.ClampToEdgeWrapping;
  texture.minFilter = THREE.LinearMipmapLinearFilter;
  texture.magFilter = THREE.LinearFilter;
  texture.anisotropy = Math.min(maxAnisotropy, 8);
  texture.needsUpdate = true;
  return texture;
}

const GLOBE_VERTEX_SHADER = /* glsl */ `
  varying vec2 vUv;
  varying vec3 vNormalWorld;
  varying vec3 vViewDir;
  varying float vWorldY;

  void main() {
    vUv = uv;
    vec4 worldPos = modelMatrix * vec4(position, 1.0);
    vWorldY = worldPos.y;
    vNormalWorld = normalize(mat3(modelMatrix) * normal);
    vViewDir = normalize(cameraPosition - worldPos.xyz);
    gl_Position = projectionMatrix * viewMatrix * worldPos;
  }
`;

const GLOBE_FRAGMENT_SHADER = /* glsl */ `
  uniform sampler2D uEarthMap;
  uniform float uThemeMix; // 0.0 = Dark Mode, 1.0 = Light Mode
  uniform float uFadeBottomY;
  uniform float uFadeTopY;
  uniform float uTime;

  varying vec2 vUv;
  varying vec3 vNormalWorld;
  varying vec3 vViewDir;
  varying float vWorldY;

  void main() {
    vec3 data = texture2D(uEarthMap, vUv).rgb;
    float landMask = smoothstep(0.22, 0.65, data.r);
    float coastMask = smoothstep(0.18, 0.78, data.g);
    float gridMask = data.b;

    vec3 N = normalize(vNormalWorld);
    vec3 V = normalize(vViewDir);

    // Three-point spherical illumination for realistic depth
    vec3 keyDir = normalize(vec3(-0.35, 0.72, 0.62));
    vec3 rimLightDir = normalize(vec3(0.45, 0.68, -0.55));
    float ndl = max(dot(N, keyDir), 0.0);
    float fill = max(dot(N, normalize(vec3(0.5, 0.2, 0.8))), 0.0) * 0.35;
    float backRim = max(dot(N, rimLightDir), 0.0) * 0.25;
    float fresnel = pow(1.0 - max(dot(N, V), 0.0), 2.8);

    // Subtle micro-dot stipple over continents for editorial cybersecurity texture
    vec2 dotUv = fract(vUv * vec2(220.0, 110.0)) - 0.5;
    float dotPattern = 1.0 - smoothstep(0.18, 0.34, length(dotUv));

    // DARK MODE PALETTE: deep graphite oceans + luminous white/silver continents
    vec3 darkOcean = vec3(0.062, 0.064, 0.072) + vec3(0.035, 0.037, 0.044) * ndl;
    darkOcean += vec3(0.08, 0.085, 0.095) * gridMask * 0.22;
    vec3 darkLand = mix(vec3(0.74, 0.76, 0.80), vec3(0.98, 0.985, 1.0), ndl * 0.82 + fill * 0.4 + 0.14);
    darkLand = mix(darkLand, darkLand * 0.88, dotPattern * 0.14);
    darkLand += vec3(1.0) * coastMask * 0.14;
    vec3 darkColor = mix(darkOcean, darkLand, landMask);
    // Silver atmospheric horizon glow on dark sphere rim
    darkColor += vec3(0.86, 0.88, 0.94) * fresnel * (0.44 + backRim * 0.35);

    // LIGHT MODE PALETTE: soft pale grey oceans + rich black/graphite continents
    vec3 lightOcean = vec3(0.915, 0.918, 0.930) + vec3(0.04, 0.042, 0.048) * ndl;
    lightOcean -= vec3(0.07, 0.072, 0.08) * gridMask * 0.26;
    vec3 lightLand = mix(vec3(0.10, 0.105, 0.12), vec3(0.24, 0.248, 0.275), ndl * 0.72 + fill * 0.3);
    lightLand = mix(lightLand, lightLand + vec3(0.06), dotPattern * 0.15);
    lightLand -= vec3(0.06) * coastMask * 0.5;
    vec3 lightColor = mix(lightOcean, lightLand, landMask);
    // Subtle crisp graphite edge definition on light sphere rim
    lightColor = mix(lightColor, vec3(0.28, 0.29, 0.33), fresnel * 0.24);

    vec3 finalColor = mix(darkColor, lightColor, uThemeMix);

    // Gradual horizon fade near the bottom edge so the lower dome blends naturally
    float bottomFade = smoothstep(uFadeBottomY, uFadeTopY, vWorldY);
    float alpha = clamp(bottomFade, 0.0, 1.0);

    gl_FragColor = vec4(finalColor, alpha);
  }
`;

const ATMOSPHERE_VERTEX_SHADER = /* glsl */ `
  varying vec3 vNormalWorld;
  varying vec3 vViewDir;
  varying float vWorldY;

  void main() {
    vec4 worldPos = modelMatrix * vec4(position, 1.0);
    vWorldY = worldPos.y;
    vNormalWorld = normalize(mat3(modelMatrix) * normal);
    vViewDir = normalize(cameraPosition - worldPos.xyz);
    gl_Position = projectionMatrix * viewMatrix * worldPos;
  }
`;

const ATMOSPHERE_FRAGMENT_SHADER = /* glsl */ `
  uniform float uThemeMix;
  uniform float uFadeBottomY;
  uniform float uFadeTopY;

  varying vec3 vNormalWorld;
  varying vec3 vViewDir;
  varying float vWorldY;

  void main() {
    float intensity = pow(clamp(0.62 - dot(normalize(vNormalWorld), normalize(vViewDir)), 0.0, 1.0), 3.2);
    float bottomFade = smoothstep(uFadeBottomY, uFadeTopY, vWorldY);

    vec3 darkGlow = vec3(0.84, 0.86, 0.92);
    vec3 lightGlow = vec3(0.22, 0.23, 0.26);
    vec3 col = mix(darkGlow, lightGlow, uThemeMix);

    float strength = mix(0.42, 0.20, uThemeMix);
    gl_FragColor = vec4(col, intensity * bottomFade * strength);
  }
`;

const ARC_VERTEX_SHADER = /* glsl */ `
  attribute float aProgress;
  varying float vProgress;
  varying float vWorldY;
  varying float vFacing;

  void main() {
    vProgress = aProgress;
    vec4 worldPos = modelMatrix * vec4(position, 1.0);
    vWorldY = worldPos.y;
    vec3 outward = normalize(worldPos.xyz - vec3(0.0, -1.65, 0.0));
    vec3 viewDir = normalize(cameraPosition - worldPos.xyz);
    vFacing = dot(outward, viewDir);
    gl_Position = projectionMatrix * viewMatrix * worldPos;
  }
`;

const ARC_FRAGMENT_SHADER = /* glsl */ `
  uniform float uTime;
  uniform float uThemeMix;
  uniform float uPhaseOffset;
  uniform float uFadeBottomY;
  uniform float uFadeTopY;

  varying float vProgress;
  varying float vWorldY;
  varying float vFacing;

  void main() {
    // Animated flowing dashed pathway
    float dashPattern = fract(vProgress * 18.0 - uTime * 0.45 + uPhaseOffset);
    float dash = smoothstep(0.18, 0.28, dashPattern) * (1.0 - smoothstep(0.62, 0.74, dashPattern));

    // Gentle fade at endpoints
    float endFade = smoothstep(0.0, 0.12, vProgress) * smoothstep(1.0, 0.88, vProgress);
    // Dim arcs on back hemisphere for clean spherical perspective
    float frontVisibility = smoothstep(-0.28, 0.22, vFacing);
    float bottomFade = smoothstep(uFadeBottomY, uFadeTopY, vWorldY);

    vec3 darkArc = vec3(0.95, 0.96, 1.0);
    vec3 lightArc = vec3(0.08, 0.09, 0.11);
    vec3 col = mix(darkArc, lightArc, uThemeMix);

    float baseAlpha = mix(0.64, 0.56, uThemeMix);
    float alpha = (0.18 + dash * 0.82) * endFade * frontVisibility * bottomFade * baseAlpha;

    if (alpha < 0.01) discard;
    gl_FragColor = vec4(col, alpha);
  }
`;

function GlobeFallbackSvg({ isDark }: { isDark: boolean }) {
  const stroke = isDark ? 'rgba(255,255,255,0.28)' : 'rgba(9,9,9,0.24)';
  const landFill = isDark ? 'rgba(244,244,245,0.75)' : 'rgba(20,20,23,0.82)';
  const oceanFill = isDark ? '#141417' : '#e8e8ec';

  return (
    <div
      className="flex h-full w-full items-end justify-center overflow-hidden"
      aria-hidden="true"
    >
      <svg
        viewBox="0 0 1000 500"
        className="h-auto w-[96%] max-w-[1040px]"
        fill="none"
      >
        <defs>
          <radialGradient id="hbGlobeFallOcean" cx="50%" cy="62%" r="58%">
            <stop offset="0%" stopColor={oceanFill} stopOpacity="1" />
            <stop offset="100%" stopColor={isDark ? '#090909' : '#ffffff'} stopOpacity="0.95" />
          </radialGradient>
          <linearGradient id="hbGlobeFallMask" x1="0" y1="0" x2="0" y2="1">
            <stop offset="0%" stopColor="white" stopOpacity="1" />
            <stop offset="76%" stopColor="white" stopOpacity="0.92" />
            <stop offset="100%" stopColor="white" stopOpacity="0" />
          </linearGradient>
          <mask id="hbGlobeFade">
            <rect width="1000" height="500" fill="url(#hbGlobeFallMask)" />
          </mask>
        </defs>
        <g mask="url(#hbGlobeFade)">
          <circle
            cx="500"
            cy="525"
            r="465"
            fill="url(#hbGlobeFallOcean)"
            stroke={stroke}
            strokeWidth="1.5"
          />
          <path
            d="M210 260 C260 190 365 160 440 200 C465 245 415 295 350 320 C295 335 230 315 210 260 Z M525 180 C610 150 755 185 815 265 C790 325 715 355 625 340 C555 325 505 245 525 180 Z"
            fill={landFill}
            opacity="0.82"
          />
          <path
            d="M295 255 Q 485 110 675 240"
            stroke={isDark ? '#ffffff' : '#090909'}
            strokeWidth="1.5"
            strokeDasharray="5 6"
            opacity="0.65"
          />
          <path
            d="M360 320 Q 545 190 745 295"
            stroke={isDark ? '#ffffff' : '#090909'}
            strokeWidth="1.5"
            strokeDasharray="4 6"
            opacity="0.55"
          />
        </g>
      </svg>
    </div>
  );
}

export function GlobalNetworkGlobe({
  isDark,
  reducedMotion,
  pointerOffsetRef,
}: GlobalNetworkGlobeProps) {
  const containerRef = useRef<HTMLDivElement | null>(null);
  const targetThemeMixRef = useRef<number>(isDark ? 0 : 1);
  const reducedMotionRef = useRef<boolean>(reducedMotion);
  const [webglFailed, setWebglFailed] = useState(false);

  useEffect(() => {
    targetThemeMixRef.current = isDark ? 0 : 1;
  }, [isDark]);

  useEffect(() => {
    reducedMotionRef.current = reducedMotion;
  }, [reducedMotion]);

  useEffect(() => {
    const mountEl = containerRef.current;
    if (!mountEl || typeof window === 'undefined') return;

    const isSoftwareGl = detectSoftwareWebGL();
    let renderer: THREE.WebGLRenderer;
    try {
      renderer = new THREE.WebGLRenderer({
        antialias: !isSoftwareGl,
        alpha: true,
        powerPreference: 'high-performance',
      });
    } catch {
      setWebglFailed(true);
      return;
    }

    renderer.outputColorSpace = THREE.SRGBColorSpace;
    renderer.setClearColor(0x000000, 0);
    renderer.setPixelRatio(
      isSoftwareGl ? 1 : Math.min(window.devicePixelRatio || 1, 2)
    );

    const canvas = renderer.domElement;
    canvas.style.width = '100%';
    canvas.style.height = '100%';
    canvas.style.display = 'block';
    mountEl.innerHTML = '';
    mountEl.appendChild(canvas);

    const scene = new THREE.Scene();
    const camera = new THREE.PerspectiveCamera(34, 16 / 9, 0.1, 100);
    camera.position.set(0, 0.35, 6.2);
    camera.lookAt(0, -0.35, 0);

    const globePivot = new THREE.Group();
    globePivot.position.set(0, -1.65, 0);
    globePivot.rotation.set(0.32, -1.65, 0.04);
    globePivot.scale.setScalar(reducedMotionRef.current ? 1 : 0.9);
    scene.add(globePivot);

    const maxAnisotropy = renderer.capabilities.getMaxAnisotropy();
    const earthTexture = createProceduralEarthDataTexture(maxAnisotropy);

    const fadeBottomY = -1.78;
    const fadeTopY = -0.38;
    let currentThemeMix = targetThemeMixRef.current;

    const sphereGeo = new THREE.SphereGeometry(GLOBE_RADIUS, 72, 48);
    const sphereMat = new THREE.ShaderMaterial({
      vertexShader: GLOBE_VERTEX_SHADER,
      fragmentShader: GLOBE_FRAGMENT_SHADER,
      transparent: true,
      depthWrite: true,
      uniforms: {
        uEarthMap: { value: earthTexture },
        uThemeMix: { value: currentThemeMix },
        uFadeBottomY: { value: fadeBottomY },
        uFadeTopY: { value: fadeTopY },
        uTime: { value: 0 },
      },
    });
    const sphereMesh = new THREE.Mesh(sphereGeo, sphereMat);
    globePivot.add(sphereMesh);

    const atmosGeo = new THREE.SphereGeometry(GLOBE_RADIUS * 1.075, 56, 36);
    const atmosMat = new THREE.ShaderMaterial({
      vertexShader: ATMOSPHERE_VERTEX_SHADER,
      fragmentShader: ATMOSPHERE_FRAGMENT_SHADER,
      side: THREE.BackSide,
      transparent: true,
      depthWrite: false,
      uniforms: {
        uThemeMix: { value: currentThemeMix },
        uFadeBottomY: { value: fadeBottomY - 0.15 },
        uFadeTopY: { value: fadeTopY + 0.1 },
      },
    });
    const atmosMesh = new THREE.Mesh(atmosGeo, atmosMat);
    globePivot.add(atmosMesh);

    const arcMaterials: THREE.ShaderMaterial[] = [];
    const arcGeometries: THREE.BufferGeometry[] = [];
    const arcCurves: THREE.QuadraticBezierCurve3[] = [];
    const nodePositions = ILLUSTRATIVE_GLOBE_NODES.map((n) =>
      latLonToVec3(n.lat, n.lon, GLOBE_RADIUS * 1.004)
    );

    const ARC_SAMPLES = 54;
    ILLUSTRATIVE_GLOBE_ARCS.forEach(([startIdx, endIdx], arcIdx) => {
      const start = nodePositions[startIdx];
      const end = nodePositions[endIdx];
      if (!start || !end) return;

      const dist = start.distanceTo(end);
      const mid = start.clone().add(end).multiplyScalar(0.5);
      const altitude = GLOBE_RADIUS + Math.min(0.68, 0.14 + dist * 0.16);
      mid.normalize().multiplyScalar(altitude);

      const curve = new THREE.QuadraticBezierCurve3(start, mid, end);
      arcCurves.push(curve);

      const points = curve.getPoints(ARC_SAMPLES);
      const positions = new Float32Array(points.length * 3);
      const progressAttr = new Float32Array(points.length);
      for (let i = 0; i < points.length; i++) {
        positions[i * 3] = points[i].x;
        positions[i * 3 + 1] = points[i].y;
        positions[i * 3 + 2] = points[i].z;
        progressAttr[i] = i / (points.length - 1);
      }

      const geo = new THREE.BufferGeometry();
      geo.setAttribute('position', new THREE.BufferAttribute(positions, 3));
      geo.setAttribute('aProgress', new THREE.BufferAttribute(progressAttr, 1));
      arcGeometries.push(geo);

      const mat = new THREE.ShaderMaterial({
        vertexShader: ARC_VERTEX_SHADER,
        fragmentShader: ARC_FRAGMENT_SHADER,
        transparent: true,
        depthWrite: false,
        uniforms: {
          uTime: { value: 0 },
          uThemeMix: { value: currentThemeMix },
          uPhaseOffset: { value: arcIdx * 0.37 },
          uFadeBottomY: { value: fadeBottomY },
          uFadeTopY: { value: fadeTopY },
        },
      });
      arcMaterials.push(mat);

      const line = new THREE.Line(geo, mat);
      globePivot.add(line);
    });

    const nodeCoreGeo = new THREE.SphereGeometry(0.026, 12, 12);
    const nodeCoreMat = new THREE.MeshBasicMaterial({
      color: currentThemeMix < 0.5 ? 0xffffff : 0x090909,
      transparent: true,
      opacity: 0.95,
    });
    const nodeCoreInstanced = new THREE.InstancedMesh(
      nodeCoreGeo,
      nodeCoreMat,
      nodePositions.length
    );

    const nodeRingGeo = new THREE.RingGeometry(0.036, 0.056, 24);
    const nodeRingMat = new THREE.MeshBasicMaterial({
      color: currentThemeMix < 0.5 ? 0xffffff : 0x111111,
      side: THREE.DoubleSide,
      transparent: true,
      opacity: 0.65,
      depthWrite: false,
    });
    const nodeRingInstanced = new THREE.InstancedMesh(
      nodeRingGeo,
      nodeRingMat,
      nodePositions.length
    );
    nodeCoreInstanced.frustumCulled = false;
    nodeRingInstanced.frustumCulled = false;

    const _dummy = new THREE.Object3D();
    const _up = new THREE.Vector3(0, 0, 1);
    const _normal = new THREE.Vector3();
    const _quat = new THREE.Quaternion();

    nodePositions.forEach((pos, idx) => {
      _dummy.position.copy(pos);
      _dummy.scale.setScalar(1);
      _dummy.rotation.set(0, 0, 0);
      _dummy.updateMatrix();
      nodeCoreInstanced.setMatrixAt(idx, _dummy.matrix);
    });
    nodeCoreInstanced.instanceMatrix.needsUpdate = true;
    globePivot.add(nodeCoreInstanced);
    globePivot.add(nodeRingInstanced);

    const totalParticles = arcCurves.length * PARTICLES_PER_ARC;
    const particleGeo = new THREE.SphereGeometry(0.022, 10, 10);
    const particleMat = new THREE.MeshBasicMaterial({
      color: currentThemeMix < 0.5 ? 0xffffff : 0x090909,
      transparent: true,
      opacity: 0.92,
      depthWrite: false,
    });
    const particleInstanced = new THREE.InstancedMesh(
      particleGeo,
      particleMat,
      totalParticles
    );
    particleInstanced.frustumCulled = false;
    globePivot.add(particleInstanced);

    const particleMeta = Array.from({ length: totalParticles }, (_, idx) => ({
      arcIndex: Math.floor(idx / PARTICLES_PER_ARC),
      offset: (idx % PARTICLES_PER_ARC) / PARTICLES_PER_ARC + (idx * 0.11) % 0.25,
      speed: 0.14 + (idx % 4) * 0.032,
      reverse: idx % 2 === 1,
    }));

    const _pVec = new THREE.Vector3();
    const _darkColor = new THREE.Color(0xffffff);
    const _lightColor = new THREE.Color(0x090909);
    const _mixedColor = new THREE.Color();

    const syncSize = () => {
      const rect = mountEl.getBoundingClientRect();
      const w = Math.max(1, Math.floor(rect.width));
      const h = Math.max(1, Math.floor(rect.height));
      camera.aspect = w / h;
      const aspectFactor = w < 640 ? 1.24 : w < 1024 ? 1.08 : 1.0;
      camera.position.z = 6.15 * aspectFactor;
      camera.updateProjectionMatrix();
      renderer.setSize(w, h, false);
    };
    syncSize();

    const resizeObserver = new ResizeObserver(syncSize);
    resizeObserver.observe(mountEl);

    let isInViewport = true;
    let isTabVisible = !document.hidden;
    let isDisposed = false;
    let isContextLost = false;
    let frameId = 0;
    let lastTime = performance.now();
    let elapsed = 0;
    let entranceScale = reducedMotionRef.current ? 1 : 0.9;

    const renderFrame = (dt: number) => {
      if (isDisposed || isContextLost) return;

      const isReduced = reducedMotionRef.current;
      if (!isReduced) {
        elapsed += dt;
      }

      entranceScale = THREE.MathUtils.damp(entranceScale, 1.0, 4.2, dt);
      globePivot.scale.setScalar(entranceScale);

      currentThemeMix = THREE.MathUtils.damp(
        currentThemeMix,
        targetThemeMixRef.current,
        8.5,
        dt
      );
      sphereMat.uniforms.uThemeMix.value = currentThemeMix;
      sphereMat.uniforms.uTime.value = elapsed;
      atmosMat.uniforms.uThemeMix.value = currentThemeMix;

      _mixedColor.copy(_darkColor).lerp(_lightColor, currentThemeMix);
      nodeCoreMat.color.copy(_mixedColor);
      nodeRingMat.color.copy(_mixedColor);
      particleMat.color.copy(_mixedColor);

      if (!isReduced) {
        globePivot.rotation.y += dt * 0.085;
      }
      const targetTiltX = 0.32 + pointerOffsetRef.current.y * 0.1;
      const targetShiftX = pointerOffsetRef.current.x * 0.18;
      globePivot.rotation.x = THREE.MathUtils.damp(
        globePivot.rotation.x,
        targetTiltX,
        4.5,
        dt
      );
      globePivot.position.x = THREE.MathUtils.damp(
        globePivot.position.x,
        targetShiftX,
        4.5,
        dt
      );

      for (let i = 0; i < arcMaterials.length; i++) {
        arcMaterials[i].uniforms.uTime.value = elapsed;
        arcMaterials[i].uniforms.uThemeMix.value = currentThemeMix;
      }

      for (let i = 0; i < nodePositions.length; i++) {
        const pos = nodePositions[i];
        const phase = (elapsed * 0.72 + i * 0.29) % 1;
        const ringScale = isReduced ? 1.15 : 0.75 + phase * 1.9;
        _normal.copy(pos).normalize();
        _quat.setFromUnitVectors(_up, _normal);

        _dummy.position.copy(pos).addScaledVector(_normal, 0.008);
        _dummy.quaternion.copy(_quat);
        _dummy.scale.setScalar(ringScale);
        _dummy.updateMatrix();
        nodeRingInstanced.setMatrixAt(i, _dummy.matrix);
      }
      nodeRingInstanced.instanceMatrix.needsUpdate = true;

      for (let i = 0; i < totalParticles; i++) {
        const meta = particleMeta[i];
        const curve = arcCurves[meta.arcIndex];
        let t = (elapsed * meta.speed + meta.offset) % 1;
        if (meta.reverse) t = 1 - t;
        curve.getPoint(t, _pVec);

        const edgeScale = Math.sin(Math.PI * t);
        _dummy.position.copy(_pVec);
        _dummy.rotation.set(0, 0, 0);
        _dummy.scale.setScalar(0.4 + edgeScale * 0.85);
        _dummy.updateMatrix();
        particleInstanced.setMatrixAt(i, _dummy.matrix);
      }
      particleInstanced.instanceMatrix.needsUpdate = true;

      renderer.render(scene, camera);
    };

    const scheduleNextSoftwareFrame = (cb: () => void) => {
      const gl = renderer.getContext() as WebGL2RenderingContext;
      if (typeof gl.fenceSync === 'function') {
        const sync = gl.fenceSync(gl.SYNC_GPU_COMMANDS_COMPLETE, 0);
        gl.flush();
        const poll = () => {
          if (isDisposed) return;
          const state = sync && gl.getSyncParameter(sync, gl.SYNC_STATUS);
          if (state === gl.UNSIGNALED) {
            frameId = window.setTimeout(poll, 8);
          } else {
            if (sync) gl.deleteSync(sync);
            frameId = window.setTimeout(cb, 80);
          }
        };
        frameId = window.setTimeout(poll, 8);
      } else {
        frameId = window.setTimeout(cb, 90);
      }
    };

    const tick = () => {
      if (isDisposed || !isInViewport || !isTabVisible || isContextLost) return;
      const now = performance.now();
      const dt = Math.min(0.05, Math.max(0.001, (now - lastTime) / 1000));
      lastTime = now;

      renderFrame(dt);

      if (isSoftwareGl) {
        scheduleNextSoftwareFrame(tick);
      } else {
        frameId = window.requestAnimationFrame(tick);
      }
    };

    const startLoop = () => {
      if (isDisposed || !isInViewport || !isTabVisible || isContextLost) return;
      window.cancelAnimationFrame(frameId);
      window.clearTimeout(frameId);
      lastTime = performance.now();
      tick();
    };

    const stopLoop = () => {
      window.cancelAnimationFrame(frameId);
      window.clearTimeout(frameId);
    };

    const intersectionObserver = new IntersectionObserver(
      (entries) => {
        const entry = entries[0];
        const nextVisible = Boolean(entry?.isIntersecting);
        if (nextVisible !== isInViewport) {
          isInViewport = nextVisible;
          if (isInViewport && isTabVisible) startLoop();
          else stopLoop();
        }
      },
      { threshold: 0.02 }
    );
    intersectionObserver.observe(mountEl);

    const handleVisibilityChange = () => {
      isTabVisible = !document.hidden;
      if (isTabVisible && isInViewport) startLoop();
      else stopLoop();
    };
    document.addEventListener('visibilitychange', handleVisibilityChange);

    const handleContextLost = (e: Event) => {
      e.preventDefault();
      isContextLost = true;
      stopLoop();
    };
    const handleContextRestored = () => {
      isContextLost = false;
      startLoop();
    };
    canvas.addEventListener('webglcontextlost', handleContextLost);
    canvas.addEventListener('webglcontextrestored', handleContextRestored);

    if (!isSoftwareGl) {
      renderer.compile(scene, camera);
    }
    startLoop();

    return () => {
      isDisposed = true;
      stopLoop();
      resizeObserver.disconnect();
      intersectionObserver.disconnect();
      document.removeEventListener('visibilitychange', handleVisibilityChange);
      canvas.removeEventListener('webglcontextlost', handleContextLost);
      canvas.removeEventListener('webglcontextrestored', handleContextRestored);

      sphereGeo.dispose();
      sphereMat.dispose();
      atmosGeo.dispose();
      atmosMat.dispose();
      earthTexture.dispose();
      nodeCoreGeo.dispose();
      nodeCoreMat.dispose();
      nodeRingGeo.dispose();
      nodeRingMat.dispose();
      particleGeo.dispose();
      particleMat.dispose();
      arcGeometries.forEach((g) => g.dispose());
      arcMaterials.forEach((m) => m.dispose());
      renderer.dispose();
    };
  }, [pointerOffsetRef]);

  if (webglFailed) {
    return <GlobeFallbackSvg isDark={isDark} />;
  }

  return (
    <div
      ref={containerRef}
      className="h-full w-full select-none"
      aria-hidden="true"
    />
  );
}
