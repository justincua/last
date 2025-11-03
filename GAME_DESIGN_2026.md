# 🔥 MEME WARS 2026: Web3 Telegram Mini App Game Design Document

## 🎯 Executive Summary

**Game Title:** MEME WARS: Last Degen Standing
**Platform:** Telegram Mini App (TON Blockchain)
**Genre:** Crypto Card Battler + Strategy + Social Gaming
**Target Audience:** Web3 users, crypto degens, meme culture enthusiasts (18-35)
**Monetization:** Play-to-Earn, NFT Cards, $MWAR Token, Battle Pass

### 🚀 Core Vision
Combine the viral appeal of meme culture with Last War-style strategic depth, packaged in a Telegram-native Web3 experience that's accessible, addictive, and profitable for players.

---

## 📊 Current Game Analysis

### ✅ Strengths
- **Blind Battle Mechanic**: Unique 3v3 simultaneous reveal creates tension
- **Firebase Real-time**: Solid foundation for multiplayer
- **Simple Card System**: Easy to understand (ATK/HP only)
- **Room-based Matchmaking**: Good for social play
- **Meme Theme**: Perfect for viral marketing

### ❌ Weaknesses to Address
- **Shallow Gameplay**: Only ATK comparison, no abilities/synergies
- **Limited Progression**: No skill tree, seasons, or meta-progression
- **No Social Features**: Missing guilds, chat, tournaments
- **Basic Economy**: Single token, no trading/marketplace
- **Mobile UX Issues**: Not optimized for one-handed play
- **No Web3 Integration**: Missing wallet, NFTs, on-chain rewards

---

## 🎮 CORE GAMEPLAY REDESIGN (Last War Inspired)

### 🃏 Enhanced Card System

#### Card Types (6 Categories)
1. **TANK MEMES** 🛡️
   - High HP (12-20), Low ATK (2-5)
   - Ability: Shield allies, absorb damage
   - Examples: Doge Tank, Wojak HODL, Big Chungus

2. **ASSASSIN MEMES** 🗡️
   - High ATK (8-12), Low HP (4-8)
   - Ability: First strike, ignore shields
   - Examples: Pepe Assassin, Gigachad, Sigma Male

3. **SUPPORT MEMES** 💚
   - Balanced stats (5/7)
   - Ability: Heal, buff allies, debuff enemies
   - Examples: Nurse Pepe, Wholesome Doggo, Based Bot

4. **LEGENDARY MEMES** ⚡
   - Overpowered stats (10/12)
   - Unique game-changing abilities
   - Examples: Elon Doge (50% chance double ATK), Bogdanoff Twins (swap enemy cards)

5. **VIRAL MEMES** 🔥
   - Medium stats (6/6)
   - Spread effects: damage/buff adjacent cards
   - Examples: Distracted Boyfriend, This Is Fine Dog

6. **UTILITY MEMES** 🔧
   - Low combat stats (3/3)
   - Economy/Meta benefits: +$MWAR, faster cooldowns
   - Examples: Stonks Guy, Money Printer, To The Moon

#### Card Rarity System
- **Common** (60%): 1-2 stars, base stats
- **Rare** (25%): 3 stars, +20% stats, 1 ability
- **Epic** (10%): 4 stars, +40% stats, 2 abilities
- **Legendary** (4%): 5 stars, +70% stats, 3 abilities
- **Mythical** (1%): 6 stars, +100% stats, unique faction bonus

#### Card Enhancement
- **Leveling**: Feed duplicate cards for XP (max level 50)
- **Evolution**: Combine 3x same card → next rarity tier
- **Enchanting**: Burn cards for stat boosts (+1 ATK/HP)
- **Skin System**: Animated/holographic versions (cosmetic)

---

### ⚔️ Battle System 2.0 (Last War Tactics)

#### Formation Strategy (3x3 Grid)
```
[BACK ROW]    [7] [8] [9]  ← Protected position
[MID ROW]     [4] [5] [6]  ← Balanced
[FRONT ROW]   [1] [2] [3]  ← Takes damage first
```

