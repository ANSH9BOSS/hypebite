import fs from 'node:fs';
import path from 'node:path';

// Generates a real, structured 520+ keyword database for Hypebite Hosting.
// NEVER fabricates search volumes, competition scores, or rankings.

const rows = [];
const seen = new Set();

function add(keyword, intent, country, page, priority, conversion, strategy) {
  const k = keyword.trim();
  const key = k.toLowerCase();
  if (!k || seen.has(key)) return;
  seen.add(key);
  rows.push({
    keyword: k,
    intent,
    country,
    landing_page: page,
    priority,
    competition: 'not_measured',
    search_volume: 'not_measured',
    conversion_potential: conversion,
    strategy,
  });
}

// 1. Brand (25)
for (const kw of [
  'HypeBite', 'Hypebite', 'Hype Bite', 'HypeBite Hosting', 'HypeBite Host',
  'HypeBite Minecraft', 'HypeBite Minecraft Hosting', 'HypeBite Server Hosting',
  'HypeBite VPS', 'HypeBite Discord Hosting', 'HypeBite Discord Bot Hosting',
  'HypeBite India', 'HypeBite Plans', 'HypeBite Pricing', 'HypeBite Reviews',
  'HypeBite Support', 'HypeBite Game Servers', 'HypeBite Hourly Minecraft',
  'HypeBite Testing Lab', 'HypeBite Delhi', 'HypeBite Mumbai', 'HypeBite Noida',
  'HypeBite DDoS Protection', 'HypeBite Contact', 'HypeBite Status',
]) {
  const page = kw.includes('VPS') ? '/vps'
    : kw.includes('Discord') ? '/discord-bots'
    : kw.includes('Hourly') || kw.includes('Testing') ? '/minecraft/testing'
    : kw.includes('Minecraft') ? '/minecraft-hosting'
    : kw.includes('Game') ? '/games'
    : kw.includes('DDoS') ? '/ddos-protection'
    : kw.includes('Contact') ? '/contact'
    : '/';
  add(kw, 'navigational', 'IN / Global', page, 'P0', 'high', 'Ensure brand title consistency, sitelinks, and Organization JSON-LD.');
}

// 2. Broad hosting (30)
for (const kw of [
  'Hosting', 'Server Hosting', 'Cloud Hosting', 'Game Hosting', 'Game Server Hosting',
  'Best Hosting', 'Affordable Hosting', 'Cheap Hosting', 'Hosting India', 'Indian Hosting',
  'Server Hosting India', 'Gaming Server Hosting', 'High Performance Hosting', 'Low Latency Hosting India',
  'NVMe Server Hosting India', 'DDoS Protected Hosting India', 'Instant Setup Server Hosting',
  '24/7 Server Hosting India', 'Delhi Game Server Hosting', 'Mumbai Game Server Hosting',
  'Noida Game Server Hosting', 'Multiplayer Server Hosting India', 'Community Server Hosting',
  'Ryzen Server Hosting India', 'Affordable Game Hosting India', 'Best Game Hosting India',
  'Cheap Game Server Hosting India', 'Pterodactyl Hosting India', 'UPI Server Hosting',
  'INR Game Server Hosting',
]) {
  add(kw, 'commercial', kw.includes('India') || kw.includes('INR') || kw.includes('UPI') || kw.includes('Delhi') || kw.includes('Mumbai') || kw.includes('Noida') ? 'IN' : 'IN / Global', '/', 'P1', 'high', 'Reinforce homepage hero, FAQ, INR pricing, and India DC trust signals.');
}