**Positioning Matters:**
- Front: Tanks absorb damage, protect backline
- Mid: Assassins/DPS deal damage
- Back: Support heals/buffs, safe from basic attacks

#### Turn-Based Combat Flow
1. **Deployment Phase** (30s): Place 5 cards in grid positions
2. **Ability Phase** (Auto): Cards trigger abilities based on speed stat
3. **Attack Phase** (Auto): Cards attack based on ATK order
4. **Resolution**: HP depletes, defeated cards removed
5. **Victory**: Eliminate all enemy cards OR opponent deck out

#### Advanced Mechanics
- **Combo System**: Adjacent same-faction cards = +20% ATK
- **Counter System**: Rock/Paper/Scissors element types
  - 🔥 Fire > 🌿 Nature > 💧 Water > 🔥 Fire
- **Rage Meter**: Take damage → fill meter → unlock Ultimate Ability
- **Card Draw**: Start with 5 cards, draw 1 per turn (max 3 turns)

---

### 🏗️ Base Building (Inspired by Last War)

#### Your Meme Fortress
Players build/upgrade facilities that provide passive bonuses:

1. **Meme Factory** 🏭
   - Generates $MWAR over time
   - Upgrade: +10% production per level (max 20)

2. **Training Grounds** 💪
   - Reduces card cooldowns
   - Upgrade: -5% cooldown per level

3. **Research Lab** 🧪
   - Unlock new card abilities
   - Tech tree: 50+ unlockable perks

4. **Marketplace** 🛒
   - Buy/sell cards with other players
   - Upgrade: Lower transaction fees

5. **War Room** 🎖️
   - Plan attacks, view leaderboards
   - Upgrade: Unlock raid features

6. **Treasury** 💰
   - Store $MWAR tokens
   - Upgrade: Increase storage capacity, earn staking rewards

#### Resource System
- **$MWAR Token**: Main currency (TON-based SPL token)
- **Degen Points**: Non-tradable progression currency
- **Legendary Shards**: Craft legendary cards (10 shards = 1 card)
- **Battle Tickets**: Required to enter ranked matches (regen 1/hour, max 5)

---

## 🌐 WEB3 INTEGRATION (TON Blockchain)

### 💎 NFT Card System

#### On-Chain Ownership
- **All Epic+ cards = NFTs** on TON blockchain
- **Metadata**: Rarity, stats, abilities, match history
- **Provably Rare**: Limited edition seasonal cards
- **Tradeable**: Built-in marketplace + OpenSea integration

#### NFT Utilities
- **Staking**: Lock cards for $MWAR rewards (5-15% APY)
- **Breeding**: Combine 2 cards → random new card (burn mechanic)
- **Rental System**: Lend cards to new players, earn % of their winnings
- **Governance**: Legendary holders vote on game updates

### 💰 Tokenomics: $MWAR Token

#### Token Utility
1. **Buy Card Packs**: 100-1000 $MWAR per pack
2. **Upgrade Cards**: Burn tokens to level up
3. **Enter Tournaments**: 500 $MWAR buy-in, 10,000 prize pool
4. **Unlock Features**: Premium battle pass, skins, emotes
5. **Staking Rewards**: 10% APY on locked tokens
6. **Governance**: Vote on game economy changes

#### Token Distribution
- **40%**: Player Rewards (Play-to-Earn pool, 5-year linear)
- **20%**: Liquidity Pools (DEX trading)
- **15%**: Team & Development (2-year vesting)
- **10%**: Marketing & Partnerships
- **10%**: Ecosystem Fund (grants, tournaments)
- **5%**: Initial Airdrop (early adopters)

**Total Supply:** 1 Billion $MWAR
**Initial Price:** $0.001 (Market cap $1M at launch)

### 🔗 Telegram Integration