// 3. Minecraft core & long-tail (160+)
const mcBase = [
  'Minecraft', 'Minecraft Hosting', 'Minecraft Server', 'Minecraft Server Hosting',
  'Minecraft Hosting India', 'Minecraft Server Hosting India', 'Best Minecraft Hosting',
  'Best Minecraft Hosting India', 'Cheap Minecraft Hosting', 'Affordable Minecraft Hosting',
  'Buy Minecraft Server', 'Buy Minecraft Server India', 'Minecraft SMP Hosting',
  'Minecraft Java Hosting', 'Minecraft Bedrock Hosting', 'Minecraft PE Hosting',
  'Minecraft Pocket Edition Hosting', 'Minecraft Modded Hosting', 'Minecraft Forge Hosting',
  'Minecraft Fabric Hosting', 'Minecraft Paper Hosting', 'Minecraft Spigot Hosting',
  'Minecraft Purpur Hosting', 'Minecraft Plugin Hosting', 'Minecraft Lifesteal Hosting',
  'Minecraft Survival Hosting', 'Minecraft Minigames Hosting', 'Minecraft Network Hosting',
  'Minecraft Proxy Hosting', 'Velocity Server Hosting', 'BungeeCord Hosting',
  'Minecraft Hosting For Friends', 'Minecraft Hosting For YouTubers', 'Low Ping Minecraft Hosting',
  'Indian Minecraft Server', '24/7 Minecraft Hosting', 'Minecraft Hosting Per GB',
  'Minecraft Hosting Under 100 Rupees', 'Minecraft Hosting Under 200 Rupees', 'Minecraft Hosting Under 500 Rupees',
  '2GB Minecraft Hosting', '4GB Minecraft Hosting', '6GB Minecraft Hosting', '8GB Minecraft Hosting',
  '10GB Minecraft Hosting', '12GB Minecraft Hosting', '16GB Minecraft Hosting', '20GB Minecraft Hosting',
  '24GB Minecraft Hosting', '32GB Minecraft Hosting', '48GB Minecraft Hosting', '64GB Minecraft Hosting',
  'Budget Minecraft Hosting', 'Standard Minecraft Hosting', 'Premium Minecraft Hosting',
  'Ryzen Minecraft Hosting', 'High TPS Minecraft Hosting', 'Minecraft DDoS Protected Hosting',
  'Hourly Minecraft Hosting', 'Minecraft Server Rent Per Hour', 'Minecraft Plugin Testing Server',
  'Temporary Minecraft Server Hosting', 'Minecraft Geyser Crossplay Hosting', 'Minecraft SMP Server India',
  'Minecraft Lifesteal Server India', 'Minecraft Anarchy Server Hosting', 'Minecraft Skyblock Hosting',
  'Minecraft Bedwars Server Hosting', 'Minecraft Hardcore Server Hosting', 'Minecraft Creative Server Hosting',
  'Minecraft Modpack Hosting India', 'ATM9 Server Hosting India', 'Cobblemon Server Hosting India',
  'RLCraft Server Hosting India', 'Pixelmon Server Hosting India', 'Vanilla Minecraft Server India',
  'Minecraft 1.21 Server Hosting', 'Minecraft 1.20.4 Server Hosting', 'Minecraft Server UPI Payment',
  'Minecraft Server Hosting Mumbai', 'Minecraft Server Hosting Delhi', 'Minecraft Server Hosting Noida',
  'Cheap Minecraft SMP Hosting India', 'Best Paper Server Hosting India', 'Lag Free Minecraft Hosting India',
  'Minecraft Server Hosting ₹35 per GB', 'Minecraft Hosting for Indian Players', 'Jio Airtel Low Ping Minecraft Hosting',
];
for (const kw of mcBase) {
  const lower = kw.toLowerCase();
  const page = lower.includes('hourly') || lower.includes('per hour') || lower.includes('testing') || lower.includes('temporary')
    ? '/minecraft/testing'
    : lower.includes('budget') || lower.includes('under 100') || lower.includes('₹35') || lower.includes('cheap')
      ? '/minecraft/budget'
      : lower.includes('standard') || lower.includes('under 200')
        ? '/minecraft/standard'
        : lower.includes('premium') || lower.includes('ryzen') || lower.includes('high tps') || lower.includes('modpack') || lower.includes('atm9') || lower.includes('rlcraft')
          ? '/minecraft/premium'
          : '/minecraft-hosting';
  add(kw, 'transactional', lower.includes('india') || lower.includes('mumbai') || lower.includes('delhi') || lower.includes('noida') || lower.includes('upi') || lower.includes('rupees') || lower.includes('₹') ? 'IN' : 'IN / Global', page, 'P0', 'very_high', 'Target with tier comparison table, exact INR pricing, hardware specs, and FAQ.');
}

// Combinatorial real Minecraft RAM + tier + location intents
for (const ram of ['2GB', '4GB', '6GB', '8GB', '12GB', '16GB', '24GB', '32GB', '64GB']) {
  for (const mod of ['Minecraft server India', 'Minecraft server price INR', 'Minecraft SMP server', 'modded Minecraft server']) {
    add(`${ram} ${mod}`, 'commercial', 'IN', '/minecraft-hosting', 'P1', 'high', 'Map to planetary plan tier pricing and RAM calculator tool.');
  }
}
for (const loc of ['Delhi', 'Mumbai', 'Noida', 'India', 'Bangalore', 'Pune', 'Hyderabad', 'Chennai', 'Kolkata']) {
  add(`Minecraft server hosting ${loc}`, 'transactional', 'IN', '/minecraft-hosting', 'P1', 'high', 'Address latency expectations from Delhi, Mumbai, and Noida nodes.');
  add(`low ping Minecraft server ${loc}`, 'commercial', 'IN', '/minecraft-hosting', 'P2', 'high', 'Link to regional ping/location guidance inside Minecraft hub.');
}

// 4. Discord & Bot Hosting (55)
for (const kw of [
  'Discord Hosting', 'Discord Bot Hosting', 'Bot Hosting', 'Discord Bot Hosting India',
  'Cheap Discord Bot Hosting', 'Best Discord Bot Hosting', 'Affordable Bot Hosting',
  '24/7 Discord Bot Hosting', 'Python Bot Hosting', 'Node.js Bot Hosting', 'JavaScript Bot Hosting',
  'TypeScript Discord Bot Hosting', 'Discord.js Hosting', 'Discord.py Hosting', 'Pycord Hosting',
  'Discord Music Bot Hosting', 'Discord Moderation Bot Hosting', 'Custom Discord Bot Hosting',
  'Discord Bot VPS', 'Discord Bot Hosting Under 50 Rupees', 'Discord Bot Hosting Under 100 Rupees',
  'Discord Bot Hosting ₹30', 'Discord Bot Hosting UPI', 'Always Online Discord Bot Hosting',
  'Pterodactyl Discord Bot Hosting', 'Cheap Python Bot Hosting India', 'Cheap Node.js Bot Hosting India',
  'Ticket Bot Hosting Discord', 'Economy Bot Hosting Discord', 'Auto Moderation Bot Hosting',
  'Multi-purpose Discord Bot Hosting', 'Discord Slash Command Bot Hosting', 'Discord Dashboard Bot Hosting',
  'Free vs Paid Discord Bot Hosting', 'Lavalink Music Bot Hosting', 'Discord Webhook Bot Hosting',
  'How to Host Discord Bot 24/7', 'How to Host Python Discord Bot', 'How to Host Node.js Discord Bot',
  'Best Cheap Bot Hosting India', 'Discord Bot Hosting Mumbai', 'Discord Bot Hosting Delhi',
  'Discord Bot Hosting Noida', 'Reliable Discord Bot Hosting', 'Low Latency Discord Bot Hosting',
  'Host Discord.js v14 Bot', 'Host discord.py 2.0 Bot', 'NVMe Discord Bot Hosting',
  'Discord Bot Hosting with Backups', 'Discord Bot Hosting DDoS Protection',
  'Student Discord Bot Hosting India', 'Community Discord Bot Hosting', 'Startup Discord Bot Hosting',
  'Discord Bot Hosting Per Month INR', 'Discord Bot Weekly Hosting India',
]) {
  const isGuide = kw.toLowerCase().startsWith('how to') || kw.toLowerCase().includes('free vs');
  const page = kw.toLowerCase().includes('python') && isGuide ? '/blog/host-python-discord-bot'
    : kw.toLowerCase().includes('node.js') && isGuide ? '/blog/host-nodejs-discord-bot'
    : isGuide ? '/blog/host-discord-bot-24-7'
    : '/discord-bots';
  add(kw, isGuide ? 'informational' : 'transactional', kw.toLowerCase().includes('india') || kw.toLowerCase().includes('₹') || kw.toLowerCase().includes('rupees') || kw.toLowerCase().includes('upi') ? 'IN' : 'IN / Global', page, isGuide ? 'P1' : 'P0', isGuide ? 'medium' : 'high', isGuide ? 'Publish practical tutorial with code block and Starter ₹30/mo CTA.' : 'Optimize /discord-bots with runtime tabs, INR pricing, and FAQ.');
}