#### TON Wallet Connect
- One-click login via Telegram
- No seed phrases needed for casual play
- Hot wallet for small amounts (<$100)
- Cold wallet option for whales

#### Social Features
- **Invite Friends**: Get 50 $MWAR per referral
- **Guild System**: Join/create teams of 20+ players
- **In-Game Chat**: Trash talk during battles
- **Live Tournaments**: Spectator mode with emoji reactions
- **Leaderboards**: Global/Regional/Guild rankings

---

## 🎯 VIRAL FEATURES (2026 Trends)

### 🔄 Daily Engagement Loops

#### 1. Daily Missions
- Win 3 battles: +100 $MWAR
- Open 1 card pack: +50 Degen Points
- Upgrade any card: +25 Legendary Shards
- Complete all: **BONUS** x2 rewards

#### 2. Hourly Events
- **Meme Rush**: 2x card drop rates (12pm, 6pm, 12am UTC)
- **Boss Raids**: Cooperative 10-player battles vs giant meme (8pm UTC)
- **Flash Sales**: Rare cards 50% off (random times)

#### 3. Weekly Tournaments
- **Ranked Ladder**: Top 100 share 50,000 $MWAR
- **Guild Wars**: Team vs team, winning guild gets banner
- **Special Events**: Themed battles (only Pepe cards allowed, etc.)

### 🎉 Seasonal Content (90-Day Cycles)

#### Season Pass ($10 or 1000 $MWAR)
- **Free Track**: 20 rewards (cards, tokens, tickets)
- **Premium Track**: 50 rewards (exclusive NFTs, skins, 2x $MWAR)
- **Prestige Track**: Extra 30 rewards for whales

#### Season Themes
- **Season 1: Degen Uprising**: OG meme cards (Doge, Pepe, Wojak)
- **Season 2: Shitcoin Wars**: Crypto-themed cards (Moonboy, Rug Pull, Airdrop Hunter)
- **Season 3: AI Takeover**: AI-generated meme cards, futuristic art style
- **Season 4: Retro Revival**: Classic internet memes (Trollface, Nyan Cat)

### 🎰 Gacha Mechanics (Proven $$$)

#### Pack Types
1. **Basic Pack** (100 $MWAR)
   - 5 cards: 3 Common, 2 Rare
   - 0.5% Legendary rate

2. **Premium Pack** (500 $MWAR)
   - 10 cards: 5 Rare, 3 Epic, 2 guaranteed Epic+
   - 5% Legendary rate

3. **Legendary Pack** (2000 $MWAR)
   - 5 cards: All Epic+, 1 guaranteed Legendary
   - 20% Mythical rate

4. **Daily Free Pack**
   - Watch 30s ad or share game to Telegram group
   - 1 random card (50% Common, 40% Rare, 10% Epic)

#### Pity System
- Every 50 packs: Guaranteed Legendary
- Every 200 packs: Guaranteed Mythical
- Counter visible to player (builds anticipation)

### 📱 Mobile-First UX Improvements

#### One-Handed Play
- **Bottom Navigation**: All buttons in thumb reach
- **Swipe Controls**: Drag cards to deploy, swipe to browse
- **Haptic Feedback**: Vibrate on attacks, card reveals
- **Portrait Mode**: Optimized 9:16 aspect ratio

#### Performance
- **Lazy Loading**: Load card images progressively
- **Compressed Assets**: WebP format, 50% smaller files
- **Offline Mode**: Queue actions, sync when online
- **3G Optimization**: Works on slow connections (target <100KB/battle)

#### Accessibility
- **Auto-Battle**: AI plays for you (for passive players)
- **Slow Mode**: 2x animation speed for impatient users
- **Colorblind Mode**: Icon-based card types
- **Multi-Language**: English, Chinese, Russian, Spanish, Korean

---

## 🏆 PROGRESSION SYSTEMS

### 📈 Player Profile

#### Account Level (1-100)
- Earn XP from battles, missions, card collection
- Unlock features: Lvl 5 → Ranked, Lvl 10 → Guilds, Lvl 20 → Staking