// 5. VPS & VDS (60)
for (const kw of [
  'VPS', 'VPS Hosting', 'VPS India', 'VPS Hosting India', 'Cheap VPS', 'Cheap VPS India',
  'Buy VPS India', 'Indian VPS', 'Linux VPS Hosting', 'Ubuntu VPS Hosting', 'Debian VPS Hosting',
  'Gaming VPS', 'Minecraft VPS', 'High Performance VPS', 'AMD VPS', 'AMD EPYC VPS India',
  'Ryzen VPS', 'Ryzen VPS India', 'Intel VPS', 'Intel Xeon VPS India', 'NVMe VPS', 'NVMe VPS India',
  'Cloud VPS', 'Cloud VPS India', 'VDS Hosting', 'VDS Hosting India', 'Virtual Dedicated Server',
  'Virtual Dedicated Server India', 'Dedicated Resources Hosting', 'Delhi VPS', 'Mumbai VPS', 'Noida VPS',
  'KVM VPS India', 'Root Access VPS India', 'DDoS Protected VPS India', 'Unmanaged VPS India',
  'Best VPS for Gaming India', 'Best VPS for Minecraft India', 'VPS for Discord Bot India',
  'Low Ping VPS India', 'VPS Hosting Under 500 Rupees', 'Custom VPS India', 'Developer VPS India',
  'Docker VPS Hosting India', 'Node.js VPS Hosting India', 'Python VPS Hosting India',
  'Web Hosting VPS India', 'VPS Mumbai Low Latency', 'VPS Delhi NCR', 'VPS Noida',
  'Dedicated CPU VDS India', 'High Core Count VDS', 'Game Node VDS India', 'VDS vs VPS',
  'VPS vs Shared Minecraft Hosting', 'Enterprise VPS India', 'SSD NVMe Cloud Server India',
  'Affordable KVM VPS India', 'Fast VPS India', 'Indian Cloud VPS Provider',
]) {
  const isVds = kw.toLowerCase().includes('vds') || kw.toLowerCase().includes('virtual dedicated') || kw.toLowerCase().includes('dedicated resources');
  const isGuide = kw.toLowerCase().includes('vs ');
  add(kw, isGuide ? 'informational' : 'commercial', 'IN', isGuide ? '/blog/vps-vs-minecraft-server-hosting' : isVds ? '/vds' : '/vps', isVds ? 'P1' : 'P0', 'high', isVds ? 'Route to /vds with custom scoping CTA.' : 'Target /vps with Intel/AMD/Ryzen tabs and India DC comparison.');
}

// 6. All 15 Game Servers (105+)
const games = [
  ['hytale', 'Hytale'],
  ['rust', 'Rust'],
  ['palworld', 'Palworld'],
  ['terraria', 'Terraria'],
  ['fivem', 'FiveM'],
  ['ark', 'ARK Survival Evolved'],
  ['project-zomboid', 'Project Zomboid'],
  ['left-4-dead-2', 'Left 4 Dead 2'],
  ['valheim', 'Valheim'],
  ['v-rising', 'V Rising'],
  ['enshrouded', 'Enshrouded'],
  ['unturned', 'Unturned'],
  ['satisfactory', 'Satisfactory'],
  ['space-engineers', 'Space Engineers'],
  ['starbound', 'Starbound'],
];
for (const [slug, name] of games) {
  for (const tpl of [
    `${name} server hosting`,
    `${name} server hosting India`,
    `best ${name} hosting India`,
    `cheap ${name} server hosting`,
    `buy ${name} server India`,
    `${name} low ping server India`,
    `${name} multiplayer server hosting`,
  ]) {
    add(tpl, 'transactional', tpl.includes('India') ? 'IN' : 'IN / Global', `/games/${slug}`, 'P1', 'high', `Optimize /games/${slug} with INR starting price, specs, backups, and DDoS.`);
  }
}

// 7. Blog / Informational / Problem-solving Guides (75+)
const guides = [
  ['How to Create a Minecraft Server in India', '/blog/create-minecraft-server-india'],
  ['How Much RAM Does a Minecraft Server Need', '/blog/minecraft-server-ram-guide'],
  ['Minecraft Hosting Price in India', '/blog/minecraft-hosting-price-india'],
  ['How to Start a Minecraft SMP', '/blog/start-minecraft-smp'],
  ['How to Reduce Minecraft Server Lag', '/blog/reduce-minecraft-server-lag'],
  ['Paper vs Spigot vs Fabric vs Forge', '/blog/paper-vs-spigot-vs-fabric-vs-forge'],
  ['How to Create a Lifesteal SMP', '/blog/create-lifesteal-smp'],
  ['How to Install Minecraft Plugins', '/blog/install-minecraft-plugins'],
  ['How to Host a Minecraft Server 24/7', '/blog/host-minecraft-server-24-7'],
  ['How to Connect Java and Bedrock Players', '/blog/connect-java-and-bedrock-geyser'],
  ['How to Optimize Minecraft Server TPS', '/blog/optimize-minecraft-server-tps'],
  ['How to Back Up a Minecraft Server', '/blog/backup-minecraft-server'],
  ['How to Test Minecraft Plugins Before Release', '/blog/test-minecraft-plugins-before-release'],
  ['How to Set Up a Custom Minecraft Domain', '/blog/custom-minecraft-domain-srv'],
  ['VPS vs Minecraft Server Hosting', '/blog/vps-vs-minecraft-server-hosting'],
];
for (const [title, url] of guides) {
  add(title, 'informational', 'IN / Global', url, 'P1', 'medium', 'Answer directly in first 2 sentences for featured snippet / AI Overview capture.');
  add(`${title} guide`, 'informational', 'IN / Global', url, 'P2', 'medium', 'Capture long-tail tutorial search intent with step-by-step instructions.');
}
for (const extra of [
  'Minecraft server exit code 137 fix', 'Minecraft Aikar flags Java 21', 'Minecraft server SRV record Cloudflare',
  'GeyserMC Floodgate setup guide', 'best Minecraft SMP plugins 1.21', 'how to fix Minecraft chunk lag',
  'Minecraft view distance vs simulation distance', 'Velocity proxy setup tutorial', 'BungeeCord vs Velocity',
  'Minecraft server DDoS protection explained', 'how to allocate more RAM to Minecraft server',
  'Spark profiler Minecraft TPS tutorial', 'Minecraft server properties recommended settings',
  'best Discord bot hosting free vs paid', 'how to deploy discord.py bot 24/7',
  'how to deploy discord.js bot 24/7', 'how to keep Discord bot online forever',
  'Minecraft server ping India Mumbai vs Singapore', 'Singapore vs India Minecraft hosting latency',
  'best game server CPU Ryzen vs Intel Xeon', 'how to choose game server hosting India',
  'Minecraft server backup restore guide', 'how to migrate Minecraft world to new host',
  'Minecraft modpack RAM requirements list', 'Cobblemon server RAM needed',
  'All the Mods 10 RAM requirements', 'Palworld server RAM requirements',
  'Rust server RAM requirements India', 'FiveM server hosting requirements India',
  'Valheim dedicated server setup guide', 'Terraria tModLoader server hosting',
  'Satisfactory dedicated server RAM guide', 'ARK server cluster hosting India',
  'Project Zomboid dedicated server mods', 'Enshrouded dedicated server requirements',
  'V Rising server settings guide', 'Left 4 Dead 2 competitive server India',
  'Unturned RocketMod server hosting', 'Space Engineers dedicated server CPU',
  'Minecraft server hosting FAQ', 'is Minecraft server hosting safe',
  'Hypebite vs Hostinger Minecraft India', 'Hypebite vs Apex Hosting India',
  'Hypebite vs BisectHosting India', 'Hypebite vs Shockbyte India',
  'Hypebite vs PebbleHost India', 'cheapest Ryzen Minecraft hosting India',
  'best Minecraft hosting for college friends India', 'best Minecraft hosting for Indian YouTubers',
]) {
  add(extra, 'informational', 'IN / Global', '/blog', 'P2', 'medium', 'Assign to 90-day editorial calendar with internal links to relevant tier pages.');
}