#### Ranked Tiers
1. **Bronze** (0-999 MMR)
2. **Silver** (1000-1499)
3. **Gold** (1500-1999)
4. **Platinum** (2000-2499)
5. **Diamond** (2500-2999)
6. **Master** (3000-3499)
7. **Grandmaster** (3500-3999)
8. **Challenger** (4000+, Top 500 only)

**Rewards:**
- End-of-season rewards based on tier (Bronze = 100 $MWAR, Challenger = 5000 $MWAR + exclusive NFT)
- Tier-based card backs, emotes, avatars

### 🎖️ Achievements (200+)

Examples:
- **First Blood**: Win your first battle (+10 $MWAR)
- **Degen Collector**: Own 100 cards (+1 Legendary Pack)
- **Whale Slayer**: Defeat opponent with 3+ Legendaries (+500 $MWAR)
- **Comeback King**: Win with <10% HP remaining (+100 $MWAR)
- **Flawless Victory**: Win without losing a card (+50 $MWAR)

### 📚 Collection Book

- **Card Codex**: View all 500+ cards, lore, stats
- **Completion %**: Track progress per faction/rarity
- **Favorites**: Mark cards you love, get notifications when they're buffed
- **Price Tracker**: Real-time market value of your collection

---

## 💸 MONETIZATION MODEL

### 💰 Revenue Streams

1. **Card Pack Sales** (60% of revenue)
   - Impulse buys during "hot streak" moments
   - Discounted bundles (10-pack = 10% off)

2. **Battle Pass** (20%)
   - $10/season, 30% conversion rate target
   - 3-month cycle = $40/year per paying user

3. **NFT Marketplace Fees** (10%)
   - 5% transaction fee on all trades
   - Volume-based: Target $100K daily trading volume = $5K/day fee

4. **Ads (Optional)** (5%)
   - Rewarded video ads: Watch to earn free packs
   - Banner ads for non-paying users (remove with battle pass)

5. **Sponsorships & Partnerships** (5%)
   - Branded cards (e.g., Binance Pepe, OKX Doge)
   - Tournament sponsorships
   - Influencer collaborations

### 🎯 Monetization Psychology

#### F2P Friendly (Critical for Telegram)
- **Generous Free Currency**: 500 $MWAR/day possible F2P
- **Competitive F2P Decks**: Top 500 players = 20% F2P
- **No Pay-to-Win**: Skill matters more than wallet size

#### Whale Mechanics
- **VIP Tiers**: Spend $100/$500/$1000 → exclusive benefits
  - VIP1: +10% card XP
  - VIP2: +5% $MWAR from battles
  - VIP3: Exclusive Mythical card (non-tradable)
- **Flex Features**: Animated card backs, holographic effects, custom emotes
- **Collector Appeal**: Limited edition cards (only 100 minted)

---

## 🛠️ TECHNICAL ARCHITECTURE

### 🏗️ Stack Recommendation

#### Frontend (Telegram Mini App)
- **Framework**: React + Vite (fast load times)
- **Styling**: Tailwind CSS (mobile-first)
- **Animations**: Framer Motion (smooth 60fps)
- **State**: Zustand (lightweight vs Redux)
- **Build Size**: Target <500KB initial load

#### Backend
- **API**: Node.js + Express (or Cloudflare Workers for edge)
- **Database**:
  - PostgreSQL (user data, match history)
  - Redis (real-time matchmaking queue, leaderboards)
- **Real-time**: Socket.io (battles) or Supabase Realtime
- **Storage**: AWS S3/Cloudflare R2 (card images)

#### Blockchain
- **Network**: TON (Telegram native, low fees)
- **Smart Contracts**:
  - ERC-721: Card NFTs (mintable, burnable)
  - ERC-20: $MWAR token (SPL standard)
  - Staking contract (rewards distribution)
  - Marketplace contract (escrow trades)