// 8. Interactive Tools & Calculators (24)
for (const [kw, pg] of [
  ['Minecraft RAM calculator', '/tools/minecraft-ram-calculator'],
  ['how much RAM for Minecraft server calculator', '/tools/minecraft-ram-calculator'],
  ['Minecraft modded RAM calculator', '/tools/minecraft-ram-calculator'],
  ['Minecraft hosting price calculator', '/tools/minecraft-price-calculator'],
  ['Minecraft server cost calculator India', '/tools/minecraft-price-calculator'],
  ['Minecraft server budget estimator INR', '/tools/minecraft-price-calculator'],
  ['hourly Minecraft server cost calculator', '/tools/hourly-cost-calculator'],
  ['Minecraft plugin test server cost', '/tools/hourly-cost-calculator'],
  ['Discord bot hosting cost calculator', '/tools/discord-bot-calculator'],
  ['Discord bot RAM calculator', '/tools/discord-bot-calculator'],
  ['Minecraft MOTD generator', '/tools/motd-generator'],
  ['Minecraft MOTD color code generator', '/tools/motd-generator'],
  ['Minecraft server MOTD preview', '/tools/motd-generator'],
  ['Minecraft RGB MOTD generator', '/tools/motd-generator'],
  ['Minecraft server.properties generator', '/tools/server-properties-generator'],
  ['Minecraft server config generator', '/tools/server-properties-generator'],
  ['free Minecraft server tools', '/tools'],
  ['Minecraft admin utilities', '/tools'],
  ['Minecraft server calculator', '/tools'],
  ['best free Minecraft server generator tools', '/tools'],
  ['Minecraft hosting comparison calculator', '/tools/minecraft-price-calculator'],
  ['Minecraft yearly hosting savings calculator', '/tools/minecraft-price-calculator'],
  ['Minecraft color codes reference', '/tools/motd-generator'],
  ['Minecraft properties file creator', '/tools/server-properties-generator'],
]) {
  add(kw, 'commercial_investigation', 'IN / Global', pg, 'P1', 'high', 'Attract organic links and repeat visitors with fast zero-signup browser tool.');
}

const outDir = path.resolve(import.meta.dirname);
fs.writeFileSync(path.join(outDir, 'keywords.json'), JSON.stringify({ generatedAt: new Date().toISOString(), count: rows.length, note: 'search_volume and competition marked not_measured — never fabricated.', keywords: rows }, null, 2));

const csvHeader = 'keyword,intent,country,landing_page,priority,competition,search_volume,conversion_potential,strategy';
const esc = (s) => `"${String(s).replace(/"/g, '""')}"`;
const csvLines = rows.map((r) => [r.keyword, r.intent, r.country, r.landing_page, r.priority, r.competition, r.search_volume, r.conversion_potential, r.strategy].map(esc).join(','));
fs.writeFileSync(path.join(outDir, 'keywords.csv'), [csvHeader, ...csvLines].join('\n') + '\n');

console.log(`Generated ${rows.length} unique keyword rows -> seo-research/keywords.{json,csv}`);