- **Wallet**: TON Connect 2.0 (seamless Telegram login)

#### Infrastructure
- **Hosting**: Vercel (frontend) + Railway (backend)
- **CDN**: Cloudflare (card images, static assets)
- **Analytics**: Mixpanel (user behavior) + Dune (on-chain metrics)
- **Monitoring**: Sentry (errors) + Datadog (performance)

### 🔐 Security Measures

- **Anti-Cheat**: Server-side battle validation (no client-side combat)
- **Rate Limiting**: Max 100 requests/min per user
- **Bot Detection**: CAPTCHA on suspicious activity
- **Private Keys**: Never stored on server, only client-side
- **Audit**: Smart contract audit by CertiK/Quantstamp before launch

---

## 🚀 DEVELOPMENT ROADMAP

### 📅 Phase 1: MVP (Months 1-3)

**Core Features:**
- ✅ Enhanced card system (6 types, 100 cards)
- ✅ 3x3 grid battles with abilities
- ✅ TON wallet integration
- ✅ Basic gacha packs
- ✅ Ranked matchmaking
- ✅ $MWAR token launch (testnet)
- ✅ Telegram Mini App deployment

**Launch Metrics:**
- 10,000 users
- 100,000 battles played
- $50K trading volume

### 📅 Phase 2: Growth (Months 4-6)

**New Features:**
- ⚡ Guild system (20-player teams)
- ⚡ Boss raids (PvE co-op)
- ⚡ Season 1 Battle Pass
- ⚡ NFT marketplace (in-app)
- ⚡ Card staking
- ⚡ Base building (3 facilities)

**Growth Tactics:**
- Influencer partnerships (10 crypto YouTubers)
- Airdrop campaign (5M $MWAR to early users)
- First tournament ($10K prize pool)

**Target Metrics:**
- 100,000 users
- 1M battles/month
- $500K trading volume
- $100K revenue

### 📅 Phase 3: Scale (Months 7-12)

**Advanced Features:**
- 🚀 Clan Wars (guild vs guild)
- 🚀 Live tournaments (bracket-style)
- 🚀 Spectator mode with betting
- 🚀 Card breeding/fusion
- 🚀 eSports integration (monthly $50K tournaments)
- 🚀 Cross-platform (web version)
- 🚀 Merchandise store (physical cards)

**Scale Metrics:**
- 1M users
- 10M battles/month
- $5M trading volume
- $1M monthly revenue

### 📅 Phase 4: Dominance (Year 2)

**Expansion:**
- 🌍 Multi-chain support (Solana, Polygon)
- 🌍 Mobile app (iOS/Android native)
- 🌍 VR/AR mode (Meta Quest)
- 🌍 White-label licensing (other games use engine)
- 🌍 Meme Wars DAO (community governance)

**Exit Strategy Options:**
- Acquisition by Animoca Brands / Sky Mavis
- IPO (if market conditions favorable)
- Merge with larger GameFi platform

---

## 📊 COMPETITIVE ANALYSIS

### Direct Competitors
1. **Gods Unchained** (Ethereum)
   - Advantage: Established player base
   - Weakness: High gas fees, complex gameplay

2. **Splinterlands** (Hive)
   - Advantage: 300K daily users, proven model
   - Weakness: Dated graphics, not mobile-first

3. **Axie Infinity** (Ronin)
   - Advantage: Massive brand recognition
   - Weakness: High entry cost, unsustainable tokenomics

### Our Differentiators
✅ **Telegram Native**: Zero friction onboarding (no wallet setup)
✅ **Meme Culture**: Viral marketing built-in
✅ **Low Entry Cost**: Start playing for free
✅ **Mobile-First**: 90% of crypto users on mobile
✅ **Fast Battles**: 3-minute matches vs 20+ min competitors
✅ **Social Gameplay**: Guilds, chat, live tournaments

---

## 🎨 ART & BRANDING

### Visual Style
- **Art Direction**: Bold, colorful, irreverent (think Fortnite meets 4chan)
- **Card Frames**: Rarity-based holographic effects
- **UI Theme**: Dark mode with neon accents (#FFD700 gold, #FF4500 red)
- **Mascot**: "Meme Lord" - a mysterious hooded figure with glowing eyes

### Marketing Taglines
- "Where Memes Become Legends"
- "Stake Your Degen Energy"
- "The Only War Worth Fighting"
- "HODL Cards, Stack Wins"

### Influencer Partnerships
Target crypto Twitter/YouTube personalities:
- **ZachXBT** (investigations → security angle)
- **Cobie** (trader → NFT aspect)
- **GCR** (anon culture → meme appeal)
- **Crypto Banter** (mass market reach)

---

## 🎯 SUCCESS METRICS (KPIs)

### User Acquisition
- **DAU/MAU Ratio**: Target 30% (sticky game)
- **Retention**: D1: 40%, D7: 20%, D30: 10%
- **Viral Coefficient**: 1.5 (each user brings 1.5 friends)

### Engagement
- **Session Length**: 15 minutes average
- **Sessions/Day**: 3-5
- **Battles/User/Day**: 10-20

### Monetization
- **ARPU**: $5/month average
- **Paying User %**: 5% (good for mobile game)
- **LTV**: $50/user (F2P), $500 (whale)

### Blockchain
- **On-Chain Transactions**: 10K/day at scale
- **NFT Floor Price**: $10 minimum (healthy market)
- **Token Holder Count**: 50K+ addresses

---

## ⚠️ RISKS & MITIGATION

### Risk 1: Regulatory Crackdown
**Mitigation:**
- Avoid "gambling" language
- Implement KYC for high-value trades (>$1000)
- Region-lock if needed (exclude US/China initially)

### Risk 2: Bot Farms
**Mitigation:**
- Telegram account age verification (>30 days)
- CAPTCHA on suspicious patterns
- Manual review of top earners

### Risk 3: Token Price Crash
**Mitigation:**
- Lock 50% of liquidity for 2 years
- Gradual reward emission (not all at once)
- Treasury reserves to buy back tokens

### Risk 4: Player Burnout
**Mitigation:**
- Frequent content updates (new cards every 2 weeks)
- Seasonal refreshes keep meta diverse
- Auto-battle mode for passive play

---

## 💡 INNOVATION SUMMARY

### What Makes This a 2026 Hit?

1. **Zero-Friction Web3**: No seed phrases, play in 10 seconds
2. **Meme Culture Leverage**: Built-in viral marketing
3. **Skill-Based Gameplay**: Not just luck, strategy matters
4. **Social-First Design**: Built for Telegram's 1B users
5. **Sustainable Economy**: Not a Ponzi, real value creation
6. **Mobile Optimization**: 90% of users on phones
7. **Fast Iteration**: Deploy updates in minutes, not weeks
8. **Community-Driven**: Players vote on card balancing

### Why Players Will Love It
- **Casual Players**: Fun memes, quick battles, free to play
- **Competitive Players**: Deep strategy, ranked ladder, tournaments
- **Collectors**: NFT cards, trading, rare drops
- **Investors**: $MWAR token upside, staking rewards
- **Social Gamers**: Guild wars, chat, spectate friends

### Why It Will Go Viral
- **Telegram's Network Effect**: Share invite links in groups
- **Meme Marketing**: Every card is a meme = free advertising
- **FOMO Mechanics**: Limited edition cards, seasonal content
- **Influencer Amplification**: Crypto YouTubers will cover it
- **Press Angles**: "First Telegram game to hit 1M users"

---

## 📞 NEXT STEPS

### Immediate Actions (Week 1)
1. ✅ Finalize game design document (this doc)
2. ⬜ Assemble core team (3 devs, 1 artist, 1 marketing)
3. ⬜ Create pitch deck for investors
4. ⬜ Design 50 initial card concepts
5. ⬜ Set up development environment

### Pre-Launch (Weeks 2-12)
1. ⬜ Build MVP with core features
2. ⬜ Closed alpha test (100 users)
3. ⬜ Open beta (10K users)
4. ⬜ Smart contract audit
5. ⬜ Token generation event (TGE)
6. ⬜ Partner with 5 crypto influencers

### Launch & Beyond (Month 4+)
1. ⬜ Public launch on Telegram
2. ⬜ Airdrop campaign
3. ⬜ First tournament ($10K prize)
4. ⬜ Season 1 Battle Pass release
5. ⬜ Scale to 100K users
6. ⬜ Fundraise Series A ($2M)

---

## 🎬 CONCLUSION

**MEME WARS: Last Degen Standing** has the potential to become the breakout Telegram game of 2026 by combining:

- **Proven gameplay** (Last War tactics)
- **Viral culture** (meme cards)
- **Web3 innovation** (TON blockchain)
- **Mobile-first design** (Telegram native)
- **Sustainable economy** ($MWAR tokenomics)

With the right team and execution, this game can:
- Reach **1M users** in Year 1
- Generate **$10M revenue** annually
- Become a top 10 Telegram Mini App
- Exit via acquisition or DAO transition

**The question isn't IF it will work—it's WHEN do we start building?**

---

## 📚 APPENDIX

### A. Card Database Sample (10 cards)

| ID | Name | Type | Rarity | ATK | HP | Ability |
|----|------|------|--------|-----|----|----|
| 001 | Doge Tank | Tank | Common | 3 | 15 | Taunt: Enemies must attack this card first |
| 002 | Pepe Assassin | Assassin | Rare | 10 | 5 | First Strike: Attacks before enemy |
| 003 | Wojak HODL | Tank | Epic | 4 | 20 | Diamond Hands: +1 ATK per turn |
| 004 | Nurse Pepe | Support | Rare | 4 | 8 | Heal: Restore 3 HP to all allies |
| 005 | Elon Doge | Legendary | Legendary | 12 | 10 | Moon Shot: 50% chance to deal double damage |
| 006 | Bogdanoff Twins | Legendary | Mythical | 8 | 12 | Dump It: Swap positions of 2 enemy cards |
| 007 | Shiba Moon | Viral | Common | 6 | 6 | Viral: Deal 2 damage to adjacent enemies |
| 008 | Stonks Guy | Utility | Rare | 3 | 5 | Gains: Earn +20% $MWAR from this battle |
| 009 | Gigachad | Assassin | Epic | 11 | 7 | Chad Strike: Ignore enemy shields |
| 010 | Distracted BF | Viral | Rare | 5 | 5 | Distract: Enemy attacks random card |

### B. Tech Stack Details

**Frontend:**
```json
{
  "react": "^18.2.0",
  "vite": "^5.0.0",
  "tailwindcss": "^3.4.0",
  "framer-motion": "^11.0.0",
  "zustand": "^4.5.0",
  "@telegram-apps/sdk": "^1.0.0",
  "@tonconnect/ui-react": "^2.0.0"
}
```

**Backend:**
```json
{
  "node": "20.x",
  "express": "^4.18.0",
  "socket.io": "^4.6.0",
  "prisma": "^5.10.0",
  "redis": "^4.6.0",
  "@ton/ton": "^13.9.0"
}
```

### C. Marketing Budget (Year 1)

| Category | Budget | Expected Return |
|----------|--------|-----------------|
| Influencer Partnerships | $50K | 50K users |
| Telegram Ads | $30K | 30K users |
| Airdrop Campaign | $100K | 100K users |
| Tournament Prize Pools | $50K | Retention +20% |
| Community Management | $40K | Reduced churn |
| PR & Press Releases | $20K | Media coverage |
| **TOTAL** | **$290K** | **180K users** ($1.61 CAC) |

---

**Document Version:** 1.0
**Last Updated:** November 3, 2025
**Author:** Claude (AI Game Designer)
**Status:** Ready for Development 🚀
