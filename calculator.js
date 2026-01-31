const GEAR_PIECES = [
    { id: 'earpiece', name: 'Earpiece' },
    { id: 'head', name: 'Head' },
    { id: 'chest', name: 'Chest' },
    { id: 'gloves', name: 'Gloves' },
    { id: 'legs', name: 'Legs' },
    { id: 'boots', name: 'Boots' }
];

// Implant tertiary stats mapping
const IMPLANT_TERTIARY = {
    'Force Resistance': 'shield',
    'Fearless Victor': 'critical',
    'Dispatcher': 'alacrity',
    'Dynamic Force': 'critical',
    'Unmatched Haste': 'critical',
    'Locked and Loaded': 'alacrity',
    'Tactician': 'alacrity',
    'Concentrated Fire': 'critical',
    'Supercommando': 'shield',
    'Shock Trooper': 'alacrity',
    'Retaliator': 'shield',
    "Champion's Precision": 'critical',
    "Berserker's Call": 'critical',
    'Force Training': 'alacrity',
    'Revitalize': 'critical',
    'Gathering Storm': 'alacrity',
    'Energy Regulators': 'alacrity',
    'Improved Targeting': 'critical',
    'Aggressive Treatment': 'alacrity',
    'Overcharged Cell': 'alacrity',
    'Squad Leader': 'absorption',
    'Mandalorian Armaments': 'critical',
    'Second Wind': 'alacrity',
    'Ballast Point': 'absorption'
};

// All classes and specs data
const CLASSES_DATA = {
    empire: [
        {
            id: 'juggernaut',
            name: 'Juggernaut',
            icon: 'classes/juggernaut.png',
            specs: [
                { id: 'juggernaut-immortal', name: 'Immortal', role: 'tank' },
                { id: 'juggernaut-vengeance', name: 'Vengeance', role: 'dps' },
                { id: 'juggernaut-rage', name: 'Rage', role: 'dps' }
            ]
        },
        {
            id: 'marauder',
            name: 'Marauder',
            icon: 'classes/marauder.png',
            specs: [
                { id: 'marauder-annihilation', name: 'Annihilation', role: 'dps' },
                { id: 'marauder-carnage', name: 'Carnage', role: 'dps' },
                { id: 'marauder-fury', name: 'Fury', role: 'dps' }
            ]
        },
        {
            id: 'assassin',
            name: 'Assassin',
            icon: 'classes/assassin.png',
            specs: [
                { id: 'assassin-darkness', name: 'Darkness', role: 'tank' },
                { id: 'assassin-deception', name: 'Deception', role: 'dps' },
                { id: 'assassin-hatred', name: 'Hatred', role: 'dps' }
            ]
        },
        {
            id: 'sorcerer',
            name: 'Sorcerer',
            icon: 'classes/sorcerer.png',
            specs: [
                { id: 'sorcerer-corruption', name: 'Corruption', role: 'healer' },
                { id: 'sorcerer-lightning', name: 'Lightning', role: 'dps' },
                { id: 'sorcerer-madness', name: 'Madness', role: 'dps' }
            ]
        },
        {
            id: 'sniper',
            name: 'Sniper',
            icon: 'classes/sniper.png',
            specs: [
                { id: 'sniper-marksmanship', name: 'Marksmanship', role: 'dps' },
                { id: 'sniper-engineering', name: 'Engineering', role: 'dps' },
                { id: 'sniper-virulence', name: 'Virulence', role: 'dps' }
            ]
        },
        {
            id: 'operative',
            name: 'Operative',
            icon: 'classes/operative.png',
            specs: [
                { id: 'operative-medicine', name: 'Medicine', role: 'healer' },
                { id: 'operative-concealment', name: 'Concealment', role: 'dps' },
                { id: 'operative-lethality', name: 'Lethality', role: 'dps' }
            ]
        },
        {
            id: 'powertech',
            name: 'Powertech',
            icon: 'classes/powertech.png',
            specs: [
                { id: 'powertech-shieldtech', name: 'Shield Tech', role: 'tank' },
                { id: 'powertech-pyrotech', name: 'Pyrotech', role: 'dps' },
                { id: 'powertech-ap', name: 'Advanced Prototype', role: 'dps' }
            ]
        },
        {
            id: 'mercenary',
            name: 'Mercenary',
            icon: 'classes/mercenary.png',
            specs: [
                { id: 'mercenary-bodyguard', name: 'Bodyguard', role: 'healer' },
                { id: 'mercenary-arsenal', name: 'Arsenal', role: 'dps' },
                { id: 'mercenary-io', name: 'Innovative Ordnance', role: 'dps' }
            ]
        }
    ],
    republic: [
        {
            id: 'guardian',
            name: 'Guardian',
            icon: 'classes/guardian.png',
            specs: [
                { id: 'guardian-defense', name: 'Defense', role: 'tank' },
                { id: 'guardian-vigilance', name: 'Vigilance', role: 'dps' },
                { id: 'guardian-focus', name: 'Focus', role: 'dps' }
            ]
        },
        {
            id: 'sentinel',
            name: 'Sentinel',
            icon: 'classes/sentinel.png',
            specs: [
                { id: 'sentinel-watchman', name: 'Watchman', role: 'dps' },
                { id: 'sentinel-combat', name: 'Combat', role: 'dps' },
                { id: 'sentinel-concentration', name: 'Concentration', role: 'dps' }
            ]
        },
        {
            id: 'shadow',
            name: 'Shadow',
            icon: 'classes/shadow.png',
            specs: [
                { id: 'shadow-kinetic', name: 'Kinetic Combat', role: 'tank' },
                { id: 'shadow-infiltration', name: 'Infiltration', role: 'dps' },
                { id: 'shadow-serenity', name: 'Serenity', role: 'dps' }
            ]
        },
        {
            id: 'sage',
            name: 'Sage',
            icon: 'classes/sage.png',
            specs: [
                { id: 'sage-seer', name: 'Seer', role: 'healer' },
                { id: 'sage-telekinetics', name: 'Telekinetics', role: 'dps' },
                { id: 'sage-balance', name: 'Balance', role: 'dps' }
            ]
        },
        {
            id: 'gunslinger',
            name: 'Gunslinger',
            icon: 'classes/gunslinger.png',
            specs: [
                { id: 'gunslinger-sharpshooter', name: 'Sharpshooter', role: 'dps' },
                { id: 'gunslinger-saboteur', name: 'Saboteur', role: 'dps' },
                { id: 'gunslinger-dirtyfighting', name: 'Dirty Fighting', role: 'dps' }
            ]
        },
        {
            id: 'scoundrel',
            name: 'Scoundrel',
            icon: 'classes/scoundrel.png',
            specs: [
                { id: 'scoundrel-sawbones', name: 'Sawbones', role: 'healer' },
                { id: 'scoundrel-scrapper', name: 'Scrapper', role: 'dps' },
                { id: 'scoundrel-ruffian', name: 'Ruffian', role: 'dps' }
            ]
        },
        {
            id: 'vanguard',
            name: 'Vanguard',
            icon: 'classes/vanguard.png',
            specs: [
                { id: 'vanguard-shieldspecialist', name: 'Shield Specialist', role: 'tank' },
                { id: 'vanguard-tactics', name: 'Tactics', role: 'dps' },
                { id: 'vanguard-plasmatech', name: 'Plasmatech', role: 'dps' }
            ]
        },
        {
            id: 'commando',
            name: 'Commando',
            icon: 'classes/commando.png',
            specs: [
                { id: 'commando-combatmedic', name: 'Combat Medic', role: 'healer' },
                { id: 'commando-gunnery', name: 'Gunnery', role: 'dps' },
                { id: 'commando-assaultspecialist', name: 'Assault Specialist', role: 'dps' }
            ]
        }
    ]
};

// Saved builds storage
let savedBuilds = [];

// Weapons are now customizable (default: mainhand=critical, offhand=alacrity)
const WEAPON_PIECES = [
    { id: 'mainhand', name: 'Main Hand', defaultStat: 'critical' },
    { id: 'offhand', name: 'Off Hand', defaultStat: 'alacrity' }
];

const MAX_AUGMENTS = 14;

// Gear tiers with tertiary stats per piece (DPS/Healer)
const GEAR_TIERS = {
    '344': { name: 'Rating 344', gearStats: 640, weaponStats: 640, itemRating: 344 },
    '342': { name: 'Rating 342', gearStats: 627, weaponStats: 627, itemRating: 342 },
    '340': { name: 'Rating 340', gearStats: 614, weaponStats: 614, itemRating: 340 },
    '338': { name: 'Rating 338', gearStats: 602, weaponStats: 602, itemRating: 338 },
    '336': { name: 'Rating 336', gearStats: 589, weaponStats: 589, itemRating: 336 },
    '334': { name: 'Rating 334', gearStats: 577, weaponStats: 577, itemRating: 334 },
    '332': { name: 'Rating 332', gearStats: 556, weaponStats: 556, itemRating: 332 },
    '330': { name: 'Rating 330', gearStats: 554, weaponStats: 554, itemRating: 330 },
    '328': { name: 'Rating 328', gearStats: 543, weaponStats: 543, itemRating: 328 }
};

// Tank gear stats (Shield/Absorb) - same value for all pieces per IR
// Tank tertiary is lower than DPS/Healer
const TANK_GEAR_STATS = {
    '344': { head: 609, chest: 609, gloves: 609, legs: 609, boots: 609 },
    '342': { head: 597, chest: 597, gloves: 597, legs: 597, boots: 597 },
    '340': { head: 585, chest: 585, gloves: 585, legs: 585, boots: 585 },
    '338': { head: 573, chest: 573, gloves: 573, legs: 573, boots: 573 },
    '336': { head: 561, chest: 561, gloves: 561, legs: 561, boots: 561 },
    '334': { head: 550, chest: 550, gloves: 550, legs: 550, boots: 550 },
    '332': { head: 539, chest: 539, gloves: 539, legs: 539, boots: 539 },
    '330': { head: 527, chest: 527, gloves: 527, legs: 527, boots: 527 },
    '328': { head: 517, chest: 517, gloves: 517, legs: 517, boots: 517 }
};

// Tank tertiary stats per IR (for weapons and earpiece)
const TANK_TERTIARY_STATS = {
    '344': 609,
    '342': 597,
    '340': 585,
    '338': 573,
    '336': 561,
    '334': 550,
    '332': 539,
    '330': 527,
    '328': 517
};

// Implant tiers (separate from gear, max at 340)
const IMPLANT_TIERS = {
    '340': { name: 'Rating 340', stats: 614 },
    '338': { name: 'Rating 338', stats: 602 },
    '336': { name: 'Rating 336', stats: 589 },
    '334': { name: 'Rating 334', stats: 577 },
    '332': { name: 'Rating 332', stats: 566 },
    '330': { name: 'Rating 330', stats: 554 },
    '328': { name: 'Rating 328', stats: 543 }
};

// Default gear stats
let GEAR_STATS = 640;
let IMPLANT_STATS = 614;
let WEAPON_STATS = 640;

// Augment tiers (DPS/Healer)
const AUGMENT_TIERS = {
    'superior_86': { name: 'Superior 86 (7.7)', stats: 162, rating: 318, image: 'items/superior_86.png' },
    'advanced_86': { name: 'Advanced 86 (7.7)', stats: 147, rating: 310, image: 'items/advanced_86.png' },
    'augment_86': { name: 'Augment 86 (7.7)', stats: 133, rating: 302, image: 'items/augment_86.png' },
    'augment_83': { name: 'Augment 83 (7.7)', stats: 123, rating: 296, image: 'items/augment_86.png' },
    'superior_77': { name: 'Superior 77 (7.4)', stats: 130, rating: 300, image: 'items/superior_77.png' },
    'advanced_74': { name: 'Advanced 74 (7.4)', stats: 108, rating: 286, image: 'items/advanced_74.png' }
};

// Augment tiers for tanks (Shield/Absorb)
const TANK_AUGMENT_TIERS = {
    'superior_86': { name: 'Superior 86 (7.7)', stats: 162, rating: 318, image: 'items/superior_86_tank.png' },
    'advanced_86': { name: 'Advanced 86 (7.7)', stats: 147, rating: 310, image: 'items/advanced_86_tank.png' },
    'augment_86': { name: 'Augment 86 (7.7)', stats: 133, rating: 302, image: 'items/augment_86_tank.png' },
    'augment_83': { name: 'Augment 83 (7.7)', stats: 123, rating: 296, image: 'items/augment_86_tank.png' },
    'superior_77': { name: 'Superior 77 (7.4)', stats: 130, rating: 300, image: 'items/superior_77_tank.png' },
    'advanced_74': { name: 'Advanced 74 (7.4)', stats: 108, rating: 286, image: 'items/advanced_74_tank.png' }
};

// ========================================
// COMPLETE AUGMENT STATS (from Jedipedia)
// ========================================
// Format: { endurance, power, tertiary, mastery (for Versatile only) }

const AUGMENT_FULL_STATS = {
    // Superior 86 (Legendary - Gold)
    'superior_86': {
        tier: 'superior_86',
        quality: 'legendary',
        level: 80,
        rating: 318,
        endurance: 212,
        power: 212,
        tertiary: 162,  // Critical, Alacrity, Accuracy, Shield, Absorb, Defense
        mastery: 162,   // Versatile Augment only
        types: {
            versatile: { mastery: 162, endurance: 212, power: 212 },
            critical: { critical: 162, endurance: 212, power: 212 },
            alacrity: { alacrity: 162, endurance: 212, power: 212 },
            accuracy: { accuracy: 162, endurance: 212, power: 212 },
            shield: { shield: 162, endurance: 212, power: 212 },
            absorb: { absorb: 162, endurance: 212, power: 212 },
            redoubt: { defense: 162, endurance: 212, power: 212 }
        }
    },
    // Advanced 86 (Artifact - Purple)
    'advanced_86': {
        tier: 'advanced_86',
        quality: 'artifact',
        level: 80,
        rating: 310,
        endurance: 193,
        power: 193,
        tertiary: 147,
        mastery: 147,
        types: {
            versatile: { mastery: 147, endurance: 193, power: 193 },
            critical: { critical: 147, endurance: 193, power: 193 },
            alacrity: { alacrity: 147, endurance: 193, power: 193 },
            accuracy: { accuracy: 147, endurance: 193, power: 193 },
            shield: { shield: 147, endurance: 193, power: 193 },
            absorb: { absorb: 147, endurance: 193, power: 193 },
            redoubt: { defense: 147, endurance: 193, power: 193 }
        }
    },
    // Augment 86 (Prototype - Blue)
    'augment_86': {
        tier: 'augment_86',
        quality: 'prototype',
        level: 80,
        rating: 302,
        endurance: 175,
        power: 175,
        tertiary: 133,
        mastery: 133,
        types: {
            versatile: { mastery: 133, endurance: 175, power: 175 },
            critical: { critical: 133, endurance: 175, power: 175 },
            alacrity: { alacrity: 133, endurance: 175, power: 175 },
            accuracy: { accuracy: 133, endurance: 175, power: 175 },
            shield: { shield: 133, endurance: 175, power: 175 },
            absorb: { absorb: 133, endurance: 175, power: 175 },
            redoubt: { defense: 133, endurance: 175, power: 175 }
        }
    },
    // Augment 83 (Prototype - Blue)
    'augment_83': {
        tier: 'augment_83',
        quality: 'prototype',
        level: 80,
        rating: 296,
        endurance: 163,
        power: 163,
        tertiary: 123,
        mastery: 123,
        types: {
            versatile: { mastery: 123, endurance: 163, power: 163 },
            critical: { critical: 123, endurance: 163, power: 163 },
            alacrity: { alacrity: 123, endurance: 163, power: 163 },
            accuracy: { accuracy: 123, endurance: 163, power: 163 },
            shield: { shield: 123, endurance: 163, power: 163 },
            absorb: { absorb: 123, endurance: 163, power: 163 },
            redoubt: { defense: 123, endurance: 163, power: 163 }
        }
    },
    // Superior 77 (Legendary - Gold)
    'superior_77': {
        tier: 'superior_77',
        quality: 'legendary',
        level: 75,
        rating: 300,
        endurance: 171,
        power: 171,
        tertiary: 130,
        mastery: 130,
        types: {
            versatile: { mastery: 130, endurance: 171, power: 171 },
            critical: { critical: 130, endurance: 171, power: 171 },
            alacrity: { alacrity: 130, endurance: 171, power: 171 },
            accuracy: { accuracy: 130, endurance: 171, power: 171 },
            shield: { shield: 130, endurance: 171, power: 171 },
            absorb: { absorb: 130, endurance: 171, power: 171 },
            redoubt: { defense: 130, endurance: 171, power: 171 }
        }
    },
    // Advanced 74 (Artifact - Purple)
    'advanced_74': {
        tier: 'advanced_74',
        quality: 'artifact',
        level: 75,
        rating: 286,
        endurance: 144,
        power: 144,
        tertiary: 108,
        mastery: 108,
        types: {
            versatile: { mastery: 108, endurance: 144, power: 144 },
            critical: { critical: 108, endurance: 144, power: 144 },
            alacrity: { alacrity: 108, endurance: 144, power: 144 },
            accuracy: { accuracy: 108, endurance: 144, power: 144 },
            shield: { shield: 108, endurance: 144, power: 144 },
            absorb: { absorb: 108, endurance: 144, power: 144 },
            redoubt: { defense: 108, endurance: 144, power: 144 }
        }
    }
};

// Helper function to get full augment stats for a tier and type
function getAugmentFullStats(tier, type) {
    const augment = AUGMENT_FULL_STATS[tier];
    if (!augment) return null;
    if (type && augment.types[type]) {
        return augment.types[type];
    }
    return {
        endurance: augment.endurance,
        power: augment.power,
        tertiary: augment.tertiary,
        mastery: augment.mastery
    };
}

// Calculate total stats from augments
function calculateAugmentTotalStats(tier, augmentCounts) {
    // augmentCounts = { critical: 5, accuracy: 3, alacrity: 2, versatile: 4, shield: 0, absorb: 0, redoubt: 0 }
    const augment = AUGMENT_FULL_STATS[tier];
    if (!augment) return null;

    const totals = {
        mastery: 0,
        endurance: 0,
        power: 0,
        critical: 0,
        alacrity: 0,
        accuracy: 0,
        shield: 0,
        absorb: 0,
        defense: 0
    };

    for (const [type, count] of Object.entries(augmentCounts)) {
        if (count > 0 && augment.types[type]) {
            const stats = augment.types[type];
            for (const [stat, value] of Object.entries(stats)) {
                if (totals.hasOwnProperty(stat)) {
                    totals[stat] += value * count;
                }
            }
        }
    }

    return totals;
}

// Tank relic stats by item rating
// Rakata Relic of Avoidance = Absorption Rating
// Rakata Relic of the Shield Matrix = Shield Rating
const TANK_RELIC_STATS = {
    '344': 1055,
    '342': 1035,
    '340': 1015,
    '338': 995,
    '336': 976
};

// Default augment stats (will be updated based on selection)
let AUGMENT_STATS = 162;

// Base thresholds (will be dynamically calculated)
const THRESHOLDS = {
    alacrity: 2054,
    accuracy: 2694
};

// Alacrity thresholds based on GCD target
// Format: [noGuildPerk, withGuildPerk (Zeal +5%)]
// GCD targets: 1.4s = 7.1429%, 1.3s = 15.3846%, 1.2s = 25%
const ALACRITY_THRESHOLDS = {
    // No passive alacrity buff (0%) - Standard DPS specs
    0: {
        '1.4': [2054, 560],     // 7.14% needed, with perk only 2.14%
        '1.3': [5431, 3209],    // 15.38% needed, with perk only 10.38%
        '1.2': [13531, 8296]    // 25% needed, with perk only 20%
    },
    // 3% passive alacrity buff (Carnage/Combat, Arsenal/Gunnery)
    3: {
        '1.4': [1123, 0],       // 4.14% needed, with perk already at 8%
        '1.3': [3596, 2115],    // 12.38% needed, with perk only 7.38%
        '1.2': [9541, 5806]     // 22% needed, with perk only 17%
    },
    // 5% passive alacrity buff (Lightning/Telekinetics) - Mental Alacrity
    5: {
        '1.4': [560, 0],        // 2.14% needed, with perk already at 10%
        '1.3': [3209, 1454],    // 10.38% needed, with perk only 5.38%
        '1.2': [8296, 4595],    // 20% needed, with perk only 15%
        '1.1': [2125, 0]        // For Polarity Shift (1.1s GCD during buff)
    }
};

// Lag compensation bonus (for high latency players)
const LAG_COMPENSATION_BONUS = 150;

// Accuracy thresholds based on target percentage
const ACCURACY_THRESHOLDS = {
    '110': 2694,  // 110% - PVE Standard (bosses have 10% defense)
    '105': 1319   // 105% - PVP (players have 5% base defense)
};

// Character level for stat calculations (7.0+)
const CHARACTER_LEVEL = 80;

// Alacrity coefficient for 7.0+ (empirically derived from parser data)
// 2054 rating = 7.14% alacrity at level 80
const ALACRITY_COEFFICIENT = 256;

// Convert accuracy rating to percentage (base 100% + bonus from rating)
function getAccuracyPercent(rating) {
    // Formula: 30*(1-((1-(.01/.3))^(accuracy/(level*2.015))))
    // (1-(.01/.3)) = 0.9667
    const bonus = 30 * (1 - Math.pow(0.9667, rating / (CHARACTER_LEVEL * 2.015)));
    return 100 + bonus;
}

// Convert alacrity rating to percentage (from gear/augments only)
function getAlacrityPercentFromRating(rating) {
    // 7.0+ formula: 30*(1-0.9667^(rating/256))
    // Verified: 2054 rating = 7.14%, 5431 rating = 15.38%
    return 30 * (1 - Math.pow(0.9667, rating / ALACRITY_COEFFICIENT));
}

// Alacrity buff values
const ALACRITY_BUFFS = {
    guildPerk: 5,           // Zeal Guild Perk
    berserk: 30,            // Berserk/Zen (Carnage/Combat)
    polarityShift: 20,      // Polarity Shift/Mental Alacrity (Sorc/Sage)
    alacrityAdrenal: 3.7384,// Alacrity Adrenal
    fatesealerRelic: 7.9181 // Primeval Fatesealer Relic
};

// Get total alacrity percentage including all buffs
function getAlacrityPercent(rating) {
    // Add Lag Compensation bonus (+150 rating) if enabled
    const lagCompensation = document.getElementById('lagCompensation')?.checked || false;
    if (lagCompensation) {
        rating += LAG_COMPENSATION_BONUS;
    }

    let alacPercent = getAlacrityPercentFromRating(rating);

    // Add Guild Perk bonus (+5%)
    const guildPerk = document.getElementById('guildPerk')?.checked || false;
    if (guildPerk) {
        alacPercent += ALACRITY_BUFFS.guildPerk;
    }

    // Add spec passive alacrity buff (e.g., Lightning 5%, Carnage 3%)
    if (currentSpec && SPEC_CONFIGS[currentSpec]) {
        alacPercent += SPEC_CONFIGS[currentSpec].alacrityBuff || 0;
    }

    // Add Berserk/Zen buff (+30%) - Carnage/Combat only
    const berserkBuff = document.getElementById('berserkBuff')?.checked || false;
    if (berserkBuff) {
        alacPercent += ALACRITY_BUFFS.berserk;
    }

    // Add Polarity Shift/Mental Alacrity buff (+20%) - Sorc/Sage only
    const polarityShiftBuff = document.getElementById('polarityShiftBuff')?.checked || false;
    if (polarityShiftBuff) {
        alacPercent += ALACRITY_BUFFS.polarityShift;
    }

    // Add Alacrity Adrenal buff (+3.7384%)
    const alacrityAdrenal = document.getElementById('alacrityAdrenal')?.checked || false;
    if (alacrityAdrenal) {
        alacPercent += ALACRITY_BUFFS.alacrityAdrenal;
    }

    // Add Primeval Fatesealer Relic buff (+7.9181%)
    const fatesealerRelic = document.getElementById('fatesealerRelic')?.checked || false;
    if (fatesealerRelic) {
        alacPercent += ALACRITY_BUFFS.fatesealerRelic;
    }

    return alacPercent;
}

// Function to get the correct alacrity threshold
function getAlacrityThreshold() {
    const targetGCD = document.getElementById('targetGCD')?.value || '1.4';
    const guildPerk = document.getElementById('guildPerk')?.checked || false;
    const lagCompensation = document.getElementById('lagCompensation')?.checked || false;

    // Get spec's passive alacrity buff
    let alacrityBuff = 0;
    if (currentSpec && SPEC_CONFIGS[currentSpec]) {
        alacrityBuff = SPEC_CONFIGS[currentSpec].alacrityBuff || 0;
    }

    // Get threshold from table
    const thresholds = ALACRITY_THRESHOLDS[alacrityBuff] || ALACRITY_THRESHOLDS[0];
    const gcdThresholds = thresholds[targetGCD] || thresholds['1.4'];

    let baseThreshold = guildPerk ? gcdThresholds[1] : gcdThresholds[0];

    // Add lag compensation if enabled
    if (lagCompensation && baseThreshold > 0) {
        baseThreshold += LAG_COMPENSATION_BONUS;
    }

    return baseThreshold;
}

// Function to check if current spec is a healer (no accuracy needed)
function isHealerSpec() {
    if (currentSpec && SPEC_CONFIGS[currentSpec]) {
        return SPEC_CONFIGS[currentSpec].role === 'healer';
    }
    return false;
}

// Function to check if current spec is a tank (uses Shield/Absorb instead of Alacrity/Accuracy/Critical)
function isTankSpec() {
    if (currentSpec && SPEC_CONFIGS[currentSpec]) {
        return SPEC_CONFIGS[currentSpec].role === 'tank';
    }
    return false;
}

// Function to get shield target range for tanks
function getShieldTarget() {
    if (currentSpec && SPEC_CONFIGS[currentSpec] && SPEC_CONFIGS[currentSpec].shieldTarget) {
        return SPEC_CONFIGS[currentSpec].shieldTarget;
    }
    return [5000, 5500]; // Default
}

// Function to check if current spec is Lightning/Telekinetics (has Mental Alacrity)
function isLightningSpec() {
    return currentSpec === 'sorcerer-lightning' || currentSpec === 'sage-telekinetics';
}

// Function to update GCD options based on spec
function updateGCDOptions() {
    const lightningOptions = document.querySelectorAll('.gcd-lightning-only');
    const isLightning = isLightningSpec();

    lightningOptions.forEach(option => {
        option.style.display = isLightning ? '' : 'none';
    });

    // If not Lightning and currently on a Lightning-only GCD, reset to 1.4
    const targetGCD = document.getElementById('targetGCD');
    if (targetGCD && !isLightning) {
        const currentValue = targetGCD.value;
        if (currentValue === '1.1') {
            targetGCD.value = '1.4';
        }
    }
}

// Function to get accuracy threshold (0 for healers, based on target for DPS)
function getAccuracyThreshold() {
    if (isHealerSpec()) return 0;
    const accuracyTarget = document.getElementById('accuracyTarget')?.value || '110';
    return ACCURACY_THRESHOLDS[accuracyTarget] || 2694;
}

// Function to update threshold display and toggle DPS/Tank UI panels
function updateThresholdDisplay() {
    const dpsThresholds = document.getElementById('dps-thresholds');
    const tankThresholds = document.getElementById('tank-thresholds');
    const dpsAugmentButtons = document.getElementById('dps-augment-buttons');
    const tankAugmentButtons = document.getElementById('tank-augment-buttons');
    const dpsDetails = document.getElementById('dps-details');
    const tankDetails = document.getElementById('tank-details');
    const dpsGearDist = document.getElementById('dps-gear-distribution');
    const tankGearDist = document.getElementById('tank-gear-distribution');
    const dpsAugmentsSummary = document.getElementById('dps-augments-summary');
    const tankAugmentsSummary = document.getElementById('tank-augments-summary');
    const dpsBreakdownHeader = document.getElementById('dps-breakdown-header');
    const tankBreakdownHeader = document.getElementById('tank-breakdown-header');
    const accuracyTargetRow = document.querySelector('.dps-only-row');

    if (isTankSpec()) {
        // Show tank UI, hide DPS UI
        if (dpsThresholds) dpsThresholds.style.display = 'none';
        if (tankThresholds) tankThresholds.style.display = 'block';
        if (dpsAugmentButtons) dpsAugmentButtons.style.display = 'none';
        if (tankAugmentButtons) tankAugmentButtons.style.display = 'flex';
        if (dpsDetails) dpsDetails.style.display = 'none';
        if (tankDetails) tankDetails.style.display = 'block';
        if (dpsGearDist) dpsGearDist.style.display = 'none';
        if (tankGearDist) tankGearDist.style.display = 'grid';
        if (dpsAugmentsSummary) dpsAugmentsSummary.style.display = 'none';
        if (tankAugmentsSummary) tankAugmentsSummary.style.display = 'flex';
        if (dpsBreakdownHeader) dpsBreakdownHeader.style.display = 'none';
        if (tankBreakdownHeader) tankBreakdownHeader.style.display = '';
        if (accuracyTargetRow) accuracyTargetRow.style.display = 'none';

        const shieldTarget = getShieldTarget();
        const shieldEl = document.getElementById('shieldThreshold');
        if (shieldEl) {
            shieldEl.textContent = `${shieldTarget[0]}-${shieldTarget[1]}`;
        }

        // Update global thresholds for tanks
        THRESHOLDS.shield = shieldTarget;
        THRESHOLDS.alacrity = 0;
        THRESHOLDS.accuracy = 0;
    } else {
        // Show DPS/Healer UI, hide tank UI
        if (dpsThresholds) dpsThresholds.style.display = 'block';
        if (tankThresholds) tankThresholds.style.display = 'none';
        if (dpsAugmentButtons) dpsAugmentButtons.style.display = 'flex';
        if (tankAugmentButtons) tankAugmentButtons.style.display = 'none';
        if (dpsDetails) dpsDetails.style.display = 'block';
        if (tankDetails) tankDetails.style.display = 'none';
        if (dpsGearDist) dpsGearDist.style.display = 'grid';
        if (tankGearDist) tankGearDist.style.display = 'none';
        if (dpsAugmentsSummary) dpsAugmentsSummary.style.display = 'flex';
        if (tankAugmentsSummary) tankAugmentsSummary.style.display = 'none';
        if (dpsBreakdownHeader) dpsBreakdownHeader.style.display = '';
        if (tankBreakdownHeader) tankBreakdownHeader.style.display = 'none';
        // Show accuracy target only for DPS (not healers)
        if (accuracyTargetRow) accuracyTargetRow.style.display = isHealerSpec() ? 'none' : '';

        const alacrityThreshold = getAlacrityThreshold();
        const accuracyThreshold = getAccuracyThreshold();

        const alacrityEl = document.getElementById('alacrityThreshold');
        const accuracyEl = document.getElementById('accuracyThreshold');

        if (alacrityEl) {
            alacrityEl.textContent = alacrityThreshold;
        }
        if (accuracyEl) {
            if (accuracyThreshold === 0) {
                accuracyEl.textContent = 'N/A (Healer)';
                accuracyEl.style.color = '#666';
            } else {
                accuracyEl.textContent = accuracyThreshold;
                accuracyEl.style.color = '';
            }
        }

        // Update global thresholds
        THRESHOLDS.alacrity = alacrityThreshold;
        THRESHOLDS.accuracy = accuracyThreshold;
        THRESHOLDS.shield = null;
    }

    // Update spec-specific buff visibility
    updateBuffVisibility();
}

// Function to check if current spec is Carnage/Combat (has Berserk/Zen)
function isCarnageSpec() {
    return currentSpec === 'marauder-carnage' || currentSpec === 'sentinel-combat';
}

// Function to check if current spec is Sorcerer/Sage (has Polarity Shift/Mental Alacrity)
function isSorcSageSpec() {
    return currentSpec && (
        currentSpec.startsWith('sorcerer-') ||
        currentSpec.startsWith('sage-')
    );
}

// Function to update buff checkbox visibility based on spec
function updateBuffVisibility() {
    const carnageBuffRow = document.querySelector('.buff-carnage-only');
    const sorcBuffRow = document.querySelector('.buff-sorc-only');
    const dpsHealerBuffRows = document.querySelectorAll('.dps-healer-only');

    // Berserk/Zen - only for Carnage/Combat
    if (carnageBuffRow) {
        carnageBuffRow.style.display = isCarnageSpec() ? '' : 'none';
        // Uncheck if hidden
        if (!isCarnageSpec()) {
            const checkbox = document.getElementById('berserkBuff');
            if (checkbox) checkbox.checked = false;
        }
    }

    // Polarity Shift/Mental Alacrity - only for Sorc/Sage
    if (sorcBuffRow) {
        sorcBuffRow.style.display = isSorcSageSpec() ? '' : 'none';
        // Uncheck if hidden
        if (!isSorcSageSpec()) {
            const checkbox = document.getElementById('polarityShiftBuff');
            if (checkbox) checkbox.checked = false;
        }
    }

    // Alacrity Adrenal and Fatesealer Relic - only for DPS/Healer (not tanks)
    dpsHealerBuffRows.forEach(row => {
        row.style.display = isTankSpec() ? 'none' : '';
    });
    // Uncheck if tank
    if (isTankSpec()) {
        const adrenal = document.getElementById('alacrityAdrenal');
        const relic = document.getElementById('fatesealerRelic');
        if (adrenal) adrenal.checked = false;
        if (relic) relic.checked = false;
    }
}

const STIM_STATS = {
    '': { accuracy: 0, critical: 0 },  // Empty/no selection
    accuracy_critical: { accuracy: 264, critical: 109 },
    mastery_power: { accuracy: 0, critical: 0 }
};

const CRYSTAL_STATS = {
    '': { critical: 0 },  // Empty/no selection
    critical: { critical: 82 },
    mastery: { critical: 0 }
};

// ========================================
// BUFF SYSTEM - Datacrons, Class Buffs, Companion Buffs
// ========================================

// Datacron flat stat bonuses (by planet/location)
const DATACRON_BUFFS = {
    onderon: { mastery: 7, endurance: 0, presence: 7, name: 'Onderon' },
    meksha: { mastery: 7, endurance: 7, presence: 0, name: 'Mek-Sha' },
    ossus: { mastery: 6, endurance: 2, presence: 5, name: 'Ossus' },
    rishi: { mastery: 40, endurance: 0, presence: 0, name: 'Rishi' },
    makeb: { mastery: 0, endurance: 10, presence: 10, name: 'Makeb' },
    fleet: { mastery: 10, endurance: 0, presence: 0, name: 'Fleet' },
    basegame: { mastery: 161, endurance: 37, presence: 41, name: 'Base Game Planets' }
};

// Class buffs (5% multipliers)
const CLASS_BUFFS = {
    markOfPower: {
        stat: 'mastery',
        value: 0.05,
        name: 'Mark of Power',
        description: 'Sith Inquisitor - +5% Mastery',
        icon: 'buffs/mark_of_power.png'
    },
    unnaturalMight: {
        stat: 'damage',
        value: 0.05,
        name: 'Unnatural Might',
        description: 'Sith Warrior - +5% Damage/Healing',
        icon: 'buffs/unnatural_might.png'
    },
    coordination: {
        stat: 'critical',
        value: 0.05,
        name: 'Coordination',
        description: 'Imperial Agent - +5% Critical Chance',
        icon: 'buffs/coordination.png'
    },
    huntersBoon: {
        stat: 'endurance',
        value: 0.05,
        name: "Hunter's Boon",
        description: 'Bounty Hunter - +5% Endurance',
        icon: 'buffs/hunters_boon.png'
    }
};

// Companion buffs (1% bonuses)
const COMPANION_BUFFS = {
    rangedTank: {
        stat: 'maxHp',
        value: 0.01,
        name: 'Ranged Tank',
        description: '+1% Max HP (e.g., T7-O1)',
        icon: 'buffs/ranged_tank.png'
    },
    meleeTank: {
        stat: 'accuracy',
        value: 0.01,
        name: 'Melee Tank',
        description: '+1% Accuracy (e.g., SCORPIO)',
        icon: 'buffs/melee_tank.png'
    },
    rangedDps: {
        stat: 'critChance',
        value: 0.01,
        name: 'Ranged DPS',
        description: '+1% Critical Chance (e.g., Aric Jorgan)',
        icon: 'buffs/ranged_dps.png'
    },
    meleeDps: {
        stat: 'critDamage',
        value: 0.01,
        name: 'Melee DPS',
        description: '+1% Critical Damage (e.g., Torian Cadera)',
        icon: 'buffs/melee_dps.png'
    },
    healer: {
        stat: 'healingReceived',
        value: 0.01,
        name: 'Healer',
        description: '+1% Healing Received (e.g., Malavai Quinn)',
        icon: 'buffs/healer.png'
    }
};

// Get active datacron buffs
function getDatacronBuffs() {
    const buffs = { mastery: 0, endurance: 0, presence: 0 };

    for (const [id, datacron] of Object.entries(DATACRON_BUFFS)) {
        const checkbox = document.getElementById(`datacron_${id}`);
        if (checkbox && checkbox.checked) {
            buffs.mastery += datacron.mastery;
            buffs.endurance += datacron.endurance;
            buffs.presence += datacron.presence;
        }
    }

    return buffs;
}

// Get active class buffs
function getClassBuffs() {
    const buffs = {
        mastery: 0,
        damage: 0,
        critical: 0,
        endurance: 0
    };

    for (const [id, buff] of Object.entries(CLASS_BUFFS)) {
        const checkbox = document.getElementById(`classBuff_${id}`);
        if (checkbox && checkbox.checked) {
            buffs[buff.stat] += buff.value;
        }
    }

    return buffs;
}

// Get active companion buffs
function getCompanionBuffs() {
    const buffs = {
        maxHp: 0,
        accuracy: 0,
        critChance: 0,
        critDamage: 0,
        healingReceived: 0
    };

    for (const [id, buff] of Object.entries(COMPANION_BUFFS)) {
        const checkbox = document.getElementById(`companionBuff_${id}`);
        if (checkbox && checkbox.checked) {
            buffs[buff.stat] += buff.value;
        }
    }

    return buffs;
}

// Calculate total mastery multiplier (from class buffs)
function getMasteryMultiplier() {
    const classBuffs = getClassBuffs();
    return 1 + classBuffs.mastery;
}

// Calculate total endurance multiplier (from class buffs)
function getEnduranceMultiplier() {
    const classBuffs = getClassBuffs();
    return 1 + classBuffs.endurance;
}

// Calculate total damage/healing multiplier
function getDamageMultiplier() {
    const classBuffs = getClassBuffs();
    return 1 + classBuffs.damage;
}

// Calculate total critical chance bonus (percentage points)
function getCriticalChanceBonus() {
    const classBuffs = getClassBuffs();
    const companionBuffs = getCompanionBuffs();
    return (classBuffs.critical + companionBuffs.critChance) * 100; // Convert to percentage points
}

// Calculate total critical damage bonus (percentage points)
function getCriticalDamageBonus() {
    const companionBuffs = getCompanionBuffs();
    return companionBuffs.critDamage * 100; // Convert to percentage points
}

// Calculate accuracy bonus from companion (percentage points)
function getAccuracyBonus() {
    const companionBuffs = getCompanionBuffs();
    return companionBuffs.accuracy * 100; // Convert to percentage points
}

// Calculate HP multiplier
function getHpMultiplier() {
    const companionBuffs = getCompanionBuffs();
    return 1 + companionBuffs.maxHp;
}

// Toggle all datacrons checkbox
function toggleAllDatacrons(checked) {
    for (const id of Object.keys(DATACRON_BUFFS)) {
        const checkbox = document.getElementById(`datacron_${id}`);
        if (checkbox) {
            checkbox.checked = checked;
        }
    }
    updateBuffsDisplay();
}

// Toggle all class buffs checkbox
function toggleAllClassBuffs(checked) {
    for (const id of Object.keys(CLASS_BUFFS)) {
        const checkbox = document.getElementById(`classBuff_${id}`);
        if (checkbox) {
            checkbox.checked = checked;
        }
    }
    updateBuffsDisplay();
}

// Toggle all companion buffs checkbox
function toggleAllCompanionBuffs(checked) {
    for (const id of Object.keys(COMPANION_BUFFS)) {
        const checkbox = document.getElementById(`companionBuff_${id}`);
        if (checkbox) {
            checkbox.checked = checked;
        }
    }
    updateBuffsDisplay();
}

// Update the "All" checkbox state based on children
function updateAllCheckboxState(allCheckboxId, childPrefix, items) {
    const allCheckbox = document.getElementById(allCheckboxId);
    if (!allCheckbox) return;

    let allChecked = true;
    let noneChecked = true;

    for (const id of Object.keys(items)) {
        const checkbox = document.getElementById(`${childPrefix}${id}`);
        if (checkbox) {
            if (checkbox.checked) noneChecked = false;
            else allChecked = false;
        }
    }

    allCheckbox.checked = allChecked;
    allCheckbox.indeterminate = !allChecked && !noneChecked;
}

// Update buffs display and recalculate
function updateBuffsDisplay() {
    // Update "All" checkbox states
    updateAllCheckboxState('allDatacrons', 'datacron_', DATACRON_BUFFS);
    updateAllCheckboxState('allClassBuffs', 'classBuff_', CLASS_BUFFS);
    updateAllCheckboxState('allCompanionBuffs', 'companionBuff_', COMPANION_BUFFS);

    // Update stats display
    const datacronBuffs = getDatacronBuffs();
    const datacronSummary = document.getElementById('datacronBuffsSummary');
    if (datacronSummary) {
        const parts = [];
        if (datacronBuffs.mastery > 0) parts.push(`+${datacronBuffs.mastery} Mast`);
        if (datacronBuffs.endurance > 0) parts.push(`+${datacronBuffs.endurance} End`);
        datacronSummary.textContent = parts.length > 0 ? parts.join(', ') : 'None';
    }

    // Update calculated stats if display is available
    if (typeof updateCalculatedStatsDisplay === 'function') {
        updateCalculatedStatsDisplay();
    }
}

// Toggle dropdown visibility functions
function toggleDatacronDropdown() {
    const list = document.getElementById('datacronsList');
    if (list) {
        list.style.display = list.style.display === 'none' ? 'block' : 'none';
    }
}

function toggleClassBuffsDropdown() {
    const list = document.getElementById('classBuffsList');
    if (list) {
        list.style.display = list.style.display === 'none' ? 'block' : 'none';
    }
}

function toggleCompanionBuffsDropdown() {
    const list = document.getElementById('companionBuffsList');
    if (list) {
        list.style.display = list.style.display === 'none' ? 'block' : 'none';
    }
}

// Initialize buffs on page load
function initializeBuffs() {
    updateBuffsDisplay();
}

// ========================================
// COMPLETE STAT SYSTEM - Item Stats & Calculations
// ========================================

// Base character stats at level 80 (naked character)
const BASE_CHARACTER_STATS = {
    mastery: 1000,
    endurance: 900,
    power: 0,
    critical: 0,
    alacrity: 0,
    accuracy: 0,
    defense: 0,
    shield: 0,
    absorption: 0,
    presence: 765
};

// Human legacy bonus
const LEGACY_BONUS = {
    presence: 100
};

// Base HP at level 80
const BASE_HP = 52295;
const ENDURANCE_HP_COEFFICIENT = 14;

// Item stats by rating (DPS gear - weapons and armor)
// Format: { mastery, power, endurance, tertiary }
const ITEM_STATS_BY_RATING = {
    // Rating : { weapon stats, armor stats (chest/head/legs), armor stats (gloves/boots/belt/bracers) }
    '344': {
        weapon: { mastery: 1275, power: 981, endurance: 1512, tertiary: 640 },
        armorPrimary: { mastery: 1275, power: 981, endurance: 1512, tertiary: 640 },
        armorSecondary: { mastery: 850, power: 654, endurance: 1008, tertiary: 427 },
        earpiece: { mastery: 850, power: 654, endurance: 1008, tertiary: 640 }
    },
    '342': {
        weapon: { mastery: 1249, power: 961, endurance: 1481, tertiary: 627 },
        armorPrimary: { mastery: 1249, power: 961, endurance: 1481, tertiary: 627 },
        armorSecondary: { mastery: 833, power: 641, endurance: 987, tertiary: 418 },
        earpiece: { mastery: 833, power: 641, endurance: 987, tertiary: 627 }
    },
    '340': {
        weapon: { mastery: 1223, power: 940, endurance: 1450, tertiary: 614 },
        armorPrimary: { mastery: 1223, power: 940, endurance: 1450, tertiary: 614 },
        armorSecondary: { mastery: 815, power: 627, endurance: 967, tertiary: 409 },
        earpiece: { mastery: 815, power: 627, endurance: 967, tertiary: 614 }
    },
    '338': {
        weapon: { mastery: 1199, power: 921, endurance: 1421, tertiary: 602 },
        armorPrimary: { mastery: 1199, power: 921, endurance: 1421, tertiary: 602 },
        armorSecondary: { mastery: 799, power: 614, endurance: 947, tertiary: 401 },
        earpiece: { mastery: 799, power: 614, endurance: 947, tertiary: 602 }
    },
    '336': {
        weapon: { mastery: 1175, power: 901, endurance: 1390, tertiary: 589 },
        armorPrimary: { mastery: 1175, power: 901, endurance: 1390, tertiary: 589 },
        armorSecondary: { mastery: 783, power: 601, endurance: 927, tertiary: 393 },
        earpiece: { mastery: 783, power: 601, endurance: 927, tertiary: 589 }
    },
    '334': {
        weapon: { mastery: 1150, power: 881, endurance: 1360, tertiary: 577 },
        armorPrimary: { mastery: 1150, power: 881, endurance: 1360, tertiary: 577 },
        armorSecondary: { mastery: 767, power: 587, endurance: 907, tertiary: 385 },
        earpiece: { mastery: 767, power: 587, endurance: 907, tertiary: 577 }
    },
    '332': {
        weapon: { mastery: 1127, power: 864, endurance: 1333, tertiary: 566 },
        armorPrimary: { mastery: 1127, power: 864, endurance: 1333, tertiary: 566 },
        armorSecondary: { mastery: 751, power: 576, endurance: 889, tertiary: 377 },
        earpiece: { mastery: 751, power: 576, endurance: 889, tertiary: 566 }
    },
    '330': {
        weapon: { mastery: 1104, power: 845, endurance: 1304, tertiary: 554 },
        armorPrimary: { mastery: 1104, power: 845, endurance: 1304, tertiary: 554 },
        armorSecondary: { mastery: 736, power: 563, endurance: 869, tertiary: 369 },
        earpiece: { mastery: 736, power: 563, endurance: 869, tertiary: 554 }
    },
    '328': {
        weapon: { mastery: 1081, power: 828, endurance: 1278, tertiary: 543 },
        armorPrimary: { mastery: 1081, power: 828, endurance: 1278, tertiary: 543 },
        armorSecondary: { mastery: 721, power: 552, endurance: 852, tertiary: 362 },
        earpiece: { mastery: 721, power: 552, endurance: 852, tertiary: 543 }
    }
};

// Weapon damage by rating and type
const WEAPON_DAMAGE_BY_RATING = {
    '344': { saber: [1714, 2571], staff: [2057, 3085], pistol: [1500, 2786], sniper: [2314, 2829], cannon: [1800, 3343], knife: [1849, 2774], shotgun: [1732, 2887] },
    '342': { saber: [1680, 2520], staff: [2016, 3024], pistol: [1470, 2730], sniper: [2268, 2772], cannon: [1764, 3276], knife: [1812, 2718], shotgun: [1697, 2828] },
    '340': { saber: [1646, 2469], staff: [1975, 2963], pistol: [1440, 2674], sniper: [2222, 2716], cannon: [1728, 3209], knife: [1775, 2663], shotgun: [1662, 2770] },
    '338': { saber: [1612, 2418], staff: [1934, 2902], pistol: [1411, 2619], sniper: [2176, 2660], cannon: [1692, 3142], knife: [1738, 2607], shotgun: [1627, 2712] },
    '336': { saber: [1578, 2367], staff: [1894, 2840], pistol: [1381, 2564], sniper: [2130, 2604], cannon: [1656, 3075], knife: [1701, 2552], shotgun: [1592, 2654] },
    '334': { saber: [1544, 2316], staff: [1853, 2779], pistol: [1351, 2509], sniper: [2084, 2548], cannon: [1620, 3008], knife: [1664, 2496], shotgun: [1557, 2596] },
    '332': { saber: [1510, 2265], staff: [1812, 2718], pistol: [1321, 2454], sniper: [2038, 2491], cannon: [1584, 2941], knife: [1627, 2441], shotgun: [1522, 2537] },
    '330': { saber: [1476, 2214], staff: [1771, 2657], pistol: [1292, 2399], sniper: [1992, 2435], cannon: [1548, 2875], knife: [1590, 2385], shotgun: [1487, 2479] },
    '328': { saber: [1442, 2163], staff: [1730, 2596], pistol: [1262, 2344], sniper: [1946, 2379], cannon: [1512, 2808], knife: [1553, 2330], shotgun: [1452, 2421] }
};

// Force/Tech power by rating (for F/T damage calculations)
const FT_POWER_BY_RATING = {
    '344': 3740,
    '342': 3664,
    '340': 3588,
    '338': 3512,
    '336': 3436,
    '334': 3360,
    '332': 3284,
    '330': 3208,
    '328': 3132
};

// Armor values by rating and type (light/medium/heavy) and slot (primary/secondary)
const ARMOR_BY_RATING = {
    '344': { lightPri: 1100, lightSec: 688, mediumPri: 1559, mediumSec: 974, heavyPri: 2078, heavySec: 1299 },
    '342': { lightPri: 1078, lightSec: 674, mediumPri: 1527, mediumSec: 954, heavyPri: 2036, heavySec: 1273 },
    '340': { lightPri: 1056, lightSec: 660, mediumPri: 1496, mediumSec: 935, heavyPri: 1994, heavySec: 1246 },
    '338': { lightPri: 1034, lightSec: 646, mediumPri: 1464, mediumSec: 915, heavyPri: 1952, heavySec: 1220 },
    '336': { lightPri: 1012, lightSec: 633, mediumPri: 1433, mediumSec: 896, heavyPri: 1910, heavySec: 1194 },
    '334': { lightPri: 990, lightSec: 619, mediumPri: 1402, mediumSec: 876, heavyPri: 1868, heavySec: 1168 },
    '332': { lightPri: 968, lightSec: 605, mediumPri: 1371, mediumSec: 857, heavyPri: 1828, heavySec: 1143 },
    '330': { lightPri: 946, lightSec: 591, mediumPri: 1340, mediumSec: 837, heavyPri: 1786, heavySec: 1116 },
    '328': { lightPri: 924, lightSec: 578, mediumPri: 1309, mediumSec: 818, heavyPri: 1744, heavySec: 1090 }
};

// Class armor types
const CLASS_ARMOR_TYPE = {
    'juggernaut': 'heavy', 'guardian': 'heavy',
    'powertech': 'heavy', 'vanguard': 'heavy',
    'mercenary': 'heavy', 'commando': 'heavy',
    'marauder': 'medium', 'sentinel': 'medium',
    'sniper': 'medium', 'gunslinger': 'medium',
    'operative': 'medium', 'scoundrel': 'medium',
    'assassin': 'light', 'shadow': 'light',
    'sorcerer': 'light', 'sage': 'light'
};

// ========================================
// STAT CALCULATION FORMULAS
// ========================================

// Calculate accuracy percentage from rating
function calculateAccuracyPercent(rating) {
    // Formula: 30*(1-0.9667^(rating/(level*2.015))) + 100%
    const bonus = 30 * (1 - Math.pow(0.9667, rating / (CHARACTER_LEVEL * 2.015)));
    const companionBonus = getAccuracyBonus(); // +1% from Melee Tank companion
    return 100 + bonus + companionBonus;
}

// Calculate critical chance percentage from crit rating and mastery
function calculateCritChance(critRating, mastery) {
    // Base 5% crit chance
    let critChance = 5;

    // From crit rating: 30*(1-(1-(.01/.3))^(crit/(level*1.503)))
    const fromCrit = 30 * (1 - Math.pow(0.9667, critRating / (CHARACTER_LEVEL * 1.503)));

    // From mastery: 20*(1-(1-(.01/.2))^(mastery/(level*8.43)))
    const masteryWithBuffs = mastery * getMasteryMultiplier();
    const fromMastery = 20 * (1 - Math.pow(0.95, masteryWithBuffs / (CHARACTER_LEVEL * 8.43)));

    // Add class buff bonus (+5% from Coordination)
    const classBonus = getCriticalChanceBonus();

    critChance += fromCrit + fromMastery + classBonus;
    return critChance;
}

// Calculate critical multiplier percentage
function calculateCritMultiplier(critRating) {
    // Base 50% crit damage
    let critMult = 50;

    // From crit rating: 30*(1-(1-(.01/.3))^(crit/(level*1.503)))
    const fromCrit = 30 * (1 - Math.pow(0.9667, critRating / (CHARACTER_LEVEL * 1.503)));

    // Add companion buff bonus (+1% from Melee DPS)
    const companionBonus = getCriticalDamageBonus();

    critMult += fromCrit + companionBonus;
    return critMult;
}

// Calculate bonus damage (Melee/Ranged)
function calculateBonusDamageMR(mastery, power) {
    // Formula: ((mastery*0.2*(1+x)) + (power*0.23*(1+y))) * (1+z)
    const masteryDmg = mastery * 0.2 * getMasteryMultiplier();
    const powerDmg = power * 0.23;
    const totalDmg = (masteryDmg + powerDmg) * getDamageMultiplier();
    return Math.round(totalDmg);
}

// Calculate bonus damage (Force/Tech)
function calculateBonusDamageFT(mastery, power, ftPower) {
    // Formula: ((mastery*0.2*(1+x)) + ((power+FTpower)*0.23*(1+y))) * (1+z)
    const masteryDmg = mastery * 0.2 * getMasteryMultiplier();
    const powerDmg = (power + ftPower) * 0.23;
    const totalDmg = (masteryDmg + powerDmg) * getDamageMultiplier();
    return Math.round(totalDmg);
}

// Calculate bonus healing
function calculateBonusHealing(mastery, power, ftPower) {
    // Formula: ((mastery*0.14*(1+x)) + ((power+FTpower)*0.17*(1+y))) * (1+z)
    const masteryHeal = mastery * 0.14 * getMasteryMultiplier();
    const powerHeal = (power + ftPower) * 0.17;
    const totalHeal = (masteryHeal + powerHeal) * getDamageMultiplier();
    return Math.round(totalHeal);
}

// Calculate health
function calculateHealth(endurance) {
    // Formula: (BaseHealth + [Endurance×14×(1+x)])×(1+y)
    const endWithBuffs = endurance * getEnduranceMultiplier();
    const hp = (BASE_HP + (endWithBuffs * ENDURANCE_HP_COEFFICIENT)) * getHpMultiplier();
    return Math.round(hp);
}

// Calculate damage reduction from armor
function calculateDamageReduction(armor) {
    // Formula: armor / (armor + (465 * level) - 7900)
    const reduction = armor / (armor + (465 * CHARACTER_LEVEL) - 7900);
    return reduction * 100;
}

// Calculate defense chance
function calculateDefenseChance(defenseRating) {
    // Base 5% melee/ranged defense
    let defense = 5;
    // Formula: 30*(1-(1-(.01/.3))^(defense/(level*2.125)))
    const fromRating = 30 * (1 - Math.pow(0.9667, defenseRating / (CHARACTER_LEVEL * 2.125)));
    defense += fromRating;
    return defense;
}

// Calculate shield chance (requires shield equipped)
function calculateShieldChance(shieldRating, hasShield) {
    if (!hasShield) return 0;
    // Base 5% shield chance with shield equipped
    let shieldChance = 5;
    // Formula: 50*(1-(1-(.01/.5))^(shield/(level*1.279)))
    const fromRating = 50 * (1 - Math.pow(0.98, shieldRating / (CHARACTER_LEVEL * 1.279)));
    shieldChance += fromRating;
    return shieldChance;
}

// Calculate absorption (requires shield equipped)
function calculateAbsorption(absorbRating, hasShield) {
    if (!hasShield) return 0;
    // Base 20% absorption with shield equipped
    let absorb = 20;
    // Formula: 50*(1-(1-(.01/.5))^(absorb/(level*1.066)))
    const fromRating = 50 * (1 - Math.pow(0.98, absorbRating / (CHARACTER_LEVEL * 1.066)));
    absorb += fromRating;
    return absorb;
}

// Get total character stats based on current build configuration
function getCalculatedCharacterStats() {
    const gearRating = document.getElementById('gearTier')?.value || '344';
    const augmentTier = document.getElementById('augmentTier')?.value || 'superior_86';

    // Get item stats for rating
    const itemStats = ITEM_STATS_BY_RATING[gearRating] || ITEM_STATS_BY_RATING['344'];
    const weaponDmg = WEAPON_DAMAGE_BY_RATING[gearRating] || WEAPON_DAMAGE_BY_RATING['344'];
    const ftPower = FT_POWER_BY_RATING[gearRating] || FT_POWER_BY_RATING['344'];

    // Get augment full stats
    const augmentData = AUGMENT_FULL_STATS[augmentTier] || AUGMENT_FULL_STATS['superior_86'];

    // Start with base stats
    let stats = { ...BASE_CHARACTER_STATS };

    // Add datacron buffs
    const datacronBuffs = getDatacronBuffs();
    stats.mastery += datacronBuffs.mastery;
    stats.endurance += datacronBuffs.endurance;
    stats.presence += datacronBuffs.presence;

    // Add legacy bonus
    stats.presence += LEGACY_BONUS.presence;

    // Add gear stats (simplified - assuming full set)
    // 2 weapons + 5 armor pieces (head, chest, gloves, legs, boots) + earpiece + 2 implants

    // Weapons (2x)
    stats.mastery += itemStats.weapon.mastery * 2;
    stats.power += itemStats.weapon.power * 2;
    stats.endurance += itemStats.weapon.endurance * 2;

    // Primary armor (head, chest, legs - 3x)
    stats.mastery += itemStats.armorPrimary.mastery * 3;
    stats.power += itemStats.armorPrimary.power * 3;
    stats.endurance += itemStats.armorPrimary.endurance * 3;

    // Secondary armor (gloves, boots - 2x)
    stats.mastery += itemStats.armorSecondary.mastery * 2;
    stats.power += itemStats.armorSecondary.power * 2;
    stats.endurance += itemStats.armorSecondary.endurance * 2;

    // Earpiece (1x)
    stats.mastery += itemStats.earpiece.mastery;
    stats.power += itemStats.earpiece.power;
    stats.endurance += itemStats.earpiece.endurance;

    // Implants (2x - using earpiece stats as approximation)
    stats.mastery += itemStats.earpiece.mastery * 2;
    stats.power += itemStats.earpiece.power * 2;
    stats.endurance += itemStats.earpiece.endurance * 2;

    // Get stim stats
    const stim = document.getElementById('stim')?.value || '';
    const stimStats = STIM_STATS[stim] || STIM_STATS[''];
    // Stim adds to tertiary (accuracy/critical) but also has hidden primary stats
    // For now, we handle tertiary in the tertiary section

    // Get crystal stats
    const crystals = document.getElementById('crystals')?.value || '';
    const crystalStats = CRYSTAL_STATS[crystals] || CRYSTAL_STATS[''];

    // Get augment counts from display (14 total augments)
    const critAugEl = document.getElementById('critAugments');
    const accAugEl = document.getElementById('accAugments');
    const alaAugEl = document.getElementById('alaAugments');
    const shieldAugEl = document.getElementById('shieldAugments');
    const absorbAugEl = document.getElementById('absorbAugments');

    let critAugCount = critAugEl ? parseInt(critAugEl.textContent) || 0 : 0;
    let accAugCount = accAugEl ? parseInt(accAugEl.textContent) || 0 : 0;
    let alaAugCount = alaAugEl ? parseInt(alaAugEl.textContent) || 0 : 0;
    let shieldAugCount = shieldAugEl ? parseInt(shieldAugEl.textContent) || 0 : 0;
    let absorbAugCount = absorbAugEl ? parseInt(absorbAugEl.textContent) || 0 : 0;

    const totalAugments = critAugCount + accAugCount + alaAugCount + shieldAugCount + absorbAugCount;

    // Add augment stats (Endurance + Power from ALL augments)
    if (totalAugments > 0) {
        stats.endurance += augmentData.endurance * totalAugments;
        stats.power += augmentData.power * totalAugments;
    }

    // Get tertiary stats from the Details panel (criticalValue, alacrityValue, accuracyValue)
    // These contain formatted text like "2056 (7.14%)" so we need to parse just the number
    const critEl = document.getElementById('criticalValue');
    const accEl = document.getElementById('accuracyValue');
    const alaEl = document.getElementById('alacrityValue');

    if (critEl) {
        const critText = critEl.textContent || '0';
        stats.critical = parseInt(critText.split(' ')[0].replace(/,/g, '')) || 0;
    }
    if (accEl) {
        const accText = accEl.textContent || '0';
        stats.accuracy = parseInt(accText.split(' ')[0].replace(/,/g, '')) || 0;
    }
    if (alaEl) {
        const alaText = alaEl.textContent || '0';
        stats.alacrity = parseInt(alaText.split(' ')[0].replace(/,/g, '')) || 0;
    }

    // Determine weapon type based on class
    let weaponType = 'saber'; // default
    if (currentSpec) {
        const classId = currentSpec.split('-')[0];
        if (['mercenary', 'commando', 'powertech', 'vanguard'].includes(classId)) {
            weaponType = 'pistol';
        } else if (['sniper', 'gunslinger'].includes(classId)) {
            weaponType = 'sniper';
        } else if (['operative', 'scoundrel'].includes(classId)) {
            weaponType = 'knife';
        } else if (['assassin', 'shadow'].includes(classId)) {
            weaponType = 'staff';
        }
    }

    const selectedWeaponDmg = weaponDmg[weaponType] || weaponDmg.saber;

    // Calculate derived stats
    const calculatedStats = {
        // Primary stats (with buffs applied for display)
        mastery: Math.round(stats.mastery * getMasteryMultiplier()),
        endurance: Math.round(stats.endurance * getEnduranceMultiplier()),
        power: stats.power,

        // Tertiary ratings
        critical: stats.critical,
        accuracy: stats.accuracy,
        alacrity: stats.alacrity,

        // Calculated percentages
        accuracyPercent: calculateAccuracyPercent(stats.accuracy),
        critChance: calculateCritChance(stats.critical, stats.mastery),
        critMultiplier: calculateCritMultiplier(stats.critical),
        alacrityPercent: getAlacrityPercent(stats.alacrity),

        // Damage/Healing
        bonusDamageMR: calculateBonusDamageMR(stats.mastery, stats.power),
        bonusDamageFT: calculateBonusDamageFT(stats.mastery, stats.power, ftPower * 2), // 2 weapons
        bonusHealing: calculateBonusHealing(stats.mastery, stats.power, ftPower * 2),

        // Survivability
        health: calculateHealth(stats.endurance),

        // Weapon damage (based on class)
        weaponDamageMin: selectedWeaponDmg[0],
        weaponDamageMax: selectedWeaponDmg[1],
        weaponType: weaponType,

        // Store raw values for reference
        rawMastery: stats.mastery,
        rawEndurance: stats.endurance,
        ftPower: ftPower * 2,

        // Augment info
        augmentTier: augmentTier,
        totalAugments: totalAugments,
        augmentEndurance: augmentData.endurance * totalAugments,
        augmentPower: augmentData.power * totalAugments
    };

    return calculatedStats;
}

// Check if build is empty (no gear equipped)
function isBuildEmpty() {
    // Check if any gear slot has been filled (doesn't have slot-empty class)
    const gearSlots = ['head', 'chest', 'gloves', 'legs', 'boots', 'earpiece', 'mainhand', 'offhand'];
    for (const slotId of gearSlots) {
        const slot = document.getElementById(slotId + '-slot');
        if (slot && !slot.classList.contains('slot-empty')) {
            return false;
        }
    }
    return true;
}

// Update the calculated stats display
function updateCalculatedStatsDisplay() {
    // Don't update stats if build is empty
    if (isBuildEmpty()) {
        resetCalculatedStatsDisplay();
        return;
    }

    const stats = getCalculatedCharacterStats();

    // Update main stats
    const masteryEl = document.getElementById('calcMastery');
    const enduranceEl = document.getElementById('calcEndurance');
    const powerEl = document.getElementById('calcPower');
    const healthEl = document.getElementById('calcHealth');

    if (masteryEl) masteryEl.textContent = stats.mastery.toLocaleString();
    if (enduranceEl) enduranceEl.textContent = stats.endurance.toLocaleString();
    if (powerEl) powerEl.textContent = stats.power.toLocaleString();
    if (healthEl) healthEl.textContent = stats.health.toLocaleString();

    // Update weapon damage
    const weaponDmgEl = document.getElementById('calcWeaponDamage');
    if (weaponDmgEl) {
        const bonusDmg = stats.bonusDamageMR;
        weaponDmgEl.textContent = `${stats.weaponDamageMin + bonusDmg} - ${stats.weaponDamageMax + bonusDmg}`;
    }

    // Update bonus damage
    const bonusDmgMREl = document.getElementById('calcBonusDamageMR');
    const bonusDmgFTEl = document.getElementById('calcBonusDamageFT');
    const bonusHealEl = document.getElementById('calcBonusHealing');

    if (bonusDmgMREl) bonusDmgMREl.textContent = stats.bonusDamageMR.toFixed(1);
    if (bonusDmgFTEl) bonusDmgFTEl.textContent = stats.bonusDamageFT.toFixed(1);
    if (bonusHealEl) bonusHealEl.textContent = stats.bonusHealing.toFixed(1);

    // Update percentages
    const accuracyPercEl = document.getElementById('calcAccuracyPercent');
    const critChanceEl = document.getElementById('calcCritChance');
    const critMultEl = document.getElementById('calcCritMultiplier');
    const alacrityPercEl = document.getElementById('calcAlacrityPercent');

    if (accuracyPercEl) accuracyPercEl.textContent = stats.accuracyPercent.toFixed(2) + '%';
    if (critChanceEl) critChanceEl.textContent = stats.critChance.toFixed(2) + '%';
    if (critMultEl) critMultEl.textContent = stats.critMultiplier.toFixed(2) + '%';
    if (alacrityPercEl) alacrityPercEl.textContent = stats.alacrityPercent.toFixed(2) + '%';

    // Update tertiary ratings
    const critRatingEl = document.getElementById('calcCriticalRating');
    const alacrityRatingEl = document.getElementById('calcAlacrityRating');
    const accuracyRatingEl = document.getElementById('calcAccuracyRating');

    if (critRatingEl) critRatingEl.textContent = stats.critical.toLocaleString();
    if (alacrityRatingEl) alacrityRatingEl.textContent = stats.alacrity.toLocaleString();
    if (accuracyRatingEl) accuracyRatingEl.textContent = stats.accuracy.toLocaleString();
}

// Sets e seus stats por peca
const SETS = {
    // DPS Sets
    'Boltblaster': {
        head: 'alacrity',
        chest: 'accuracy',
        gloves: 'critical',
        legs: 'accuracy',
        boots: 'alacrity'
    },
    'Pummeler': {
        head: 'alacrity',
        chest: 'alacrity',
        gloves: 'accuracy',
        legs: 'accuracy',
        boots: 'critical'
    },
    'Force-Lord': {
        head: 'accuracy',
        chest: 'accuracy',
        gloves: 'critical',
        legs: 'alacrity',
        boots: 'alacrity'
    },
    'Targeter': {
        head: 'accuracy',
        chest: 'alacrity',
        gloves: 'alacrity',
        legs: 'critical',
        boots: 'accuracy'
    },
    // Healer Sets
    'Med-Tech': {
        head: 'alacrity',
        chest: 'alacrity',
        gloves: 'critical',
        legs: 'critical',
        boots: 'critical'
    },
    'Mender': {
        head: 'critical',
        chest: 'critical',
        gloves: 'alacrity',
        legs: 'alacrity',
        boots: 'alacrity'
    },
    'Force-Healer': {
        head: 'critical',
        chest: 'critical',
        gloves: 'alacrity',
        legs: 'alacrity',
        boots: 'critical'
    },
    // Tank Sets (armor only - weapons are separate)
    'Bulwark': {
        head: 'shield',
        chest: 'absorb',
        gloves: 'shield',
        legs: 'absorb',
        boots: 'shield'
    },
    'Duelist': {
        head: 'shield',
        chest: 'absorb',
        gloves: 'absorb',
        legs: 'shield',
        boots: 'absorb'
    },
    'Demolisher': {
        head: 'absorb',
        chest: 'shield',
        gloves: 'shield',
        legs: 'absorb',
        boots: 'shield'
    }
};

// Tank mainhand options: Bulwark, Demolisher, Duelist (all Shield)
// Tank offhand options: Bulwark Shield, Demolisher Shield (all Shield)

// Imagens para cada peca/stat
const GEAR_IMAGES = {
    earpiece: {
        critical: 'items/ear_adept.png',
        accuracy: 'items/ear_initiative.png',
        alacrity: 'items/ear_nimble.png',
        shield: 'items/ear_bastion.png',
        absorb: 'items/ear_bulwark.png'
    },
    head: 'items/virulent_head.png',
    chest: 'items/virulent_chest.png',
    gloves: 'items/virulent_hands.png',
    legs: 'items/virulent_legs.png',
    boots: 'items/virulent_boots.png',
    mainhand: 'items/virulent_lightsaber.png',
    offhand: 'items/virulent_focus.png',
    wrists: 'items/virulent_bracer.png',
    waist: 'items/virulent_belt.png',
    relic1: 'items/relic_red.png',
    relic2: 'items/relic_red.png',
    // Tank-specific images
    relic1_tank: 'items/relic_blue.png',
    relic2_tank: 'items/relic_blue.png',
    offhand_tank: 'items/virulent_shield.png'
};

const IMPLANT_IMAGES = {
    critical: 'items/implant_critical.png',
    alacrity: 'items/implant_alacrity.png',
    shield: 'items/implant_shield.png',
    absorb: 'items/implant_absorb.png',
    absorption: 'items/implant_absorb.png'
};

// Estado atual do tooltip
let currentTooltipPiece = null;

function getAugmentStats() {
    const augmentTier = document.getElementById('augmentTier');
    if (augmentTier) {
        const tier = AUGMENT_TIERS[augmentTier.value];
        return tier ? tier.stats : 162;
    }
    return 162;
}

function getGearTier() {
    const gearTier = document.getElementById('gearTier');
    if (gearTier) {
        const tier = GEAR_TIERS[gearTier.value];
        return tier || GEAR_TIERS['344'];
    }
    return GEAR_TIERS['344'];
}

function getGearStats() {
    return getGearTier().gearStats;
}

function getImplantStats() {
    const implantTierSelect = document.getElementById('implantTier');
    if (implantTierSelect) {
        const tier = IMPLANT_TIERS[implantTierSelect.value];
        return tier ? tier.stats : 614;
    }
    return 614;
}

function getWeaponStats() {
    return getGearTier().weaponStats;
}

// Helper: capitalize first letter
function capitalizeFirst(str) {
    return str.charAt(0).toUpperCase() + str.slice(1);
}

// Get weapon type for current spec
function getWeaponTypeForSpec() {
    if (!currentSpec) return 'saber';
    const classId = currentSpec.split('-')[0];

    const weaponTypes = {
        'juggernaut': 'saber', 'guardian': 'saber',
        'marauder': 'saber', 'sentinel': 'saber',
        'assassin': 'staff', 'shadow': 'staff',
        'sorcerer': 'saber', 'sage': 'saber',
        'sniper': 'sniper', 'gunslinger': 'pistol',
        'operative': 'knife', 'scoundrel': 'shotgun',
        'powertech': 'pistol', 'vanguard': 'cannon',
        'mercenary': 'pistol', 'commando': 'cannon'
    };

    return weaponTypes[classId] || 'saber';
}

// Get weapon item name for tooltip
function getWeaponItemName(pieceId, tertiaryStat, rating) {
    const weaponType = getWeaponTypeForSpec();
    const statNames = {
        'critical': 'Adept',
        'accuracy': 'Accurate',
        'alacrity': 'Quick',
        'shield': 'Bulwark',
        'absorb': 'Steadfast'
    };
    const typeNames = {
        'saber': 'Lightsaber',
        'staff': 'Double-Bladed Lightsaber',
        'pistol': 'Blaster Pistol',
        'sniper': 'Sniper Rifle',
        'cannon': 'Assault Cannon',
        'knife': 'Vibroknife',
        'shotgun': 'Scattergun'
    };

    const statName = statNames[tertiaryStat] || 'Adept';
    const typeName = typeNames[weaponType] || 'Lightsaber';
    const suffix = pieceId === 'offhand' ? ' (Off-hand)' : '';

    return `Superior ${statName} ${typeName}${suffix}`;
}

// Get gear item name for tooltip
function getGearItemName(pieceId, tertiaryStat, rating) {
    const statNames = {
        'critical': 'Critical',
        'accuracy': 'Accuracy',
        'alacrity': 'Alacrity',
        'shield': 'Shield',
        'absorb': 'Absorb'
    };
    const pieceNames = {
        'head': 'Helmet',
        'chest': 'Chestguard',
        'gloves': 'Gauntlets',
        'legs': 'Leggings',
        'boots': 'Boots',
        'earpiece': 'Earpiece'
    };

    const statName = statNames[tertiaryStat] || 'Critical';
    const pieceName = pieceNames[pieceId] || 'Armor';

    return `Superior ${statName} ${pieceName}`;
}

// Get weapon damage for tooltip
function getWeaponDamageForTooltip(pieceId, rating) {
    const weaponType = getWeaponTypeForSpec();
    const damageData = WEAPON_DAMAGE_BY_RATING[rating] || WEAPON_DAMAGE_BY_RATING['344'];

    if (!damageData || !damageData[weaponType]) return null;

    const damage = damageData[weaponType];
    // Offhand does 30% damage
    if (pieceId === 'offhand') {
        return {
            min: Math.floor(damage[0] * 0.3),
            max: Math.floor(damage[1] * 0.3)
        };
    }
    return { min: damage[0], max: damage[1] };
}

// Get armor type for current spec (light/medium/heavy)
function getArmorTypeForSpec() {
    if (!currentSpec) return 'medium';
    const classId = currentSpec.split('-')[0];

    const armorTypes = {
        // Light armor
        'sorcerer': 'light', 'sage': 'light',
        'operative': 'light', 'scoundrel': 'light',
        // Medium armor
        'assassin': 'medium', 'shadow': 'medium',
        'sniper': 'medium', 'gunslinger': 'medium',
        'mercenary': 'medium', 'commando': 'medium',
        'powertech': 'medium', 'vanguard': 'medium',
        // Heavy armor
        'juggernaut': 'heavy', 'guardian': 'heavy',
        'marauder': 'heavy', 'sentinel': 'heavy'
    };

    return armorTypes[classId] || 'medium';
}

// Get augment type name from stat
function getAugmentTypeName(stat) {
    const typeMap = {
        'critical': 'critical',
        'accuracy': 'accuracy',
        'alacrity': 'alacrity',
        'shield': 'shield',
        'absorb': 'absorb',
        'defense': 'redoubt'
    };
    return typeMap[stat] || 'versatile';
}

function updateItemRating() {
    const ratingEl = document.querySelector('.item-rating-value');
    if (ratingEl) {
        ratingEl.textContent = getGearTier().itemRating;
    }
}

function getSetForPiece(piece, stat) {
    for (const [setName, setPieces] of Object.entries(SETS)) {
        if (setPieces[piece] === stat) {
            return setName;
        }
    }
    return null;
}

function getAllSetsForPiece(piece, stat) {
    const sets = [];
    for (const [setName, setPieces] of Object.entries(SETS)) {
        if (setPieces[piece] === stat) {
            sets.push(setName);
        }
    }
    return sets;
}

function getSlotColor(stat) {
    switch(stat) {
        case 'critical': return 'slot-red';
        case 'accuracy': return 'slot-yellow';
        case 'alacrity': return 'slot-green';
        case 'shield': return 'slot-lightblue';
        case 'absorb':
        case 'absorption': return 'slot-darkblue';
        default: return 'slot-empty';
    }
}

function getStatColor(stat) {
    switch(stat) {
        case 'critical': return '#f44336';
        case 'accuracy': return '#ffd700';
        case 'alacrity': return '#4caf50';
        case 'shield': return '#00a2ff';
        case 'absorb': return '#0800FF';
        default: return '#96D6F1';
    }
}

// Tooltip functions
function showGearTooltip(event, pieceId) {
    event.stopPropagation();

    // Don't show tooltip for empty slots
    const slotEl = document.getElementById(pieceId + '-slot');
    if (slotEl && slotEl.classList.contains('slot-empty')) {
        return;
    }

    const tooltip = document.getElementById('tooltipEl');
    const select = document.getElementById('tooltipSelect');
    const titleEl = document.getElementById('tooltipTitle');
    const ratingEl = document.getElementById('tooltipRating');
    const statsEl = document.getElementById('tooltipStats');
    const setEl = document.getElementById('tooltipSet');
    const iconEl = document.getElementById('tooltipIcon');
    const slotElLabel = document.getElementById('tooltipSlot');
    const armorEl = document.getElementById('tooltipArmor');
    const modsEl = document.getElementById('tooltipMods');
    const augmentEl = document.getElementById('tooltipAugment');

    currentTooltipPiece = pieceId;

    // Check if it's a weapon piece
    const weaponPiece = WEAPON_PIECES.find(p => p.id === pieceId);
    const gearPiece = GEAR_PIECES.find(p => p.id === pieceId);

    // Get gear tier and item stats
    const gearTierValue = document.getElementById('gearTier')?.value || '344';
    const augmentTierValue = document.getElementById('augmentTier')?.value || 'superior_86';
    const itemStats = ITEM_STATS_BY_RATING[gearTierValue] || ITEM_STATS_BY_RATING['344'];
    const currentStat = document.getElementById(pieceId)?.value || 'critical';
    const augmentData = AUGMENT_FULL_STATS[augmentTierValue];

    // Determine piece type for stats lookup
    let statsData;
    let itemName = '';
    let slotName = '';
    let armorValue = 0;

    const keyStatsTitleEl = document.getElementById('tooltipKeyStatsTitle');

    if (weaponPiece) {
        statsData = itemStats.weapon;
        itemName = getWeaponItemName(pieceId, currentStat, gearTierValue);
        slotName = pieceId === 'mainhand' ? 'Main Hand' : 'Off Hand';
        if (keyStatsTitleEl) keyStatsTitleEl.style.display = 'none';
        armorEl.style.display = 'none';
    } else if (gearPiece) {
        // Primary armor: head, chest, legs | Secondary: gloves, boots, earpiece
        const armorData = ARMOR_BY_RATING[gearTierValue] || ARMOR_BY_RATING['344'];
        const armorType = getArmorTypeForSpec();

        if (['head', 'chest', 'legs'].includes(pieceId)) {
            statsData = itemStats.armorPrimary;
            armorValue = armorData[armorType + 'Pri'];
        } else if (pieceId === 'earpiece') {
            statsData = itemStats.earpiece;
            armorValue = 0;
        } else {
            statsData = itemStats.armorSecondary;
            armorValue = armorData[armorType + 'Sec'];
        }
        itemName = getGearItemName(pieceId, currentStat, gearTierValue);
        slotName = capitalizeFirst(pieceId);

        if (armorValue > 0) {
            armorEl.textContent = `${armorValue} Armor`;
            armorEl.style.display = 'block';
            if (keyStatsTitleEl) keyStatsTitleEl.style.display = 'block';
        } else {
            armorEl.style.display = 'none';
            if (keyStatsTitleEl) keyStatsTitleEl.style.display = 'none';
        }
    }

    // Get icon
    const imgEl = document.getElementById(pieceId + '-img');
    if (imgEl) {
        iconEl.src = imgEl.src;
    }

    // Show item name and rating
    titleEl.textContent = itemName + ' [Augmented]';
    ratingEl.textContent = `Rating ${gearTierValue}`;
    slotElLabel.textContent = slotName;

    // Get augment stats for this slot
    const augConfig = augmentConfig[pieceId];
    const augStat = augConfig?.stat || 'critical';
    const augStats = augmentData?.types?.[getAugmentTypeName(augStat)];

    // Build stats HTML
    let statsHTML = '';

    if (statsData) {
        // Calculate total stats including augment
        const totalMastery = statsData.mastery + (augStats?.mastery || 0);
        const totalEndurance = statsData.endurance + (augmentData?.endurance || 0);
        const totalPower = statsData.power + (augmentData?.power || 0);
        const totalTertiary = statsData.tertiary + (augmentData?.tertiary || 0);

        statsHTML += `<div class="tooltip-stat-line">+${totalMastery} Mastery</div>`;
        statsHTML += `<div class="tooltip-stat-line">+${totalEndurance} Endurance</div>`;
        statsHTML += `<div class="tooltip-stat-line">+${totalPower} Power</div>`;

        // Add defense for tanks
        if (isTankSpec() && !weaponPiece && pieceId !== 'earpiece') {
            const defenseValue = Math.floor(statsData.tertiary * 0.3);
            statsHTML += `<div class="tooltip-stat-line">+${defenseValue} Defense Rating</div>`;
        }

        // Add tertiary stat
        statsHTML += `<div class="tooltip-stat-line">+${totalTertiary} ${capitalizeFirst(currentStat)} Rating</div>`;

        // Add weapon damage for weapons
        if (weaponPiece) {
            const weaponDamage = getWeaponDamageForTooltip(pieceId, gearTierValue);
            if (weaponDamage) {
                statsHTML += `<div class="tooltip-stat-line" style="color:#ff9d00; margin-top:6px;">${weaponDamage.min} - ${weaponDamage.max} Weapon Damage</div>`;
            }
        }
    }

    statsEl.innerHTML = statsHTML;

    // Update augment info
    augmentEl.textContent = `Augment (${augmentData?.rating || 318})`;
    modsEl.style.display = weaponPiece ? 'none' : 'block';

    // Tank weapons are always Shield - no selection allowed
    if (weaponPiece && isTankSpec()) {
        setEl.textContent = pieceId === 'mainhand' ? 'Sets: Bulwark, Demolisher, Duelist' : 'Sets: Bulwark Shield, Demolisher Shield';
        select.style.display = 'none';
    } else {
        // Show select for non-tank weapons and all gear pieces
        select.style.display = 'block';
        select.value = currentStat;

        // Get set info for armor pieces
        if (gearPiece && pieceId !== 'earpiece') {
            const sets = getAllSetsForPiece(pieceId, currentStat);
            setEl.textContent = sets.length > 0 ? 'Sets: ' + sets.join(', ') : '';
        } else {
            setEl.textContent = '';
        }
    }

    // Position tooltip near cursor
    tooltip.style.display = 'block';
    positionTooltipAtCursor(tooltip, event);
}

function positionTooltipAtCursor(tooltip, event) {
    const tooltipRect = tooltip.getBoundingClientRect();
    const padding = 15;

    let x = event.clientX + padding;
    let y = event.clientY + padding;

    // Keep tooltip within viewport
    if (x + tooltipRect.width > window.innerWidth) {
        x = event.clientX - tooltipRect.width - padding;
    }

    if (y + tooltipRect.height > window.innerHeight) {
        y = event.clientY - tooltipRect.height - padding;
    }

    if (x < 0) x = padding;
    if (y < 0) y = padding;

    tooltip.style.left = x + 'px';
    tooltip.style.top = y + 'px';
}

function hideTooltip(event) {
    const tooltip = document.getElementById('tooltipEl');

    // Check if mouse is moving to the tooltip itself
    if (event && event.relatedTarget) {
        if (tooltip.contains(event.relatedTarget) || event.relatedTarget === tooltip) {
            return; // Don't hide if moving to tooltip
        }
    }

    tooltip.style.display = 'none';
    currentTooltipPiece = null;
}

// Tooltip for fixed slots (wrists, waist, relics)
function showFixedSlotTooltip(event, pieceId) {
    event.stopPropagation();

    // Don't show tooltip for empty slots
    const slotElement = document.getElementById(pieceId + '-slot');
    if (slotElement && slotElement.classList.contains('slot-empty')) {
        return;
    }

    const tooltip = document.getElementById('tooltipEl');
    const select = document.getElementById('tooltipSelect');
    const titleEl = document.getElementById('tooltipTitle');
    const ratingEl = document.getElementById('tooltipRating');
    const statsEl = document.getElementById('tooltipStats');
    const setEl = document.getElementById('tooltipSet');
    const iconEl = document.getElementById('tooltipIcon');
    const slotElLabel = document.getElementById('tooltipSlot');
    const armorEl = document.getElementById('tooltipArmor');
    const modsEl = document.getElementById('tooltipMods');
    const augmentEl = document.getElementById('tooltipAugment');
    const keyStatsTitleEl = document.getElementById('tooltipKeyStatsTitle');

    currentTooltipPiece = pieceId;

    // Get gear tier and augment data
    const gearTierValue = document.getElementById('gearTier')?.value || '344';
    const augmentTierValue = document.getElementById('augmentTier')?.value || 'superior_86';
    const itemStats = ITEM_STATS_BY_RATING[gearTierValue] || ITEM_STATS_BY_RATING['344'];
    const augmentData = AUGMENT_FULL_STATS[augmentTierValue];
    const armorData = ARMOR_BY_RATING[gearTierValue] || ARMOR_BY_RATING['344'];
    const armorType = getArmorTypeForSpec();

    // Get icon
    const imgEl = document.getElementById(pieceId + '-img');
    if (imgEl) {
        iconEl.src = imgEl.src;
    }

    let itemName = '';
    let slotName = '';
    let armorValue = 0;
    let statsHTML = '';

    // Get augment stats for this slot
    const augConfig = augmentConfig[pieceId];
    const augStat = augConfig?.stat || 'critical';
    const augStats = augmentData?.types?.[getAugmentTypeName(augStat)];

    if (pieceId === 'wrists' || pieceId === 'waist') {
        // Wrists and waist are secondary armor pieces
        const statsData = itemStats.armorSecondary;
        armorValue = armorData[armorType + 'Sec'];
        slotName = pieceId === 'wrists' ? 'Wrists' : 'Waist';
        itemName = pieceId === 'wrists' ? 'Rakata Bracers' : 'Rakata Belt';

        if (armorValue > 0) {
            armorEl.textContent = `${armorValue} Armor`;
            armorEl.style.display = 'block';
            if (keyStatsTitleEl) keyStatsTitleEl.style.display = 'block';
        } else {
            armorEl.style.display = 'none';
            if (keyStatsTitleEl) keyStatsTitleEl.style.display = 'none';
        }

        // Calculate total stats including augment
        const totalMastery = statsData.mastery + (augStats?.mastery || 0);
        const totalEndurance = statsData.endurance + (augmentData?.endurance || 0);
        const totalPower = statsData.power + (augmentData?.power || 0);

        statsHTML += `<div class="tooltip-stat-line">+${totalMastery} Mastery</div>`;
        statsHTML += `<div class="tooltip-stat-line">+${totalEndurance} Endurance</div>`;
        statsHTML += `<div class="tooltip-stat-line">+${totalPower} Power</div>`;

        // Add defense for tanks
        if (isTankSpec()) {
            const defenseValue = Math.floor(statsData.tertiary * 0.3);
            statsHTML += `<div class="tooltip-stat-line">+${defenseValue} Defense Rating</div>`;
        }

        // Wrists and waist don't have tertiary stat (no slot selection)
        setEl.textContent = '';
        modsEl.style.display = 'block';
        augmentEl.textContent = `Augment (${augmentData?.rating || 318})`;
    } else if (pieceId === 'relic1' || pieceId === 'relic2') {
        // Relics
        slotName = 'Relic';
        armorEl.style.display = 'none';
        if (keyStatsTitleEl) keyStatsTitleEl.style.display = 'none';
        modsEl.style.display = 'none';

        const relicStats = TANK_RELIC_STATS[gearTierValue] || TANK_RELIC_STATS['344'];

        if (isTankSpec()) {
            // Tank relics have shield or absorb
            if (pieceId === 'relic1') {
                itemName = 'Rakata Relic of the Shield Matrix';
                statsHTML += `<div class="tooltip-stat-line" style="color:#00a2ff;">+${relicStats} Shield Rating</div>`;
            } else {
                itemName = 'Rakata Relic of Avoidance';
                statsHTML += `<div class="tooltip-stat-line" style="color:#0800FF;">+${relicStats} Absorb Rating</div>`;
            }
        } else {
            // DPS/Healer relics - use crit/alacrity/accuracy
            itemName = 'Rakata Relic of Focused Power';
            const tertiaryValue = itemStats.armorSecondary.tertiary;
            statsHTML += `<div class="tooltip-stat-line">+${tertiaryValue} Critical Rating</div>`;
        }

        setEl.textContent = '';
    }

    titleEl.textContent = itemName + (augConfig ? ' [Augmented]' : '');
    ratingEl.textContent = `Rating ${gearTierValue}`;
    slotElLabel.textContent = slotName;
    statsEl.innerHTML = statsHTML;

    // Hide the select for fixed slots
    select.style.display = 'none';

    // Position tooltip near cursor
    tooltip.style.display = 'block';
    positionTooltipAtCursor(tooltip, event);
}

function onTooltipChange() {
    if (!currentTooltipPiece) return;

    const select = document.getElementById('tooltipSelect');
    const newStat = select.value;

    // Update the hidden select
    document.getElementById(currentTooltipPiece).value = newStat;

    // Check if it's a weapon or gear piece
    const isWeapon = WEAPON_PIECES.find(p => p.id === currentTooltipPiece);

    // Update the gear/weapon icon
    if (isWeapon) {
        updateWeaponIcon(currentTooltipPiece, newStat);
    } else {
        updateGearIcon(currentTooltipPiece, newStat);
    }

    // Update tooltip display
    const statValue = isWeapon ? getWeaponStats() : getGearStats();
    const statsEl = document.getElementById('tooltipStats');
    const setEl = document.getElementById('tooltipSet');

    statsEl.innerHTML = `<span style="color:${getStatColor(newStat)}">+${statValue} ${newStat.charAt(0).toUpperCase() + newStat.slice(1)}</span>`;

    if (!isWeapon && currentTooltipPiece !== 'earpiece') {
        const sets = getAllSetsForPiece(currentTooltipPiece, newStat);
        if (sets.length > 0) {
            setEl.textContent = 'Sets: ' + sets.join(', ');
        } else {
            setEl.textContent = '';
        }
    } else {
        setEl.textContent = '';
    }

    // Recalculate
    calculate();
}

function updateGearIcon(pieceId, stat) {
    const slot = document.getElementById(pieceId + '-slot');
    const img = document.getElementById(pieceId + '-img');

    if (!slot || !img) return;

    // Update border color on slot
    slot.className = 'gear-slot ' + getSlotColor(stat);

    // Update image for earpiece
    if (pieceId === 'earpiece' && GEAR_IMAGES.earpiece[stat]) {
        img.src = GEAR_IMAGES.earpiece[stat];
    } else if (pieceId !== 'earpiece') {
        // For armor pieces, use the standard image but update border
        img.src = GEAR_IMAGES[pieceId];
    }
}

function updateWeaponIcon(pieceId, stat) {
    const slot = document.getElementById(pieceId + '-slot');
    const img = document.getElementById(pieceId + '-img');

    if (!slot) return;

    // Update border color on slot based on stat
    slot.className = 'gear-slot ' + getSlotColor(stat);

    // Update image
    if (img && GEAR_IMAGES[pieceId]) {
        img.src = GEAR_IMAGES[pieceId];
    }
}

function updateGearDistribution() {
    let counts = { critical: 0, accuracy: 0, alacrity: 0 };

    // Count weapons (mainhand + offhand)
    WEAPON_PIECES.forEach(weapon => {
        const el = document.getElementById(weapon.id);
        if (el) {
            const stat = el.value;
            counts[stat]++;
        }
    });

    // Count gear pieces (earpiece + 5 armor pieces)
    GEAR_PIECES.forEach(piece => {
        const stat = document.getElementById(piece.id).value;
        counts[stat]++;
    });

    // Update display
    const critEl = document.getElementById('critGearCount');
    const accEl = document.getElementById('accGearCount');
    const alaEl = document.getElementById('alaGearCount');

    if (critEl) critEl.textContent = counts.critical;
    if (accEl) accEl.textContent = counts.accuracy;
    if (alaEl) alaEl.textContent = counts.alacrity;
}

// List of all 14 augment slots (gear pieces that can have augments)
const AUGMENT_SLOTS = [
    'mainhand', 'offhand',           // Weapons
    'head', 'wrists', 'chest', 'gloves', 'legs', 'waist', 'boots',  // Armor
    'earpiece', 'implant1', 'implant2', 'relic1', 'relic2'          // Accessories
];

// Store individual augment configurations for each slot
// Each slot has: { tier: 'superior_86', stat: 'critical' }
let augmentConfig = {};

// Initialize augment config for all slots
function initAugmentConfig() {
    const defaultTier = document.getElementById('augmentTier')?.value || 'superior_86';
    AUGMENT_SLOTS.forEach(slot => {
        if (!augmentConfig[slot]) {
            augmentConfig[slot] = { tier: defaultTier, stat: 'critical' };
        }
    });
}

// Current augment slot being edited
let currentAugmentSlot = null;

function showAugmentTooltip(event, slotId) {
    event.stopPropagation();

    const tooltip = document.getElementById('augmentTooltip');
    currentAugmentSlot = slotId;

    // Initialize if not exists
    if (!augmentConfig[slotId]) {
        const defaultTier = document.getElementById('augmentTier')?.value || 'superior_86';
        augmentConfig[slotId] = { tier: defaultTier, stat: 'critical' };
    }

    const config = augmentConfig[slotId];

    // Highlight current tier selection
    document.querySelectorAll('.augment-option').forEach(opt => {
        opt.classList.remove('selected');
        if (opt.dataset.tier === config.tier) {
            opt.classList.add('selected');
        }
    });

    // Highlight current stat selection
    document.querySelectorAll('.augment-stat-btn').forEach(btn => {
        btn.classList.remove('selected');
        if (btn.classList.contains(config.stat)) {
            btn.classList.add('selected');
        }
    });

    // Update augment stats preview
    updateAugmentStatsPreview(config.tier, config.stat);

    // Position tooltip near cursor
    tooltip.style.display = 'block';
    positionTooltipAtCursor(tooltip, event);

    // Hide gear tooltip if open
    document.getElementById('tooltipEl').style.display = 'none';
}

function updateAugmentStatsPreview(tier, stat) {
    const previewEl = document.getElementById('augmentPreviewStats');
    if (!previewEl) return;

    const augmentData = AUGMENT_FULL_STATS[tier];
    if (!augmentData) {
        previewEl.innerHTML = '';
        return;
    }

    const statType = getAugmentTypeName(stat);
    const typeStats = augmentData.types?.[statType];

    let statsHTML = '';

    if (typeStats) {
        // Show all stats for this augment type
        if (typeStats.mastery) {
            statsHTML += `<div class="augment-preview-stat-line">+${typeStats.mastery} Mastery</div>`;
        }
        statsHTML += `<div class="augment-preview-stat-line">+${augmentData.endurance} Endurance</div>`;
        statsHTML += `<div class="augment-preview-stat-line">+${augmentData.power} Power</div>`;

        // Add the tertiary stat
        if (typeStats.critical) {
            statsHTML += `<div class="augment-preview-stat-line" style="color:#f44336;">+${typeStats.critical} Critical</div>`;
        } else if (typeStats.accuracy) {
            statsHTML += `<div class="augment-preview-stat-line" style="color:#ffd700;">+${typeStats.accuracy} Accuracy</div>`;
        } else if (typeStats.alacrity) {
            statsHTML += `<div class="augment-preview-stat-line" style="color:#4caf50;">+${typeStats.alacrity} Alacrity</div>`;
        } else if (typeStats.shield) {
            statsHTML += `<div class="augment-preview-stat-line" style="color:#00a2ff;">+${typeStats.shield} Shield</div>`;
        } else if (typeStats.absorb) {
            statsHTML += `<div class="augment-preview-stat-line" style="color:#0800FF;">+${typeStats.absorb} Absorb</div>`;
        } else if (typeStats.defense) {
            statsHTML += `<div class="augment-preview-stat-line" style="color:#9c27b0;">+${typeStats.defense} Defense</div>`;
        }
    }

    previewEl.innerHTML = statsHTML;
}

function hideAugmentTooltip() {
    document.getElementById('augmentTooltip').style.display = 'none';
    currentAugmentSlot = null;
}

function selectAugmentTier(tier) {
    if (!currentAugmentSlot) return;

    augmentConfig[currentAugmentSlot].tier = tier;

    // Update UI
    document.querySelectorAll('.augment-option').forEach(opt => {
        opt.classList.remove('selected');
        if (opt.dataset.tier === tier) {
            opt.classList.add('selected');
        }
    });

    // Update stats preview
    const config = augmentConfig[currentAugmentSlot];
    updateAugmentStatsPreview(tier, config.stat);

    // Recalculate with custom augments
    calculateWithCustomAugments();
}

function selectAugmentStat(stat) {
    if (!currentAugmentSlot) return;

    augmentConfig[currentAugmentSlot].stat = stat;

    // Update indicator color
    const indicator = document.getElementById('aug-' + currentAugmentSlot);
    if (indicator) {
        indicator.classList.remove('critical', 'accuracy', 'alacrity', 'empty');
        indicator.classList.add(stat);
    }

    // Update UI
    document.querySelectorAll('.augment-stat-btn').forEach(btn => {
        btn.classList.remove('selected');
        if (btn.classList.contains(stat)) {
            btn.classList.add('selected');
        }
    });

    // Update stats preview
    const config = augmentConfig[currentAugmentSlot];
    updateAugmentStatsPreview(config.tier, stat);

    // Recalculate with custom augments
    calculateWithCustomAugments();
}

function calculateWithCustomAugments() {
    if (isTankSpec()) {
        calculateTankWithCustomAugments();
        return;
    }

    // Calculate stats from custom augment configuration
    let augmentStats = { critical: 0, accuracy: 0, alacrity: 0 };
    let augmentCounts = { critical: 0, accuracy: 0, alacrity: 0 };

    AUGMENT_SLOTS.forEach(slot => {
        const config = augmentConfig[slot];
        if (config) {
            const tierStats = AUGMENT_TIERS[config.tier]?.stats || 162;
            augmentStats[config.stat] += tierStats;
            augmentCounts[config.stat]++;
        }
    });

    // Update augment count display
    document.getElementById('critAugments').textContent = augmentCounts.critical;
    document.getElementById('accAugments').textContent = augmentCounts.accuracy;
    document.getElementById('alaAugments').textContent = augmentCounts.alacrity;

    // Recalculate total stats
    calculateWithAugmentOverride(augmentStats);
}

function calculateTankWithCustomAugments() {
    // Calculate stats from custom augment configuration for tanks
    let augmentStats = { shield: 0, absorb: 0 };
    let augmentCounts = { shield: 0, absorb: 0 };

    AUGMENT_SLOTS.forEach(slot => {
        const config = augmentConfig[slot];
        if (config && (config.stat === 'shield' || config.stat === 'absorb')) {
            const tierStats = TANK_AUGMENT_TIERS[config.tier]?.stats || 162;
            augmentStats[config.stat] += tierStats;
            augmentCounts[config.stat]++;
        }
    });

    // Update augment count display for tanks
    const shieldAugEl = document.getElementById('shieldAugments');
    const absorbAugEl = document.getElementById('absorbAugments');
    if (shieldAugEl) shieldAugEl.textContent = augmentCounts.shield;
    if (absorbAugEl) absorbAugEl.textContent = augmentCounts.absorb;

    // Recalculate total stats
    calculateTankStats(augmentStats);
}

function calculateTankStats(augmentStatsOverride = { shield: 0, absorb: 0 }) {
    // Get current gear tier
    const gearTierValue = document.getElementById('gearTier')?.value || '344';
    const tankGearStats = TANK_GEAR_STATS[gearTierValue] || TANK_GEAR_STATS['344'];
    const implantStats = getImplantStats();

    // Update item rating display
    updateItemRating();

    let stats = {
        shield: 0,
        absorb: 0
    };

    let breakdown = [];

    // Implants (skip if empty, check for shield/absorb)
    const implant1 = document.getElementById('implant1').value;
    const implant2 = document.getElementById('implant2').value;

    if (implant1 && (implant1 === 'shield' || implant1 === 'absorb')) {
        stats[implant1] += implantStats;
        breakdown.push({
            name: 'Implant 1 (' + implant1 + ')',
            shield: implant1 === 'shield' ? implantStats : 0,
            absorb: implant1 === 'absorb' ? implantStats : 0
        });
    }

    if (implant2 && (implant2 === 'shield' || implant2 === 'absorb')) {
        stats[implant2] += implantStats;
        breakdown.push({
            name: 'Implant 2 (' + implant2 + ')',
            shield: implant2 === 'shield' ? implantStats : 0,
            absorb: implant2 === 'absorb' ? implantStats : 0
        });
    }

    // Weapons - Tank weapons are always Shield
    const weaponStatValue = TANK_TERTIARY_STATS[gearTierValue] || TANK_TERTIARY_STATS['344'];

    // Main Hand - Shield (Bulwark, Demolisher, or Duelist)
    stats.shield += weaponStatValue;
    breakdown.push({
        name: 'Main Hand (Shield)',
        shield: weaponStatValue,
        absorb: 0
    });

    // Off Hand - Shield (Bulwark Shield or Demolisher Shield)
    stats.shield += weaponStatValue;
    breakdown.push({
        name: 'Off Hand (Shield)',
        shield: weaponStatValue,
        absorb: 0
    });

    // Earpiece
    const earpieceStat = document.getElementById('earpiece')?.value;
    if (earpieceStat && (earpieceStat === 'shield' || earpieceStat === 'absorb')) {
        const earpieceStats = tankGearStats.head; // Use head stats for earpiece
        stats[earpieceStat] += earpieceStats;
        breakdown.push({
            name: 'Earpiece',
            shield: earpieceStat === 'shield' ? earpieceStats : 0,
            absorb: earpieceStat === 'absorb' ? earpieceStats : 0
        });
    }

    // Armor pieces with tank-specific stats
    const armorPieces = ['head', 'chest', 'gloves', 'legs', 'boots'];
    armorPieces.forEach(piece => {
        const stat = document.getElementById(piece)?.value;
        if (stat && (stat === 'shield' || stat === 'absorb')) {
            const pieceStats = tankGearStats[piece];
            stats[stat] += pieceStats;

            let pieceName = piece.charAt(0).toUpperCase() + piece.slice(1);
            const setName = getSetForPiece(piece, stat);
            if (setName) {
                pieceName += ` (${setName})`;
            }

            breakdown.push({
                name: pieceName,
                shield: stat === 'shield' ? pieceStats : 0,
                absorb: stat === 'absorb' ? pieceStats : 0
            });
        }
    });

    // Tank Relics (one Shield, one Absorb)
    const relicStats = TANK_RELIC_STATS[gearTierValue] || TANK_RELIC_STATS['344'];

    // Relic 1 - Shield Matrix (Shield Rating)
    stats.shield += relicStats;
    breakdown.push({
        name: 'Relic (Shield Matrix)',
        shield: relicStats,
        absorb: 0
    });

    // Relic 2 - Avoidance (Absorption Rating)
    stats.absorb += relicStats;
    breakdown.push({
        name: 'Relic (Avoidance)',
        shield: 0,
        absorb: relicStats
    });

    // Add augment stats
    stats.shield += augmentStatsOverride.shield || 0;
    stats.absorb += augmentStatsOverride.absorb || 0;

    // Count augments by type for breakdown
    let augCounts = { shield: 0, absorb: 0 };
    AUGMENT_SLOTS.forEach(slot => {
        const config = augmentConfig[slot];
        if (config && (config.stat === 'shield' || config.stat === 'absorb')) {
            augCounts[config.stat]++;
        }
    });

    if (augCounts.shield > 0) {
        breakdown.push({
            name: `Shield Augments (${augCounts.shield}x)`,
            shield: augmentStatsOverride.shield || 0,
            absorb: 0
        });
    }

    if (augCounts.absorb > 0) {
        breakdown.push({
            name: `Absorb Augments (${augCounts.absorb}x)`,
            shield: 0,
            absorb: augmentStatsOverride.absorb || 0
        });
    }

    // Update display
    const shieldValueEl = document.getElementById('shieldValue');
    const absorbValueEl = document.getElementById('absorbValue');
    if (shieldValueEl) shieldValueEl.textContent = stats.shield;
    if (absorbValueEl) absorbValueEl.textContent = stats.absorb;

    // Update gear distribution count for tanks
    updateTankGearDistribution();

    // Update breakdown table for tanks
    const tbody = document.getElementById('breakdownTable');
    if (tbody) {
        tbody.innerHTML = breakdown.map(row => `
            <tr>
                <td>${row.name}</td>
                <td style="color: #00a2ff">${row.shield || '-'}</td>
                <td style="color: #0800FF">${row.absorb || '-'}</td>
            </tr>
        `).join('');

        // Add totals row
        tbody.innerHTML += `
            <tr class="total-row">
                <td>TOTAL</td>
                <td style="color: #00a2ff">${stats.shield}</td>
                <td style="color: #0800FF">${stats.absorb}</td>
            </tr>
        `;
    }

    // Update table header for tanks
    updateBreakdownTableHeader(true);
}

function updateTankGearDistribution() {
    let counts = { shield: 0, absorb: 0 };

    // Count earpiece
    const earpieceStat = document.getElementById('earpiece')?.value;
    if (earpieceStat === 'shield' || earpieceStat === 'absorb') {
        counts[earpieceStat]++;
    }

    // Count armor pieces
    const armorPieces = ['head', 'chest', 'gloves', 'legs', 'boots'];
    armorPieces.forEach(piece => {
        const stat = document.getElementById(piece)?.value;
        if (stat === 'shield' || stat === 'absorb') {
            counts[stat]++;
        }
    });

    // Update display
    const shieldCountEl = document.getElementById('shieldGearCount');
    const absorbCountEl = document.getElementById('absorbGearCount');
    if (shieldCountEl) shieldCountEl.textContent = counts.shield;
    if (absorbCountEl) absorbCountEl.textContent = counts.absorb;
}

function updateBreakdownTableHeader(isTank) {
    const headerRow = document.querySelector('#statsBreakdownTable thead tr');
    if (!headerRow) return;

    if (isTank) {
        headerRow.innerHTML = `
            <th>Source</th>
            <th style="color: #00a2ff">Shield</th>
            <th style="color: #0800FF">Absorb</th>
        `;
    } else {
        headerRow.innerHTML = `
            <th>Source</th>
            <th style="color: #f44336">Crit</th>
            <th style="color: #ffd700">Acc</th>
            <th style="color: #4caf50">Alac</th>
        `;
    }
}

function calculateWithAugmentOverride(augmentStatsOverride) {
    // Get current gear tier stats
    const gearStats = getGearStats();
    const implantStats = getImplantStats();

    // Update item rating display
    updateItemRating();

    let stats = {
        critical: 0,
        accuracy: 0,
        alacrity: 0
    };

    let breakdown = [];

    // Implants (skip if empty)
    const implant1 = document.getElementById('implant1').value;
    const implant2 = document.getElementById('implant2').value;

    if (implant1 && stats[implant1] !== undefined) {
        stats[implant1] += implantStats;
        breakdown.push({
            name: 'Implant 1 (' + implant1 + ')',
            critical: implant1 === 'critical' ? implantStats : 0,
            accuracy: 0,
            alacrity: implant1 === 'alacrity' ? implantStats : 0
        });
    }

    if (implant2 && stats[implant2] !== undefined) {
        stats[implant2] += implantStats;
        breakdown.push({
            name: 'Implant 2 (' + implant2 + ')',
            critical: implant2 === 'critical' ? implantStats : 0,
            accuracy: 0,
            alacrity: implant2 === 'alacrity' ? implantStats : 0
        });
    }

    // Weapons (customizable, skip if empty) - use gearStats same as armor pieces
    WEAPON_PIECES.forEach(weapon => {
        const stat = document.getElementById(weapon.id)?.value;
        if (stat && stats[stat] !== undefined) {
            stats[stat] += gearStats;

            let weaponName = weapon.name;
            const setName = getSetForPiece(weapon.id, stat);
            if (setName) {
                weaponName += ` (${setName})`;
            }

            breakdown.push({
                name: weaponName,
                critical: stat === 'critical' ? gearStats : 0,
                accuracy: stat === 'accuracy' ? gearStats : 0,
                alacrity: stat === 'alacrity' ? gearStats : 0
            });
        }
    });

    // Gear pieces (skip if empty)
    GEAR_PIECES.forEach(piece => {
        const stat = document.getElementById(piece.id).value;
        if (stat && stats[stat] !== undefined) {
            stats[stat] += gearStats;

            let pieceName = piece.name;
            if (piece.id !== 'earpiece') {
                const setName = getSetForPiece(piece.id, stat);
                if (setName) {
                    pieceName += ` (${setName})`;
                }
            }

            breakdown.push({
                name: pieceName,
                critical: stat === 'critical' ? gearStats : 0,
                accuracy: stat === 'accuracy' ? gearStats : 0,
                alacrity: stat === 'alacrity' ? gearStats : 0
            });
        }
    });

    // Stim (handle empty)
    const stim = document.getElementById('stim').value;
    const stimStats = STIM_STATS[stim] || STIM_STATS[''];
    if (stimStats.accuracy > 0 || stimStats.critical > 0) {
        stats.accuracy += stimStats.accuracy;
        stats.critical += stimStats.critical;

        breakdown.push({
            name: 'Stim',
            critical: stimStats.critical,
            accuracy: stimStats.accuracy,
            alacrity: 0
        });
    }

    // Crystals (handle empty)
    const crystals = document.getElementById('crystals').value;
    const crystalStats = CRYSTAL_STATS[crystals] || CRYSTAL_STATS[''];
    if (crystalStats.critical > 0) {
        stats.critical += crystalStats.critical;

        breakdown.push({
            name: 'Crystals (2x)',
            critical: crystalStats.critical,
            accuracy: 0,
            alacrity: 0
        });
    }

    // Add custom augment stats
    stats.critical += augmentStatsOverride.critical;
    stats.accuracy += augmentStatsOverride.accuracy;
    stats.alacrity += augmentStatsOverride.alacrity;

    // Count augments by type for breakdown
    let augCounts = { critical: 0, accuracy: 0, alacrity: 0 };
    AUGMENT_SLOTS.forEach(slot => {
        const config = augmentConfig[slot];
        if (config) {
            augCounts[config.stat]++;
        }
    });

    if (augCounts.accuracy > 0) {
        breakdown.push({
            name: `Accuracy Augments (${augCounts.accuracy}x)`,
            critical: 0,
            accuracy: augmentStatsOverride.accuracy,
            alacrity: 0
        });
    }

    if (augCounts.alacrity > 0) {
        breakdown.push({
            name: `Alacrity Augments (${augCounts.alacrity}x)`,
            critical: 0,
            accuracy: 0,
            alacrity: augmentStatsOverride.alacrity
        });
    }

    if (augCounts.critical > 0) {
        breakdown.push({
            name: `Critical Augments (${augCounts.critical}x)`,
            critical: augmentStatsOverride.critical,
            accuracy: 0,
            alacrity: 0
        });
    }

    // Update display with percentages
    document.getElementById('criticalValue').textContent = stats.critical;
    document.getElementById('accuracyValue').textContent = `${stats.accuracy} (${getAccuracyPercent(stats.accuracy).toFixed(2)}%)`;
    document.getElementById('alacrityValue').textContent = `${stats.alacrity} (${getAlacrityPercent(stats.alacrity).toFixed(2)}%)`;

    // Update gear distribution count
    updateGearDistribution();

    // Update breakdown table
    const tbody = document.getElementById('breakdownTable');
    tbody.innerHTML = breakdown.map(row => `
        <tr>
            <td>${row.name}</td>
            <td style="color: #f44336">${row.critical || '-'}</td>
            <td style="color: #ffd700">${row.accuracy || '-'}</td>
            <td style="color: #4caf50">${row.alacrity || '-'}</td>
        </tr>
    `).join('');

    // Add totals row
    tbody.innerHTML += `
        <tr class="total-row">
            <td>TOTAL</td>
            <td style="color: #f44336">${stats.critical}</td>
            <td style="color: #ffd700">${stats.accuracy}</td>
            <td style="color: #4caf50">${stats.alacrity}</td>
        </tr>
    `;
}

function updateAugmentIndicators(critAugments, accAugments, alaAugments) {
    // Build array of augment types to distribute
    let augments = [];
    for (let i = 0; i < critAugments; i++) augments.push('critical');
    for (let i = 0; i < accAugments; i++) augments.push('accuracy');
    for (let i = 0; i < alaAugments; i++) augments.push('alacrity');

    // Get default tier
    const defaultTier = document.getElementById('augmentTier')?.value || 'superior_86';

    // Assign augments to slots and update config
    AUGMENT_SLOTS.forEach((slotId, index) => {
        const indicator = document.getElementById('aug-' + slotId);
        if (indicator) {
            // Remove all stat classes including empty
            indicator.classList.remove('critical', 'accuracy', 'alacrity', 'empty');

            // Add the appropriate class based on augment assignment
            if (index < augments.length) {
                indicator.classList.add(augments[index]);
                // Update config
                augmentConfig[slotId] = { tier: defaultTier, stat: augments[index] };
            }
        }
    });
}

function updateImplantIcons() {
    const implant1 = document.getElementById('implant1').value;
    const implant2 = document.getElementById('implant2').value;

    const slot1 = document.getElementById('implant1-slot');
    const slot2 = document.getElementById('implant2-slot');
    const img1 = document.getElementById('implant1-img');
    const img2 = document.getElementById('implant2-img');

    if (img1 && slot1) {
        img1.src = IMPLANT_IMAGES[implant1] || 'items/empty_implant.png';
        slot1.className = 'gear-slot ' + getSlotColor(implant1);
    }
    if (img2 && slot2) {
        img2.src = IMPLANT_IMAGES[implant2] || 'items/empty_implant.png';
        slot2.className = 'gear-slot ' + getSlotColor(implant2);
    }
}

function updateWeaponIcons() {
    // Tanks don't have tertiary stats on weapons - show purple/defense style
    if (isTankSpec()) {
        updateTankWeaponIcons();
        return;
    }

    WEAPON_PIECES.forEach(weapon => {
        const stat = document.getElementById(weapon.id)?.value;
        if (stat) {
            updateWeaponIcon(weapon.id, stat);
        }
    });
}

function updateTankWeaponIcons() {
    // Tank weapons are always Shield - set both mainhand and offhand to shield
    WEAPON_PIECES.forEach(weapon => {
        const slot = document.getElementById(weapon.id + '-slot');
        const img = document.getElementById(weapon.id + '-img');

        // Set hidden value to shield for calculations
        const hiddenSelect = document.getElementById(weapon.id);
        if (hiddenSelect) {
            hiddenSelect.value = 'shield';
        }

        if (slot) {
            slot.className = 'gear-slot ' + getSlotColor('shield');
        }
        if (img) {
            // Use tank-specific weapon images
            if (weapon.id === 'mainhand') {
                img.src = GEAR_IMAGES.mainhand;
            } else if (weapon.id === 'offhand') {
                // Tanks use shield generator as offhand
                img.src = GEAR_IMAGES.offhand_tank;
            }
        }
    });
}

// Show implant tooltip with name from spec config
function showImplantTooltip(event, implantId) {
    event.stopPropagation();

    const tooltip = document.getElementById('implantTooltip');
    const titleEl = document.getElementById('implantTooltipTitle');
    const statEl = document.getElementById('implantTooltipStat');
    const optionsContainer = document.getElementById('implantOptionsContainer');
    const optionsList = document.getElementById('implantOptionsList');

    // Get the currently selected stat for this implant
    const selectedStat = document.getElementById(implantId)?.value || '';

    // Get current spec's implant names
    if (currentSpec && SPEC_CONFIGS[currentSpec]) {
        const specConfig = SPEC_CONFIGS[currentSpec];

        let implantName = 'Unknown Implant';
        let statName = selectedStat ? selectedStat.charAt(0).toUpperCase() + selectedStat.slice(1) : 'Unknown';

        // Check for separate implant mappings (implant1ByStat / implant2ByStat)
        const implantMapping = implantId === 'implant1' ? specConfig.implant1ByStat : specConfig.implant2ByStat;

        if (implantMapping && selectedStat && implantMapping[selectedStat]) {
            implantName = implantMapping[selectedStat];
        } else if (specConfig.implantByStat && selectedStat && specConfig.implantByStat[selectedStat]) {
            // Fallback to shared implantByStat mapping
            implantName = specConfig.implantByStat[selectedStat];
        } else {
            // Fallback to old method using implantNames array
            const implantNames = specConfig.implantNames ? specConfig.implantNames.split(' + ') : [];
            const implantIndex = implantId === 'implant1' ? 0 : 1;
            implantName = implantNames[implantIndex] || 'Unknown Implant';
        }

        titleEl.textContent = implantName;
        statEl.textContent = `Tertiary: ${statName}`;

        // Show implant options if spec has them (for tanks with multiple recommended options)
        if (specConfig.implantOptions && specConfig.implantOptions.length > 0) {
            const currentImplant1 = document.getElementById('implant1')?.value || '';
            const currentImplant2 = document.getElementById('implant2')?.value || '';

            let optionsHtml = '';
            specConfig.implantOptions.forEach(option => {
                const isSelected = option.implants[0] === currentImplant1 && option.implants[1] === currentImplant2;
                const selectedClass = isSelected ? 'selected' : '';
                const stat1Color = getStatColor(option.implants[0]);
                const stat2Color = getStatColor(option.implants[1]);

                optionsHtml += `
                    <div class="implant-option-item ${selectedClass}" onclick="selectImplantOption('${option.id}')">
                        <div class="implant-option-name">${option.name}</div>
                        <div class="implant-option-stats">
                            <span style="color:${stat1Color}">${option.implantNames[0]}</span> +
                            <span style="color:${stat2Color}">${option.implantNames[1]}</span>
                        </div>
                        <div class="implant-option-desc">${option.description}</div>
                    </div>
                `;
            });
            optionsList.innerHTML = optionsHtml;
            optionsContainer.style.display = 'block';
        } else {
            optionsContainer.style.display = 'none';
        }
    } else {
        titleEl.textContent = 'No spec selected';
        statEl.textContent = 'Select a specialization first';
        optionsContainer.style.display = 'none';
    }

    // Position tooltip
    const rect = event.currentTarget.getBoundingClientRect();
    tooltip.style.left = (rect.left - 50) + 'px';
    tooltip.style.top = (rect.bottom + 5) + 'px';
    tooltip.style.display = 'block';
}

// Select an implant option from the tooltip
function selectImplantOption(optionId) {
    if (!currentSpec || !SPEC_CONFIGS[currentSpec]) return;

    const specConfig = SPEC_CONFIGS[currentSpec];
    if (!specConfig.implantOptions) return;

    const option = specConfig.implantOptions.find(o => o.id === optionId);
    if (!option) return;

    // Set implant values
    const implant1El = document.getElementById('implant1');
    const implant2El = document.getElementById('implant2');

    if (implant1El) implant1El.value = option.implants[0];
    if (implant2El) implant2El.value = option.implants[1];

    // Update implant icons
    updateImplantIcons();

    // Hide tooltip
    hideImplantTooltip();

    // Recalculate if tank spec
    if (isTankSpec()) {
        calculateTankWithCustomAugments();
    } else {
        calculateWithCustomAugments();
    }
}

function hideImplantTooltip() {
    document.getElementById('implantTooltip').style.display = 'none';
}

function calculateOptimalBuild() {
    const implant1 = document.getElementById('implant1').value;
    const implant2 = document.getElementById('implant2').value;
    const stim = document.getElementById('stim').value;
    const crystals = document.getElementById('crystals').value;
    const augmentStats = getAugmentStats();
    const gearStats = getGearStats();
    const implantStats = getImplantStats();

    // For healers, exclude accuracy from gear options since they don't need it
    const isHealer = isHealerSpec();
    const statOptions = isHealer ? ['critical', 'alacrity'] : ['critical', 'accuracy', 'alacrity'];
    // Weapon options: critical or alacrity (no accuracy on weapons)
    const weaponStatOptions = ['critical', 'alacrity'];

    // Store all valid builds
    let allBuilds = [];

    // Test all combinations of weapons AND gear
    function generateAllCombinations(weaponConfig, gearPieces, gearIndex, currentGear) {
        if (gearIndex === gearPieces.length) {
            // Calculate base stats with this weapon configuration
            let baseStats = {
                critical: 0,
                accuracy: 0,
                alacrity: 0
            };

            // Implants (skip if empty)
            if (implant1 && baseStats[implant1] !== undefined) {
                baseStats[implant1] += implantStats;
            }
            if (implant2 && baseStats[implant2] !== undefined) {
                baseStats[implant2] += implantStats;
            }

            // Weapons from current configuration
            baseStats[weaponConfig.mainhand] += gearStats;
            baseStats[weaponConfig.offhand] += gearStats;

            // Stim (handle empty)
            const stimStats = STIM_STATS[stim] || STIM_STATS[''];
            baseStats.accuracy += stimStats.accuracy;
            baseStats.critical += stimStats.critical;

            // Crystals (handle empty)
            const crystalStats = CRYSTAL_STATS[crystals] || CRYSTAL_STATS[''];
            baseStats.critical += crystalStats.critical;

            // Add gear stats
            let testStats = { ...baseStats };
            for (const pieceId in currentGear) {
                testStats[currentGear[pieceId]] += gearStats;
            }

            let accAugments = isHealer ? 0 : Math.max(0, Math.ceil((THRESHOLDS.accuracy - testStats.accuracy) / augmentStats));
            let alaAugments = Math.max(0, Math.ceil((THRESHOLDS.alacrity - testStats.alacrity) / augmentStats));

            if (accAugments + alaAugments <= MAX_AUGMENTS) {
                let critAugments = MAX_AUGMENTS - accAugments - alaAugments;
                let totalCritical = testStats.critical + (critAugments * augmentStats);

                // Calculate final stats with augments
                let finalAccuracy = testStats.accuracy + (accAugments * augmentStats);
                let finalAlacrity = testStats.alacrity + (alaAugments * augmentStats);

                // Calculate waste (excess over threshold)
                let accWaste = Math.max(0, finalAccuracy - THRESHOLDS.accuracy);
                let alaWaste = Math.max(0, finalAlacrity - THRESHOLDS.alacrity);
                let totalWaste = accWaste + alaWaste;

                // Count gear by stat (armor pieces only)
                let gearCount = { critical: 0, accuracy: 0, alacrity: 0 };
                for (const pieceId in currentGear) {
                    gearCount[currentGear[pieceId]]++;
                }

                // Score: prioritize critical, penalize waste
                let score = totalCritical - (totalWaste * 0.5);

                allBuilds.push({
                    config: { ...currentGear },
                    weaponConfig: { ...weaponConfig },
                    stats: {
                        critical: totalCritical,
                        accuracy: finalAccuracy,
                        alacrity: finalAlacrity
                    },
                    augments: {
                        critical: critAugments,
                        accuracy: accAugments,
                        alacrity: alaAugments
                    },
                    gearCount: gearCount,
                    waste: totalWaste,
                    score: score
                });
            }
            return;
        }

        const piece = gearPieces[gearIndex];
        for (const stat of statOptions) {
            currentGear[piece.id] = stat;
            generateAllCombinations(weaponConfig, gearPieces, gearIndex + 1, currentGear);
        }
    }

    // Test all weapon combinations
    for (const mainhandStat of weaponStatOptions) {
        for (const offhandStat of weaponStatOptions) {
            const weaponConfig = { mainhand: mainhandStat, offhand: offhandStat };
            generateAllCombinations(weaponConfig, GEAR_PIECES, 0, {});
        }
    }

    return allBuilds;
}

// Get top builds with different characteristics
function getTopBuilds(allBuilds, count = 3) {
    if (!allBuilds || allBuilds.length === 0) return [];

    // Sort by score (highest first)
    const sortedByScore = [...allBuilds].sort((a, b) => b.score - a.score);

    // Get unique builds based on gear distribution
    const uniqueBuilds = [];
    const seenDistributions = new Set();

    for (const build of sortedByScore) {
        const distribution = `${build.gearCount.critical}-${build.gearCount.accuracy}-${build.gearCount.alacrity}`;

        if (!seenDistributions.has(distribution)) {
            seenDistributions.add(distribution);
            uniqueBuilds.push(build);

            if (uniqueBuilds.length >= count) break;
        }
    }

    // Tag the builds
    if (uniqueBuilds.length > 0) {
        uniqueBuilds[0].tag = 'Best Critical';
        uniqueBuilds[0].tagClass = 'best';
    }
    if (uniqueBuilds.length > 1) {
        // Find the one with least waste
        const minWasteIdx = uniqueBuilds.slice(1).reduce((minIdx, build, idx) =>
            build.waste < uniqueBuilds[minIdx + 1].waste ? idx : minIdx, 0) + 1;
        uniqueBuilds[minWasteIdx].tag = 'Min Waste';
        uniqueBuilds[minWasteIdx].tagClass = 'balanced';
    }

    return uniqueBuilds;
}

// Show build suggestions panel
function showBuildSuggestions() {
    // For healers, automatically switch to mastery/power stim
    if (isHealerSpec()) {
        const stimEl = document.getElementById('stim');
        if (stimEl && stimEl.value === 'accuracy_critical') {
            stimEl.value = 'mastery_power';
        }
    }

    // Update thresholds
    updateThresholdDisplay();
    updateImplantIcons();
    updateWeaponIcons();

    // Check if this is a tank spec
    if (isTankSpec()) {
        showTankBuildSuggestions();
        return;
    }

    const allBuilds = calculateOptimalBuild();
    const topBuilds = getTopBuilds(allBuilds, 3);

    if (topBuilds.length === 0) {
        console.error('Could not find any valid builds');
        return;
    }

    // Render suggestions
    const panel = document.getElementById('suggestionsPanel');
    const list = document.getElementById('suggestionsList');

    let html = '';
    topBuilds.forEach((build, index) => {
        const isSelected = index === 0 ? 'selected' : '';
        const tagHtml = build.tag ? `<span class="suggestion-tag ${build.tagClass}">${build.tag}</span>` : '';

        html += `
            <div class="suggestion-item ${isSelected}" onclick="applyBuildSuggestion(${index})" data-index="${index}">
                <div class="suggestion-stats">
                    <div class="suggestion-stat crit">
                        <div class="suggestion-stat-value">${build.stats.critical}</div>
                        <div class="suggestion-stat-label">Crit</div>
                    </div>
                    <div class="suggestion-stat acc">
                        <div class="suggestion-stat-value">${build.stats.accuracy}</div>
                        <div class="suggestion-stat-label">Acc</div>
                    </div>
                    <div class="suggestion-stat alac">
                        <div class="suggestion-stat-value">${build.stats.alacrity}</div>
                        <div class="suggestion-stat-label">Alac</div>
                    </div>
                </div>
                <div class="suggestion-gear">
                    ${build.gearCount.critical}C/${build.gearCount.accuracy}A/${build.gearCount.alacrity}L |
                    ${build.augments.critical}/${build.augments.accuracy}/${build.augments.alacrity} augs
                    ${build.weaponConfig ? `<br><small>MH:${build.weaponConfig.mainhand[0].toUpperCase()} OH:${build.weaponConfig.offhand[0].toUpperCase()}</small>` : ''}
                </div>
                ${tagHtml}
            </div>
        `;
    });

    list.innerHTML = html;
    panel.style.display = 'block';

    // Store builds for later use
    window.currentBuildSuggestions = topBuilds;
    window.isTankBuildSuggestion = false;

    // Apply the first (best) build automatically
    applyBuildSuggestion(0);
}

// Calculate and show tank build suggestions
function showTankBuildSuggestions() {
    const shieldTarget = getShieldTarget();
    const targetShield = Math.floor((shieldTarget[0] + shieldTarget[1]) / 2);

    const gearTierValue = document.getElementById('gearTier')?.value || '344';
    const tankGearStats = TANK_GEAR_STATS[gearTierValue] || TANK_GEAR_STATS['344'];
    const implantStats = getImplantStats();
    const augmentStats = getAugmentStats();
    const relicStats = TANK_RELIC_STATS[gearTierValue] || TANK_RELIC_STATS['344'];

    // Get currently selected implants (from user selection or spec defaults)
    const implant1 = document.getElementById('implant1')?.value || 'shield';
    const implant2 = document.getElementById('implant2')?.value || 'shield';
    const currentImplants = [implant1, implant2];

    // Calculate base shield from implants (only shield implants contribute)
    let baseShieldFromImplants = 0;
    if (currentImplants[0] === 'shield') baseShieldFromImplants += implantStats;
    if (currentImplants[1] === 'shield') baseShieldFromImplants += implantStats;

    // Calculate absorb from implants (only absorb implants contribute)
    let baseAbsorbFromImplants = 0;
    if (currentImplants[0] === 'absorb') baseAbsorbFromImplants += implantStats;
    if (currentImplants[1] === 'absorb') baseAbsorbFromImplants += implantStats;

    // Weapons - Tank weapons always have shield tertiary stat
    const weaponTertiary = TANK_TERTIARY_STATS[gearTierValue] || TANK_TERTIARY_STATS['344'];
    const weaponShield = weaponTertiary * 2; // Main hand + Off hand

    // Earpiece always shield for tanks
    const earpieceShield = tankGearStats.head;

    // Relic Shield Matrix adds shield
    const relicShield = relicStats;

    // Base shield before armor and augments (includes weapons)
    const baseShield = baseShieldFromImplants + weaponShield + earpieceShield + relicShield;

    // Tank sets available: Bulwark, Duelist, Demolisher
    const tankSets = ['Bulwark', 'Duelist', 'Demolisher'];
    const tankBuilds = [];

    tankSets.forEach(setName => {
        const setConfig = SETS[setName];
        if (!setConfig) return;

        // Calculate shield from armor set
        let armorShield = 0;
        let armorAbsorb = 0;
        const armorPieces = ['head', 'chest', 'gloves', 'legs', 'boots'];
        let shieldPieces = 0;
        let absorbPieces = 0;

        armorPieces.forEach(piece => {
            const stat = setConfig[piece];
            if (stat === 'shield') {
                armorShield += tankGearStats[piece];
                shieldPieces++;
            } else {
                armorAbsorb += tankGearStats[piece];
                absorbPieces++;
            }
        });

        const shieldFromGear = baseShield + armorShield;

        // Calculate augments needed to reach target shield
        const shieldNeeded = targetShield - shieldFromGear;
        const shieldAugmentsNeeded = Math.min(MAX_AUGMENTS, Math.max(0, Math.ceil(shieldNeeded / augmentStats)));
        const absorbAugments = MAX_AUGMENTS - shieldAugmentsNeeded;

        // Calculate final stats
        const finalShield = shieldFromGear + (shieldAugmentsNeeded * augmentStats);
        const finalAbsorb = baseAbsorbFromImplants + armorAbsorb + relicStats + (absorbAugments * augmentStats);

        // Determine tag
        let tag = '';
        let tagClass = '';
        const shieldDiff = Math.abs(finalShield - targetShield);
        if (shieldDiff <= 100) {
            tag = 'Optimal';
            tagClass = 'tag-optimal';
        } else if (finalShield >= shieldTarget[0] && finalShield <= shieldTarget[1]) {
            tag = 'In Range';
            tagClass = 'tag-good';
        }

        tankBuilds.push({
            setName,
            setConfig,
            stats: {
                shield: finalShield,
                absorb: finalAbsorb
            },
            gearCount: {
                shield: shieldPieces,
                absorb: absorbPieces
            },
            augments: {
                shield: shieldAugmentsNeeded,
                absorb: absorbAugments
            },
            implants: currentImplants,
            shieldDiff,
            tag,
            tagClass
        });
    });

    // Sort by closest to target shield
    tankBuilds.sort((a, b) => a.shieldDiff - b.shieldDiff);

    // Render tank suggestions
    const panel = document.getElementById('suggestionsPanel');
    const list = document.getElementById('suggestionsList');

    let html = '';
    tankBuilds.forEach((build, index) => {
        const isSelected = index === 0 ? 'selected' : '';
        const tagHtml = build.tag ? `<span class="suggestion-tag ${build.tagClass}">${build.tag}</span>` : '';

        html += `
            <div class="suggestion-item ${isSelected}" onclick="applyTankBuildSuggestion(${index})" data-index="${index}">
                <div class="suggestion-stats">
                    <div class="suggestion-stat" style="color:#00a2ff">
                        <div class="suggestion-stat-value">${build.stats.shield}</div>
                        <div class="suggestion-stat-label">Shield</div>
                    </div>
                    <div class="suggestion-stat" style="color:#0800FF">
                        <div class="suggestion-stat-value">${build.stats.absorb}</div>
                        <div class="suggestion-stat-label">Absorb</div>
                    </div>
                </div>
                <div class="suggestion-gear">
                    ${build.setName} | ${build.augments.shield}S/${build.augments.absorb}A augs
                </div>
                ${tagHtml}
            </div>
        `;
    });

    list.innerHTML = html;
    panel.style.display = 'block';

    // Store builds for later use
    window.currentTankBuildSuggestions = tankBuilds;
    window.isTankBuildSuggestion = true;

    // Apply the first (best) build automatically
    applyTankBuildSuggestion(0);
}

// Apply a specific tank build suggestion
function applyTankBuildSuggestion(index) {
    const builds = window.currentTankBuildSuggestions;
    if (!builds || !builds[index]) return;

    const build = builds[index];

    // Update selection visual
    document.querySelectorAll('.suggestion-item').forEach((item, i) => {
        item.classList.toggle('selected', i === index);
    });

    // Apply implants
    const implant1El = document.getElementById('implant1');
    const implant2El = document.getElementById('implant2');
    if (implant1El) implant1El.value = build.implants[0];
    if (implant2El) implant2El.value = build.implants[1];

    // Apply earpiece
    const earpieceEl = document.getElementById('earpiece');
    if (earpieceEl) earpieceEl.value = 'shield';

    // Apply armor set config
    const armorPieces = ['head', 'chest', 'gloves', 'legs', 'boots'];
    armorPieces.forEach(piece => {
        const stat = build.setConfig[piece];
        const select = document.getElementById(piece);
        if (select) {
            select.value = stat;
            updateGearIcon(piece, stat);
        }
    });

    // Apply augments
    const augmentTier = document.getElementById('augmentTier')?.value || 'superior_86';
    let shieldCount = 0;
    AUGMENT_SLOTS.forEach((slot, idx) => {
        const stat = shieldCount < build.augments.shield ? 'shield' : 'absorb';
        if (stat === 'shield') shieldCount++;
        augmentConfig[slot] = { stat: stat, tier: augmentTier };

        const indicator = document.querySelector(`#aug-${slot}`);
        if (indicator) {
            indicator.className = 'augment-indicator ' + stat;
        }
    });

    // Update icons
    restoreFixedSlotImages();
    updateTankRelicImages();
    updateTankWeaponIcons();
    updateImplantIcons();
    updateGearIcon('earpiece', 'shield');

    // Calculate and display
    calculateTankWithCustomAugments();
}

// Apply a specific build suggestion
function applyBuildSuggestion(index) {
    const builds = window.currentBuildSuggestions;
    if (!builds || !builds[index]) return;

    const build = builds[index];

    // Update selection visual
    document.querySelectorAll('.suggestion-item').forEach((item, i) => {
        item.classList.toggle('selected', i === index);
    });

    // Apply weapon config if available
    if (build.weaponConfig) {
        const mainhandSelect = document.getElementById('mainhand');
        const offhandSelect = document.getElementById('offhand');
        if (mainhandSelect) {
            mainhandSelect.value = build.weaponConfig.mainhand;
            updateWeaponIcon('mainhand', build.weaponConfig.mainhand);
        }
        if (offhandSelect) {
            offhandSelect.value = build.weaponConfig.offhand;
            updateWeaponIcon('offhand', build.weaponConfig.offhand);
        }
    }

    // Apply gear config
    GEAR_PIECES.forEach(piece => {
        const stat = build.config[piece.id];
        const select = document.getElementById(piece.id);
        select.value = stat;
        updateGearIcon(piece.id, stat);
    });

    calculate();
}

function applyOptimalBuild() {
    const gearTier = document.getElementById('gearTier').value;

    // Update optimize button state
    updateOptimizeButtonState();

    // If gear rating is selected, render gear images
    if (gearTier) {
        // Update weapon, implant, and gear images
        updateWeaponIcons();
        updateImplantIcons();
        restoreFixedSlotImages();
    }

    // For healers, automatically switch to mastery/power stim (no accuracy needed)
    if (isHealerSpec()) {
        const stimEl = document.getElementById('stim');
        if (stimEl && stimEl.value === 'accuracy_critical') {
            stimEl.value = 'mastery_power';
        }
    }

    // Update thresholds based on current spec and settings
    updateThresholdDisplay();

    // Check if we have a spec selected to optimize
    if (!currentSpec) {
        // No spec selected, just update display with current gear
        if (gearTier) {
            calculate();
        }
        return;
    }

    // Handle tank specs separately
    if (isTankSpec()) {
        applyOptimalTankBuild();
        return;
    }

    const allBuilds = calculateOptimalBuild();
    const topBuilds = getTopBuilds(allBuilds, 1);

    if (!topBuilds || topBuilds.length === 0) {
        console.error('Could not find optimal build');
        calculate();
        return;
    }

    const optimalConfig = topBuilds[0].config;

    // Apply optimal config
    GEAR_PIECES.forEach(piece => {
        const stat = optimalConfig[piece.id];
        const select = document.getElementById(piece.id);

        select.value = stat;
        updateGearIcon(piece.id, stat);
    });

    calculate();
}

function applyOptimalTankBuild() {
    // Get shield target for this tank spec
    const shieldTarget = getShieldTarget();
    const targetShield = Math.floor((shieldTarget[0] + shieldTarget[1]) / 2); // Use middle of range

    // Get current gear tier
    const gearTierValue = document.getElementById('gearTier')?.value || '344';
    const tankGearStats = TANK_GEAR_STATS[gearTierValue] || TANK_GEAR_STATS['344'];
    const implantStats = getImplantStats();
    const augmentStats = getAugmentStats();

    // Get spec's recommended implants
    const specConfig = SPEC_CONFIGS[currentSpec];
    const defaultImplants = specConfig?.implants || ['shield', 'shield'];

    // Get current implant elements
    const implant1El = document.getElementById('implant1');
    const implant2El = document.getElementById('implant2');

    // Use current selection if valid tank stats, otherwise use defaults
    // For specs with implantOptions, respect user's choice (don't override)
    let currentImplants;
    if (specConfig?.implantOptions) {
        // Spec has multiple options - use current selection
        currentImplants = [
            implant1El?.value || defaultImplants[0],
            implant2El?.value || defaultImplants[1]
        ];
    } else {
        // Set implants based on spec recommendation
        if (implant1El) implant1El.value = defaultImplants[0];
        if (implant2El) implant2El.value = defaultImplants[1];
        currentImplants = defaultImplants;
    }

    // Calculate shield from implants (only shield implants contribute)
    let currentShield = 0;
    if (currentImplants[0] === 'shield') currentShield += implantStats;
    if (currentImplants[1] === 'shield') currentShield += implantStats;

    // Add shield from weapons (Main Hand + Off Hand)
    const weaponTertiary = TANK_TERTIARY_STATS[gearTierValue] || TANK_TERTIARY_STATS['344'];
    currentShield += weaponTertiary * 2; // Both weapons have shield tertiary

    // Calculate shield from earpiece (use shield earpiece by default)
    const earpieceEl = document.getElementById('earpiece');
    if (earpieceEl) {
        earpieceEl.value = 'shield';
        currentShield += tankGearStats.head; // Earpiece uses same stats as head
    }

    // Add shield from Relic (Shield Matrix)
    const relicStats = TANK_RELIC_STATS[gearTierValue] || TANK_RELIC_STATS['344'];
    currentShield += relicStats;

    // Tank sets available: Bulwark, Duelist, Demolisher
    const tankSets = ['Bulwark', 'Duelist', 'Demolisher'];
    let bestConfig = null;
    let bestShieldDiff = Infinity;

    // Try each tank set combination to find the one closest to target shield
    tankSets.forEach(setName => {
        const setConfig = SETS[setName];
        if (!setConfig) return;

        let testShield = currentShield;
        const armorPieces = ['head', 'chest', 'gloves', 'legs', 'boots'];

        armorPieces.forEach(piece => {
            const stat = setConfig[piece];
            if (stat === 'shield') {
                testShield += tankGearStats[piece];
            }
        });

        const diff = Math.abs(testShield - targetShield);
        if (diff < bestShieldDiff) {
            bestShieldDiff = diff;
            bestConfig = { setName, config: setConfig, baseShield: testShield };
        }
    });

    // Apply best set config
    if (bestConfig) {
        const armorPieces = ['head', 'chest', 'gloves', 'legs', 'boots'];
        armorPieces.forEach(piece => {
            const stat = bestConfig.config[piece];
            const select = document.getElementById(piece);
            if (select) {
                select.value = stat;
                updateGearIcon(piece, stat);
            }
        });

        // Calculate how many shield augments needed to reach target
        const shieldNeeded = targetShield - bestConfig.baseShield;
        const shieldAugmentsNeeded = Math.min(MAX_AUGMENTS, Math.max(0, Math.ceil(shieldNeeded / augmentStats)));

        // Set augment configuration
        const augmentTier = document.getElementById('augmentTier')?.value || 'superior_86';
        AUGMENT_SLOTS.forEach((slot, index) => {
            const stat = index < shieldAugmentsNeeded ? 'shield' : 'absorb';
            augmentConfig[slot] = { stat: stat, tier: augmentTier };

            // Update visual indicator
            const indicator = document.querySelector(`#aug-${slot}`);
            if (indicator) {
                indicator.className = 'augment-indicator ' + stat;
            }
        });
    }

    // Restore fixed slot images (wrists, waist)
    restoreFixedSlotImages();

    // Update relic images for tanks
    updateTankRelicImages();

    // Update weapon icons for tanks (no tertiary stats)
    updateTankWeaponIcons();

    // Update implant icons for tanks
    updateImplantIcons();

    // Update earpiece icon
    updateGearIcon('earpiece', 'shield');

    // Calculate and display tank stats
    calculateTankWithCustomAugments();
}

function updateTankRelicImages() {
    ['relic1', 'relic2'].forEach(id => {
        const img = document.getElementById(id + '-img');
        if (img) {
            img.src = 'items/relic_blue.png';
        }
    });
}

// Restore fixed slot images (wrists, waist, relics) to their normal state
function restoreFixedSlotImages() {
    const isTank = isTankSpec();

    ['wrists', 'waist'].forEach(id => {
        const slot = document.getElementById(id + '-slot');
        if (slot) {
            slot.className = 'gear-slot slot-purple fixed';
        }
        const img = document.getElementById(id + '-img');
        if (img && GEAR_IMAGES[id]) {
            img.src = GEAR_IMAGES[id];
        }
    });

    // Handle relics separately - blue for tanks, red for DPS/healers
    ['relic1', 'relic2'].forEach(id => {
        const slot = document.getElementById(id + '-slot');
        if (slot) {
            slot.className = 'gear-slot slot-purple fixed';
        }
        const img = document.getElementById(id + '-img');
        if (img) {
            img.src = isTank ? 'items/relic_blue.png' : GEAR_IMAGES[id];
        }
    });
}

function calculate() {
    // Handle tank specs separately
    if (isTankSpec()) {
        // Restore fixed slot images but with tank relics
        restoreFixedSlotImages();
        updateTankRelicImages();
        updateTankWeaponIcons();
        updateImplantIcons();
        calculateTankWithCustomAugments();
        return;
    }

    // Restore fixed slot images when calculating a build
    restoreFixedSlotImages();

    // Update weapon icons
    updateWeaponIcons();

    // Get current gear tier stats
    const gearStats = getGearStats();
    const implantStats = getImplantStats();

    // Update item rating display
    updateItemRating();

    let stats = {
        critical: 0,
        accuracy: 0,
        alacrity: 0
    };

    let breakdown = [];

    // Implants (skip if empty)
    const implant1 = document.getElementById('implant1').value;
    const implant2 = document.getElementById('implant2').value;

    if (implant1 && stats[implant1] !== undefined) {
        stats[implant1] += implantStats;
        breakdown.push({
            name: 'Implant 1 (' + implant1 + ')',
            critical: implant1 === 'critical' ? implantStats : 0,
            accuracy: 0,
            alacrity: implant1 === 'alacrity' ? implantStats : 0
        });
    }

    if (implant2 && stats[implant2] !== undefined) {
        stats[implant2] += implantStats;
        breakdown.push({
            name: 'Implant 2 (' + implant2 + ')',
            critical: implant2 === 'critical' ? implantStats : 0,
            accuracy: 0,
            alacrity: implant2 === 'alacrity' ? implantStats : 0
        });
    }

    // Weapons (customizable, skip if empty) - use gearStats same as armor pieces
    WEAPON_PIECES.forEach(weapon => {
        const stat = document.getElementById(weapon.id)?.value;
        if (stat && stats[stat] !== undefined) {
            stats[stat] += gearStats;

            let weaponName = weapon.name;
            const setName = getSetForPiece(weapon.id, stat);
            if (setName) {
                weaponName += ` (${setName})`;
            }

            breakdown.push({
                name: weaponName,
                critical: stat === 'critical' ? gearStats : 0,
                accuracy: stat === 'accuracy' ? gearStats : 0,
                alacrity: stat === 'alacrity' ? gearStats : 0
            });
        }
    });

    // Gear pieces (skip if empty)
    GEAR_PIECES.forEach(piece => {
        const stat = document.getElementById(piece.id).value;
        if (stat && stats[stat] !== undefined) {
            stats[stat] += gearStats;

            let pieceName = piece.name;
            if (piece.id !== 'earpiece') {
                const setName = getSetForPiece(piece.id, stat);
                if (setName) {
                    pieceName += ` (${setName})`;
                }
            }

            breakdown.push({
                name: pieceName,
                critical: stat === 'critical' ? gearStats : 0,
                accuracy: stat === 'accuracy' ? gearStats : 0,
                alacrity: stat === 'alacrity' ? gearStats : 0
            });
        }
    });

    // Stim (handle empty)
    const stim = document.getElementById('stim').value;
    const stimStats = STIM_STATS[stim] || STIM_STATS[''];
    if (stimStats.accuracy > 0 || stimStats.critical > 0) {
        stats.accuracy += stimStats.accuracy;
        stats.critical += stimStats.critical;

        breakdown.push({
            name: 'Stim',
            critical: stimStats.critical,
            accuracy: stimStats.accuracy,
            alacrity: 0
        });
    }

    // Crystals (handle empty)
    const crystals = document.getElementById('crystals').value;
    const crystalStats = CRYSTAL_STATS[crystals] || CRYSTAL_STATS[''];
    if (crystalStats.critical > 0) {
        stats.critical += crystalStats.critical;

        breakdown.push({
            name: 'Crystals (2x)',
            critical: crystalStats.critical,
            accuracy: 0,
            alacrity: 0
        });
    }

    // Get augment stats based on selected tier
    const augmentStats = getAugmentStats();

    // Calculate augments needed
    let accAugmentsNeeded = Math.max(0, Math.ceil((THRESHOLDS.accuracy - stats.accuracy) / augmentStats));
    let alaAugmentsNeeded = Math.max(0, Math.ceil((THRESHOLDS.alacrity - stats.alacrity) / augmentStats));

    let totalNeeded = accAugmentsNeeded + alaAugmentsNeeded;

    if (totalNeeded > MAX_AUGMENTS) {
        accAugmentsNeeded = Math.min(accAugmentsNeeded, MAX_AUGMENTS);
        alaAugmentsNeeded = Math.min(alaAugmentsNeeded, MAX_AUGMENTS - accAugmentsNeeded);
    }

    let critAugments = MAX_AUGMENTS - accAugmentsNeeded - alaAugmentsNeeded;

    // Add augment stats
    stats.accuracy += accAugmentsNeeded * augmentStats;
    stats.alacrity += alaAugmentsNeeded * augmentStats;
    stats.critical += critAugments * augmentStats;

    if (accAugmentsNeeded > 0) {
        breakdown.push({
            name: `Accuracy Augments (${accAugmentsNeeded}x)`,
            critical: 0,
            accuracy: accAugmentsNeeded * augmentStats,
            alacrity: 0
        });
    }

    if (alaAugmentsNeeded > 0) {
        breakdown.push({
            name: `Alacrity Augments (${alaAugmentsNeeded}x)`,
            critical: 0,
            accuracy: 0,
            alacrity: alaAugmentsNeeded * augmentStats
        });
    }

    if (critAugments > 0) {
        breakdown.push({
            name: `Critical Augments (${critAugments}x)`,
            critical: critAugments * augmentStats,
            accuracy: 0,
            alacrity: 0
        });
    }

    // Update display with percentages
    document.getElementById('criticalValue').textContent = stats.critical;
    document.getElementById('accuracyValue').textContent = `${stats.accuracy} (${getAccuracyPercent(stats.accuracy).toFixed(2)}%)`;
    document.getElementById('alacrityValue').textContent = `${stats.alacrity} (${getAlacrityPercent(stats.alacrity).toFixed(2)}%)`;

    // Update augment recommendations
    document.getElementById('critAugments').textContent = critAugments;
    document.getElementById('accAugments').textContent = accAugmentsNeeded;
    document.getElementById('alaAugments').textContent = alaAugmentsNeeded;

    // Update gear distribution count
    updateGearDistribution();

    // Update augment indicators on gear slots
    updateAugmentIndicators(critAugments, accAugmentsNeeded, alaAugmentsNeeded);

    // Update breakdown table
    const tbody = document.getElementById('breakdownTable');
    tbody.innerHTML = breakdown.map(row => `
        <tr>
            <td>${row.name}</td>
            <td style="color: #f44336">${row.critical || '-'}</td>
            <td style="color: #ffd700">${row.accuracy || '-'}</td>
            <td style="color: #4caf50">${row.alacrity || '-'}</td>
        </tr>
    `).join('');

    // Add totals row
    tbody.innerHTML += `
        <tr class="total-row">
            <td>TOTAL</td>
            <td style="color: #f44336">${stats.critical}</td>
            <td style="color: #ffd700">${stats.accuracy}</td>
            <td style="color: #4caf50">${stats.alacrity}</td>
        </tr>
    `;

    // Update calculated character stats display
    updateCalculatedStatsDisplay();
}

// Close tooltips when clicking outside
document.addEventListener('click', function(event) {
    const tooltip = document.getElementById('tooltipEl');
    const augmentTooltip = document.getElementById('augmentTooltip');
    const tacticalTooltip = document.getElementById('tacticalTooltip');
    const implantTooltip = document.getElementById('implantTooltip');

    // Close gear tooltip
    if (!tooltip.contains(event.target) && !event.target.classList.contains('character-slot-img')) {
        hideTooltip();
    }

    // Close augment tooltip
    if (augmentTooltip && !augmentTooltip.contains(event.target) && !event.target.classList.contains('augment-indicator')) {
        hideAugmentTooltip();
    }

    // Close tactical tooltip
    if (tacticalTooltip && !tacticalTooltip.contains(event.target) && !event.target.closest('.tactical-slot')) {
        hideTacticalTooltip();
    }

    // Close implant tooltip
    if (implantTooltip && !implantTooltip.contains(event.target) && !event.target.closest('#implant1-slot') && !event.target.closest('#implant2-slot')) {
        hideImplantTooltip();
    }
});

// =====================================================
// SIDEBAR FUNCTIONS
// =====================================================

let currentSpec = null;
let currentClass = null;
let specBuilds = {}; // Auto-saved builds per spec

// Spec configurations with recommendations
// Implants are based on tertiary stats from IMPLANT_TERTIARY mapping
const SPEC_CONFIGS = {
    // ========== EMPIRE ==========
    // Juggernaut
    'juggernaut-immortal': {
        name: 'Juggernaut - Immortal',
        role: 'tank',
        tactical: 'Grit Teeth',
        tacticalImage: 'taticals/Grit-Teeth.webp',
        implants: ['shield', 'shield'], // Force Resistance (shield) + Retaliator (shield)
        implantNames: 'Force Resistance + Retaliator',
        implantByStat: { shield: 'Force Resistance / Retaliator', absorb: 'Ballast Point', alacrity: 'Second Wind', critical: 'Fearless Victor' },
        shieldTarget: [5000, 5500] // Shield target range for Jugg/Guardian tanks
    },
    'juggernaut-vengeance': {
        name: 'Juggernaut - Vengeance',
        role: 'dps',
        tactical: 'Hemophilic Slash (ST) / Cut to Pieces (AoE)',
        tacticalImage: 'taticals/Hemophilic-Slash.webp',
        tacticalAlt: 'taticals/Cut-To-Pieces.webp',
        implants: ['critical', 'critical'], // Fearless Victor (crit) + Champion's Precision (crit)
        implantNames: 'Fearless Victor + Champion\'s Precision'
    },
    'juggernaut-rage': {
        name: 'Juggernaut - Rage',
        role: 'dps',
        tactical: 'Cauterized Coronary',
        tacticalImage: 'taticals/Cauterized-Coronary.webp',
        implants: ['critical', 'critical'], // Fearless Victor (crit) + Champion's Precision (crit)
        implantNames: 'Fearless Victor + Champion\'s Precision'
    },
    // Marauder
    'marauder-annihilation': {
        name: 'Marauder - Annihilation',
        role: 'dps',
        tactical: 'Spiteful Saber',
        tacticalImage: 'taticals/Spiteful-Saber.webp',
        implants: ['alacrity', 'critical'], // Dispatcher (alacrity) + Berserker's Call (crit)
        implantNames: 'Dispatcher + Berserker\'s Call'
    },
    'marauder-carnage': {
        name: 'Marauder - Carnage',
        role: 'dps',
        tactical: 'Shard of Mortis',
        tacticalImage: 'taticals/Shard-of-Mortis.webp',
        implants: ['critical', 'alacrity'], // Fearless Victor (crit) + Dispatcher (alacrity)
        implantNames: 'Fearless Victor + Dispatcher',
        alacrityBuff: 3 // Ataru Form passive
    },
    'marauder-fury': {
        name: 'Marauder - Fury',
        role: 'dps',
        tactical: 'Cauterized Coronary',
        tacticalImage: 'taticals/Cauterized-Coronary.webp',
        implants: ['critical', 'critical'], // Fearless Victor (crit) + Berserker's Call (crit)
        implantNames: 'Fearless Victor + Berserker\'s Call'
    },
    // Assassin
    'assassin-darkness': {
        name: 'Assassin - Darkness',
        role: 'tank',
        tactical: 'Two Cloaks',
        tacticalImage: 'taticals/Two-Cloaks.webp',
        implants: ['shield', 'critical'], // Default: Force Resistance (Shield) + Dynamic Force (Crit)
        implantNames: 'Force Resistance + Dynamic Force',
        // Recommended implant options for user to choose
        implantOptions: [
            {
                id: 'shield_critical',
                name: 'Shield + Crit (Recommended)',
                implants: ['shield', 'critical'],
                implantNames: ['Force Resistance', 'Dynamic Force'],
                description: 'Best for DPS while tanking'
            },
            {
                id: 'shield_absorb',
                name: 'Shield + Absorb (Defensive)',
                implants: ['shield', 'absorb'],
                implantNames: ['Force Resistance', 'Ballast Point'],
                description: 'Maximum mitigation'
            },
            {
                id: 'absorb_critical',
                name: 'Absorb + Crit',
                implants: ['absorb', 'critical'],
                implantNames: ['Force Resistance', 'Dynamic Force'],
                description: 'Alternative DPS option'
            }
        ],
        implant1ByStat: {
            shield: 'Force Resistance',
            absorb: 'Force Resistance'
        },
        implant2ByStat: {
            shield: 'Force Resistance',
            absorb: 'Ballast Point',
            critical: 'Dynamic Force'
        },
        shieldTarget: [5000, 5500] // Shield target range for Sin/Shadow tanks
    },
    'assassin-deception': {
        name: 'Assassin - Deception',
        role: 'dps',
        tactical: 'The Awakened Flame',
        tacticalImage: 'taticals/The-Awakened-Flame.webp',
        implants: ['critical', 'alacrity'], // Dynamic Force (crit) + Force Training (alacrity)
        implantNames: 'Dynamic Force + Force Training'
    },
    'assassin-hatred': {
        name: 'Assassin - Hatred',
        role: 'dps',
        tactical: 'Two Time Trouble',
        tacticalImage: 'taticals/Two-Time-Trouble.webp',
        implants: ['critical', 'alacrity'], // Dynamic Force (crit) + Force Training (alacrity)
        implantNames: 'Dynamic Force + Force Training'
    },
    // Sorcerer
    'sorcerer-corruption': {
        name: 'Sorcerer - Corruption',
        role: 'healer',
        tactical: 'One for All',
        tacticalImage: 'taticals/One-for-All.webp',
        implants: ['critical', 'critical'], // Unmatched Haste (crit) + Revitalize (crit) + Dynamic Force (crit)
        implantNames: 'Unmatched Haste + Revitalize + Dynamic Force'
    },
    'sorcerer-lightning': {
        name: 'Sorcerer - Lightning',
        role: 'dps',
        tactical: 'Stormwatch',
        tacticalImage: 'taticals/Stormwatch.png',
        implants: ['critical', 'alacrity'], // Unmatched Haste (crit) + Gathering Storm (alacrity)
        implantNames: 'Unmatched Haste + Gathering Storm',
        alacrityBuff: 5 // Focal Lightning passive
    },
    'sorcerer-madness': {
        name: 'Sorcerer - Madness',
        role: 'dps',
        tactical: 'Tempest of Rho',
        tacticalImage: 'taticals/Tempest-of-Rho.png',
        implants: ['critical', 'alacrity'], // Unmatched Haste (crit) + Gathering Storm (alacrity)
        implantNames: 'Unmatched Haste + Gathering Storm'
    },
    // Sniper
    'sniper-marksmanship': {
        name: 'Sniper - Marksmanship',
        role: 'dps',
        tactical: 'Agitating Energies',
        tacticalImage: 'taticals/Volatile-Strike.webp',
        implants: ['alacrity', 'alacrity'], // Locked and Loaded (alacrity) + Energy Regulators (alacrity) + Improved Targeting (crit)
        implantNames: 'Locked and Loaded + Energy Regulators + Improved Targeting'
    },
    'sniper-engineering': {
        name: 'Sniper - Engineering',
        role: 'dps',
        tactical: 'Ruthless Interrogation',
        tacticalImage: 'taticals/Volatile-Strike.webp',
        implants: ['alacrity', 'alacrity'], // Locked and Loaded (alacrity) + Energy Regulators (alacrity)
        implantNames: 'Locked and Loaded + Energy Regulators'
    },
    'sniper-virulence': {
        name: 'Sniper - Virulence',
        role: 'dps',
        tactical: 'Exploited Weakness (ST) / Airborne Agents (AoE)',
        tacticalImage: 'taticals/Exploited-Weakness-.webp',
        tacticalAlt: 'taticals/Airborne-Agents.webp',
        implants: ['alacrity', 'critical'], // Locked and Loaded (alacrity) + Improved Targeting (crit) + Energy Regulators (alacrity)
        implantNames: 'Locked and Loaded + Improved Targeting + Energy Regulators'
    },
    // Operative
    'operative-medicine': {
        name: 'Operative - Medicine',
        role: 'healer',
        tactical: 'Critical Surgery',
        tacticalImage: 'taticals/Critical-Surgery.webp',
        implants: ['alacrity', 'alacrity'], // Tactician (alacrity) + Aggressive Treatment (alacrity)
        implantNames: 'Tactician + Aggressive Treatment'
    },
    'operative-concealment': {
        name: 'Operative - Concealment',
        role: 'dps',
        tactical: 'Acid Lash (ST) / Explosive Cells (AoE)',
        tacticalImage: 'taticals/Acid-Lash.webp',
        tacticalAlt: 'taticals/Explosive-Cells.webp',
        implants: ['alacrity', 'alacrity'], // Locked and Loaded (alacrity) + Tactician (alacrity)
        implantNames: 'Locked and Loaded + Tactician'
    },
    'operative-lethality': {
        name: 'Operative - Lethality',
        role: 'dps',
        tactical: 'Synox Shots (ST) / Viral Elements (AoE)',
        tacticalImage: 'taticals/Catalyzed-Toxins.webp',
        tacticalAlt: 'taticals/Viral-Elements.webp',
        implants: ['alacrity', 'alacrity'], // Locked and Loaded (alacrity) + Tactician (alacrity)
        implantNames: 'Locked and Loaded + Tactician'
    },
    // Powertech
    'powertech-shieldtech': {
        name: 'Powertech - Shield Tech',
        role: 'tank',
        tactical: 'Thermal Screen',
        tacticalImage: 'taticals/Thermal-Screen-Tactical.webp',
        implants: ['shield', 'absorb'], // Supercommando (shield) + Squad Leader (absorb)
        implantNames: 'Supercommando + Squad Leader',
        implantByStat: { shield: 'Supercommando', absorb: 'Squad Leader', alacrity: 'Shock Trooper', critical: 'Mandalorian Armaments' },
        shieldTarget: [6000, 6500] // Shield target range for PT/Vanguard tanks (higher due to no self-shield ability)
    },
    'powertech-ap': {
        name: 'Powertech - Advanced Prototype',
        role: 'dps',
        tactical: 'Energized Vambrace',
        tacticalImage: 'taticals/Energized-Vambrace.webp',
        implants: ['alacrity', 'critical'], // Shock Trooper (alacrity) + Mandalorian Armaments (crit)
        implantNames: 'Shock Trooper + Mandalorian Armaments'
    },
    'powertech-pyrotech': {
        name: 'Powertech - Pyrotech',
        role: 'dps',
        tactical: 'Flame Dissipation',
        tacticalImage: 'taticals/Flame-Dissipation-Tactical-Icon.webp',
        implants: ['alacrity', 'critical'], // Shock Trooper (alacrity) + Mandalorian Armaments (crit)
        implantNames: 'Shock Trooper + Mandalorian Armaments'
    },
    // Mercenary
    'mercenary-bodyguard': {
        name: 'Mercenary - Bodyguard',
        role: 'healer',
        tactical: 'SC-4 Treatment Scanner',
        tacticalImage: 'taticals/Running-Restoration-Tactical-Icon.webp',
        implants: ['critical', 'alacrity'], // Concentrated Fire (crit) + Overcharged Cell (alacrity)
        implantNames: 'Concentrated Fire + Overcharged Cell'
    },
    'mercenary-arsenal': {
        name: 'Mercenary - Arsenal',
        role: 'dps',
        tactical: 'Primed Ignition',
        tacticalImage: 'taticals/Burning-Bright.webp',
        implants: ['critical', 'alacrity'], // Concentrated Fire (crit) + Overcharged Cell (alacrity)
        implantNames: 'Concentrated Fire + Overcharged Cell',
        alacrityBuff: 3 // High Velocity Gas Cylinder passive
    },
    'mercenary-io': {
        name: 'Mercenary - Innovative Ordnance',
        role: 'dps',
        tactical: 'Energized Charges',
        tacticalImage: 'taticals/Energized-Charges.webp',
        implants: ['critical', 'alacrity'], // Concentrated Fire (crit) + Overcharged Cell (alacrity)
        implantNames: 'Concentrated Fire + Overcharged Cell'
    },

    // ========== REPUBLIC ==========
    // Guardian (mirror of Juggernaut)
    'guardian-defense': {
        name: 'Guardian - Defense',
        role: 'tank',
        tactical: 'Grit Teeth',
        tacticalImage: 'taticals/Grit-Teeth.webp',
        implants: ['shield', 'shield'], // Force Resistance (shield) + Retaliator (shield)
        implantNames: 'Force Resistance + Retaliator',
        implantByStat: { shield: 'Force Resistance / Retaliator', absorb: 'Ballast Point', alacrity: 'Second Wind', critical: 'Fearless Victor' },
        shieldTarget: [5000, 5500] // Shield target range for Jugg/Guardian tanks
    },
    'guardian-vigilance': {
        name: 'Guardian - Vigilance',
        role: 'dps',
        tactical: 'Hemophilic Slash (ST) / Cut to Pieces (AoE)',
        tacticalImage: 'taticals/Hemophilic-Slash.webp',
        tacticalAlt: 'taticals/Cut-To-Pieces.webp',
        implants: ['critical', 'critical'], // Fearless Victor (crit) + Champion's Precision (crit)
        implantNames: 'Fearless Victor + Champion\'s Precision'
    },
    'guardian-focus': {
        name: 'Guardian - Focus',
        role: 'dps',
        tactical: 'Cauterized Coronary',
        tacticalImage: 'taticals/Cauterized-Coronary.webp',
        implants: ['critical', 'critical'], // Fearless Victor (crit) + Champion's Precision (crit)
        implantNames: 'Fearless Victor + Champion\'s Precision'
    },
    // Sentinel (mirror of Marauder)
    'sentinel-watchman': {
        name: 'Sentinel - Watchman',
        role: 'dps',
        tactical: 'Spiteful Saber',
        tacticalImage: 'taticals/Spiteful-Saber.webp',
        implants: ['alacrity', 'critical'], // Dispatcher (alacrity) + Berserker's Call (crit)
        implantNames: 'Dispatcher + Berserker\'s Call'
    },
    'sentinel-combat': {
        name: 'Sentinel - Combat',
        role: 'dps',
        tactical: 'Shard of Mortis',
        tacticalImage: 'taticals/Shard-of-Mortis.webp',
        implants: ['critical', 'alacrity'], // Fearless Victor (crit) + Dispatcher (alacrity)
        implantNames: 'Fearless Victor + Dispatcher',
        alacrityBuff: 3 // Ataru Form passive
    },
    'sentinel-concentration': {
        name: 'Sentinel - Concentration',
        role: 'dps',
        tactical: 'Cauterized Coronary',
        tacticalImage: 'taticals/Cauterized-Coronary.webp',
        implants: ['critical', 'critical'], // Fearless Victor (crit) + Berserker's Call (crit)
        implantNames: 'Fearless Victor + Berserker\'s Call'
    },
    // Shadow (mirror of Assassin)
    'shadow-kinetic': {
        name: 'Shadow - Kinetic Combat',
        role: 'tank',
        tactical: 'Two Cloaks',
        tacticalImage: 'taticals/Two-Cloaks.webp',
        implants: ['shield', 'critical'], // Default: Force Resistance (Shield) + Dynamic Force (Crit)
        implantNames: 'Force Resistance + Dynamic Force',
        // Recommended implant options for user to choose
        implantOptions: [
            {
                id: 'shield_critical',
                name: 'Shield + Crit (Recommended)',
                implants: ['shield', 'critical'],
                implantNames: ['Force Resistance', 'Dynamic Force'],
                description: 'Best for DPS while tanking'
            },
            {
                id: 'shield_absorb',
                name: 'Shield + Absorb (Defensive)',
                implants: ['shield', 'absorb'],
                implantNames: ['Force Resistance', 'Ballast Point'],
                description: 'Maximum mitigation'
            },
            {
                id: 'absorb_critical',
                name: 'Absorb + Crit',
                implants: ['absorb', 'critical'],
                implantNames: ['Force Resistance', 'Dynamic Force'],
                description: 'Alternative DPS option'
            }
        ],
        implant1ByStat: {
            shield: 'Force Resistance',
            absorb: 'Force Resistance'
        },
        implant2ByStat: {
            shield: 'Force Resistance',
            absorb: 'Ballast Point',
            critical: 'Dynamic Force'
        },
        shieldTarget: [5000, 5500] // Shield target range for Sin/Shadow tanks
    },
    'shadow-infiltration': {
        name: 'Shadow - Infiltration',
        role: 'dps',
        tactical: 'The Awakened Flame',
        tacticalImage: 'taticals/The-Awakened-Flame.webp',
        implants: ['critical', 'alacrity'], // Dynamic Force (crit) + Force Training (alacrity)
        implantNames: 'Dynamic Force + Force Training'
    },
    'shadow-serenity': {
        name: 'Shadow - Serenity',
        role: 'dps',
        tactical: 'Two Time Trouble',
        tacticalImage: 'taticals/Two-Time-Trouble.webp',
        implants: ['critical', 'alacrity'], // Dynamic Force (crit) + Force Training (alacrity)
        implantNames: 'Dynamic Force + Force Training'
    },
    // Sage (mirror of Sorcerer)
    'sage-seer': {
        name: 'Sage - Seer',
        role: 'healer',
        tactical: 'One for All',
        tacticalImage: 'taticals/One-for-All.webp',
        implants: ['critical', 'critical'], // Unmatched Haste (crit) + Revitalize (crit) + Dynamic Force (crit)
        implantNames: 'Unmatched Haste + Revitalize + Dynamic Force'
    },
    'sage-telekinetics': {
        name: 'Sage - Telekinetics',
        role: 'dps',
        tactical: 'Stormwatch',
        tacticalImage: 'taticals/Stormwatch.png',
        implants: ['critical', 'alacrity'],
        implantNames: 'Unmatched Haste + Gathering Storm',
        alacrityBuff: 5 // Telekinetic Focal Point passive
    },
    'sage-balance': {
        name: 'Sage - Balance',
        role: 'dps',
        tactical: 'Tempest of Rho',
        tacticalImage: 'taticals/Tempest-of-Rho.png',
        implants: ['critical', 'alacrity'],
        implantNames: 'Unmatched Haste + Gathering Storm'
    },
    // Gunslinger (mirror of Sniper)
    'gunslinger-sharpshooter': {
        name: 'Gunslinger - Sharpshooter',
        role: 'dps',
        tactical: 'Agitating Energies',
        tacticalImage: 'taticals/Volatile-Strike.webp',
        implants: ['alacrity', 'alacrity'], // Locked and Loaded (alacrity) + Energy Regulators (alacrity) + Improved Targeting (crit)
        implantNames: 'Locked and Loaded + Energy Regulators + Improved Targeting'
    },
    'gunslinger-saboteur': {
        name: 'Gunslinger - Saboteur',
        role: 'dps',
        tactical: 'Ruthless Interrogation',
        tacticalImage: 'taticals/Volatile-Strike.webp',
        implants: ['alacrity', 'alacrity'], // Locked and Loaded (alacrity) + Energy Regulators (alacrity)
        implantNames: 'Locked and Loaded + Energy Regulators'
    },
    'gunslinger-dirtyfighting': {
        name: 'Gunslinger - Dirty Fighting',
        role: 'dps',
        tactical: 'Exploited Weakness (ST) / Airborne Agents (AoE)',
        tacticalImage: 'taticals/Exploited-Weakness-.webp',
        tacticalAlt: 'taticals/Airborne-Agents.webp',
        implants: ['alacrity', 'critical'], // Locked and Loaded (alacrity) + Improved Targeting (crit) + Energy Regulators (alacrity)
        implantNames: 'Locked and Loaded + Improved Targeting + Energy Regulators'
    },
    // Scoundrel (mirror of Operative)
    'scoundrel-sawbones': {
        name: 'Scoundrel - Sawbones',
        role: 'healer',
        tactical: 'Critical Surgery',
        tacticalImage: 'taticals/Critical-Surgery.webp',
        implants: ['alacrity', 'alacrity'], // Tactician (alacrity) + Aggressive Treatment (alacrity)
        implantNames: 'Tactician + Aggressive Treatment'
    },
    'scoundrel-scrapper': {
        name: 'Scoundrel - Scrapper',
        role: 'dps',
        tactical: 'Acid Lash (ST) / Explosive Cells (AoE)',
        tacticalImage: 'taticals/Acid-Lash.webp',
        tacticalAlt: 'taticals/Explosive-Cells.webp',
        implants: ['alacrity', 'alacrity'], // Locked and Loaded (alacrity) + Tactician (alacrity)
        implantNames: 'Locked and Loaded + Tactician'
    },
    'scoundrel-ruffian': {
        name: 'Scoundrel - Ruffian',
        role: 'dps',
        tactical: 'Synox Shots (ST) / Viral Elements (AoE)',
        tacticalImage: 'taticals/Catalyzed-Toxins.webp',
        tacticalAlt: 'taticals/Viral-Elements.webp',
        implants: ['alacrity', 'alacrity'], // Locked and Loaded (alacrity) + Tactician (alacrity)
        implantNames: 'Locked and Loaded + Tactician'
    },
    // Vanguard (mirror of Powertech)
    'vanguard-shieldspecialist': {
        name: 'Vanguard - Shield Specialist',
        role: 'tank',
        tactical: 'Thermal Screen',
        tacticalImage: 'taticals/Thermal-Screen-Tactical.webp',
        implants: ['shield', 'absorb'], // Supercommando (shield) + Squad Leader (absorb)
        implantNames: 'Supercommando + Squad Leader',
        implantByStat: { shield: 'Supercommando', absorb: 'Squad Leader', alacrity: 'Shock Trooper', critical: 'Mandalorian Armaments' },
        shieldTarget: [6000, 6500] // Shield target range for PT/Vanguard tanks (higher due to no self-shield ability)
    },
    'vanguard-tactics': {
        name: 'Vanguard - Tactics',
        role: 'dps',
        tactical: 'Energized Vambrace',
        tacticalImage: 'taticals/Energized-Vambrace.webp',
        implants: ['alacrity', 'critical'], // Shock Trooper (alacrity) + Mandalorian Armaments (crit)
        implantNames: 'Shock Trooper + Mandalorian Armaments'
    },
    'vanguard-plasmatech': {
        name: 'Vanguard - Plasmatech',
        role: 'dps',
        tactical: 'Flame Dissipation',
        tacticalImage: 'taticals/Flame-Dissipation-Tactical-Icon.webp',
        implants: ['alacrity', 'critical'], // Shock Trooper (alacrity) + Mandalorian Armaments (crit)
        implantNames: 'Shock Trooper + Mandalorian Armaments'
    },
    // Commando (mirror of Mercenary)
    'commando-combatmedic': {
        name: 'Commando - Combat Medic',
        role: 'healer',
        tactical: 'SC-4 Treatment Scanner',
        tacticalImage: 'taticals/Running-Restoration-Tactical-Icon.webp',
        implants: ['critical', 'alacrity'], // Concentrated Fire (crit) + Overcharged Cell (alacrity)
        implantNames: 'Concentrated Fire + Overcharged Cell'
    },
    'commando-gunnery': {
        name: 'Commando - Gunnery',
        role: 'dps',
        tactical: 'Primed Ignition',
        tacticalImage: 'taticals/Burning-Bright.webp',
        implants: ['critical', 'alacrity'], // Concentrated Fire (crit) + Overcharged Cell (alacrity)
        implantNames: 'Concentrated Fire + Overcharged Cell',
        alacrityBuff: 3 // Armor Piercing Cell passive
    },
    'commando-assaultspecialist': {
        name: 'Commando - Assault Specialist',
        role: 'dps',
        tactical: 'Energized Charges',
        tacticalImage: 'taticals/Energized-Charges.webp',
        implants: ['critical', 'alacrity'], // Concentrated Fire (crit) + Overcharged Cell (alacrity)
        implantNames: 'Concentrated Fire + Overcharged Cell'
    }
};

// Current tactical selection
let currentTactical = null;
let currentTacticalImage = 'taticals/Grit-Teeth.webp';

// All available tacticals organized by type
const ALL_TACTICALS = {
    'tank': [
        { name: 'Grit Teeth', image: 'taticals/Grit-Teeth.webp' },
        { name: 'Two Cloaks', image: 'taticals/Two-Cloaks.webp' },
        { name: 'Thermal Screen', image: 'taticals/Thermal-Screen-Tactical.webp' }
    ],
    'dps-melee': [
        { name: 'Hemophilic Slash', image: 'taticals/Hemophilic-Slash.webp' },
        { name: 'Cut to Pieces', image: 'taticals/Cut-To-Pieces.webp' },
        { name: 'Cauterized Coronary', image: 'taticals/Cauterized-Coronary.webp' },
        { name: 'Spiteful Saber', image: 'taticals/Spiteful-Saber.webp' },
        { name: 'Shard of Mortis', image: 'taticals/Shard-of-Mortis.webp' },
        { name: 'The Awakened Flame', image: 'taticals/The-Awakened-Flame.webp' },
        { name: 'Two Time Trouble', image: 'taticals/Two-Time-Trouble.webp' },
        { name: 'Acid Lash', image: 'taticals/Acid-Lash.webp' },
        { name: 'Explosive Cells', image: 'taticals/Explosive-Cells.webp' }
    ],
    'dps-ranged': [
        { name: 'Exploited Weakness', image: 'taticals/Exploited-Weakness-.webp' },
        { name: 'Airborne Agents', image: 'taticals/Airborne-Agents.webp' },
        { name: 'Viral Elements', image: 'taticals/Viral-Elements.webp' },
        { name: 'Catalyzed Toxins', image: 'taticals/Catalyzed-Toxins.webp' },
        { name: 'Energized Vambrace', image: 'taticals/Energized-Vambrace.webp' },
        { name: 'Flame Dissipation', image: 'taticals/Flame-Dissipation-Tactical-Icon.webp' },
        { name: 'Burning Bright', image: 'taticals/Burning-Bright.webp' },
        { name: 'Energized Charges', image: 'taticals/Energized-Charges.webp' },
        { name: 'Volatile Strike', image: 'taticals/Volatile-Strike.webp' }
    ],
    'dps-force': [
        { name: 'Stormwatch', image: 'taticals/Stormwatch.png' },
        { name: 'Tempest of Rho', image: 'taticals/Tempest-of-Rho.png' },
        { name: 'Andeddu\'s Malevolence', image: 'taticals/Andeddus-Malevolence.webp' }
    ],
    'healer': [
        { name: 'One for All', image: 'taticals/One-for-All.webp' },
        { name: 'Critical Surgery', image: 'taticals/Critical-Surgery.webp' },
        { name: 'Running Restoration', image: 'taticals/Running-Restoration-Tactical-Icon.webp' }
    ]
};

function showTacticalTooltip(event) {
    event.stopPropagation();

    const tooltip = document.getElementById('tacticalTooltip');
    const tacticalList = document.getElementById('tactical-list');

    // Update current tactical display
    document.getElementById('tactical-tooltip-img').src = currentTacticalImage;
    document.getElementById('tactical-tooltip-name').textContent = currentTactical || 'No Tactical Selected';

    // Get spec config if available
    let recommendedTactical = null;
    if (currentSpec && SPEC_CONFIGS[currentSpec]) {
        recommendedTactical = SPEC_CONFIGS[currentSpec].tactical;
        document.getElementById('tactical-tooltip-desc').textContent = 'Recommended: ' + recommendedTactical;
    } else {
        document.getElementById('tactical-tooltip-desc').textContent = 'Select a spec for recommendations';
    }

    // Build tactical list based on current spec role
    let role = currentSpec && SPEC_CONFIGS[currentSpec] ? SPEC_CONFIGS[currentSpec].role : 'dps';
    let tacticals = [];

    // Add spec-specific tactical first if available
    if (currentSpec && SPEC_CONFIGS[currentSpec] && SPEC_CONFIGS[currentSpec].tacticalImage) {
        const specConfig = SPEC_CONFIGS[currentSpec];
        tacticals.push({
            name: specConfig.tactical.split(' (')[0].split(' / ')[0],
            image: specConfig.tacticalImage,
            recommended: true
        });
        // Add alternate if available
        if (specConfig.tacticalAlt) {
            const altName = specConfig.tactical.includes('/') ? specConfig.tactical.split(' / ')[1].split(' (')[0] : 'Alternate';
            tacticals.push({
                name: altName,
                image: specConfig.tacticalAlt,
                recommended: true
            });
        }
    }

    // Add role-specific tacticals
    if (role === 'tank') {
        ALL_TACTICALS.tank.forEach(t => {
            if (!tacticals.find(x => x.image === t.image)) {
                tacticals.push(t);
            }
        });
    } else if (role === 'healer') {
        ALL_TACTICALS.healer.forEach(t => {
            if (!tacticals.find(x => x.image === t.image)) {
                tacticals.push(t);
            }
        });
    } else {
        // DPS - add melee and ranged options
        ALL_TACTICALS['dps-melee'].forEach(t => {
            if (!tacticals.find(x => x.image === t.image)) {
                tacticals.push(t);
            }
        });
        ALL_TACTICALS['dps-ranged'].forEach(t => {
            if (!tacticals.find(x => x.image === t.image)) {
                tacticals.push(t);
            }
        });
        ALL_TACTICALS['dps-force'].forEach(t => {
            if (!tacticals.find(x => x.image === t.image)) {
                tacticals.push(t);
            }
        });
    }

    // Render tactical list
    tacticalList.innerHTML = tacticals.map(t => `
        <div class="tactical-option${t.image === currentTacticalImage ? ' selected' : ''}" onclick="selectTactical('${t.name}', '${t.image}')">
            <img src="${t.image}" alt="${t.name}">
            <div class="tactical-option-info">
                <div class="tactical-option-name">${t.name}</div>
                <div class="tactical-option-type">${t.recommended ? 'Recommended' : role.charAt(0).toUpperCase() + role.slice(1)}</div>
            </div>
        </div>
    `).join('');

    // Position tooltip
    const rect = event.target.getBoundingClientRect();
    tooltip.style.left = (rect.left - 290) + 'px';
    tooltip.style.top = rect.top + 'px';
    tooltip.style.display = 'block';

    // Hide other tooltips
    document.getElementById('tooltipEl').style.display = 'none';
    document.getElementById('augmentTooltip').style.display = 'none';
}

function hideTacticalTooltip() {
    document.getElementById('tacticalTooltip').style.display = 'none';
}

function selectTactical(name, image) {
    currentTactical = name;
    currentTacticalImage = image;

    // Update the tactical slot image and remove empty state
    const tacticalSlot = document.getElementById('tactical-slot');
    if (tacticalSlot) {
        tacticalSlot.classList.remove('slot-empty');
    }
    document.getElementById('tactical-img').src = image;

    // Update tooltip display
    document.getElementById('tactical-tooltip-img').src = image;
    document.getElementById('tactical-tooltip-name').textContent = name;

    // Update selected state
    document.querySelectorAll('.tactical-option').forEach(opt => {
        opt.classList.remove('selected');
        if (opt.querySelector('img').src.includes(image.replace('taticals/', ''))) {
            opt.classList.add('selected');
        }
    });

    hideTacticalTooltip();
}

function updateTacticalFromSpec(specId) {
    const specConfig = SPEC_CONFIGS[specId];
    if (specConfig && specConfig.tacticalImage) {
        currentTactical = specConfig.tactical.split(' (')[0].split(' / ')[0];
        currentTacticalImage = specConfig.tacticalImage;

        // Update the tactical slot image and remove empty state
        const tacticalSlot = document.getElementById('tactical-slot');
        if (tacticalSlot) {
            tacticalSlot.classList.remove('slot-empty');
        }
        const tacticalImg = document.getElementById('tactical-img');
        if (tacticalImg) {
            tacticalImg.src = specConfig.tacticalImage;
        }
    }
}

function toggleClass(headerElement) {
    const isExpanded = headerElement.classList.contains('expanded');

    // Close all other expanded classes
    document.querySelectorAll('.class-header.expanded').forEach(h => {
        h.classList.remove('expanded');
        h.nextElementSibling.classList.remove('show');
    });

    // Toggle current class
    if (!isExpanded) {
        headerElement.classList.add('expanded');
        headerElement.nextElementSibling.classList.add('show');
    }
}

function selectSpec(specId, evt) {
    // Save current spec build before switching (if we have a current spec)
    if (currentSpec) {
        saveSpecBuild(currentSpec);
    }

    // Remove active state from all specs
    document.querySelectorAll('.spec-item.active').forEach(item => {
        item.classList.remove('active');
    });

    // Add active state to selected spec
    if (evt && evt.currentTarget) {
        evt.currentTarget.classList.add('active');
    }

    currentSpec = specId;

    // Get spec configuration
    const specConfig = SPEC_CONFIGS[specId];
    if (specConfig) {
        // Update character info
        document.querySelector('.character-name').textContent = specConfig.name.split(' - ')[0].toUpperCase();
        document.querySelector('.character-class').textContent = specConfig.name.split(' - ')[1];

        // Update role icon
        const roleIcon = document.getElementById('character-role-icon');
        if (roleIcon && specConfig.role) {
            roleIcon.src = `classes/${specConfig.role === 'healer' ? 'heal' : specConfig.role}.png`;
            roleIcon.alt = specConfig.role;
            roleIcon.style.display = 'inline';
        }

        // Deactivate Home button
        updateHomeButtonState(false);

        // Update GCD options (show Lightning-specific options if applicable)
        updateGCDOptions();

        // Update tactical from spec
        updateTacticalFromSpec(specId);

        // Check if we have a saved build for this spec
        if (specBuilds[specId]) {
            // Load saved build
            loadSpecBuild(specId);
        } else {
            // Apply default recommended implants
            if (specConfig.implants) {
                document.getElementById('implant1').value = specConfig.implants[0];
                document.getElementById('implant2').value = specConfig.implants[1];
            }

            // For healers, default to mastery/power stim (no accuracy needed)
            if (specConfig.role === 'healer') {
                document.getElementById('stim').value = 'mastery_power';
            } else {
                document.getElementById('stim').value = 'accuracy_critical';
            }

            // Recalculate with new settings
            applyOptimalBuild();
        }
    }

    // Update save button visibility
    updateSpecSaveButton();
}

function saveSpecBuild(specId) {
    if (!specId) return;

    specBuilds[specId] = {
        gearTier: document.getElementById('gearTier').value,
        implantTier: document.getElementById('implantTier').value,
        augmentTier: document.getElementById('augmentTier').value,
        stim: document.getElementById('stim').value,
        crystals: document.getElementById('crystals').value,
        implant1: document.getElementById('implant1').value,
        implant2: document.getElementById('implant2').value,
        targetGCD: document.getElementById('targetGCD')?.value || '1.4',
        guildPerk: document.getElementById('guildPerk')?.checked || false,
        tactical: currentTactical,
        tacticalImage: currentTacticalImage,
        gear: {},
        weapons: {},
        augments: { ...augmentConfig }
    };

    // Save gear piece selections
    GEAR_PIECES.forEach(piece => {
        specBuilds[specId].gear[piece.id] = document.getElementById(piece.id).value;
    });

    // Save weapon selections
    WEAPON_PIECES.forEach(weapon => {
        specBuilds[specId].weapons[weapon.id] = document.getElementById(weapon.id).value;
    });

    // Save to localStorage
    saveSpecBuildsToLocalStorage();
}

function loadSpecBuild(specId) {
    const build = specBuilds[specId];
    if (!build) return;

    // Apply build settings
    document.getElementById('gearTier').value = build.gearTier || '344';
    document.getElementById('implantTier').value = build.implantTier || '340';
    document.getElementById('augmentTier').value = build.augmentTier || 'superior_86';
    document.getElementById('stim').value = build.stim || 'accuracy_critical';
    document.getElementById('crystals').value = build.crystals || 'critical';
    document.getElementById('implant1').value = build.implant1 || 'critical';
    document.getElementById('implant2').value = build.implant2 || 'critical';

    // Apply GCD and Guild Perk settings
    const targetGCDEl = document.getElementById('targetGCD');
    const guildPerkEl = document.getElementById('guildPerk');
    if (targetGCDEl) targetGCDEl.value = build.targetGCD || '1.4';
    if (guildPerkEl) guildPerkEl.checked = build.guildPerk || false;

    // Apply tactical
    if (build.tactical && build.tacticalImage) {
        currentTactical = build.tactical;
        currentTacticalImage = build.tacticalImage;
        const tacticalSlot = document.getElementById('tactical-slot');
        if (tacticalSlot) {
            tacticalSlot.classList.remove('slot-empty');
        }
        const tacticalImg = document.getElementById('tactical-img');
        if (tacticalImg) {
            tacticalImg.src = build.tacticalImage;
        }
    }

    // Apply gear selections
    if (build.gear) {
        GEAR_PIECES.forEach(piece => {
            if (build.gear[piece.id]) {
                document.getElementById(piece.id).value = build.gear[piece.id];
                updateGearIcon(piece.id, build.gear[piece.id]);
            }
        });
    }

    // Apply weapon selections
    if (build.weapons) {
        WEAPON_PIECES.forEach(weapon => {
            if (build.weapons[weapon.id]) {
                document.getElementById(weapon.id).value = build.weapons[weapon.id];
                updateWeaponIcon(weapon.id, build.weapons[weapon.id]);
            }
        });
    }

    // Apply augment config
    if (build.augments) {
        augmentConfig = { ...build.augments };
        AUGMENT_SLOTS.forEach(slotId => {
            const indicator = document.getElementById('aug-' + slotId);
            if (indicator && augmentConfig[slotId]) {
                indicator.classList.remove('critical', 'accuracy', 'alacrity', 'empty');
                indicator.classList.add(augmentConfig[slotId].stat);
            }
        });
    }

    // Update display
    updateImplantIcons();
    updateWeaponIcons();
    restoreFixedSlotImages();
    updateThresholdDisplay();
    calculateWithCustomAugments();
}

function saveSpecBuildsToLocalStorage() {
    localStorage.setItem('swtor_spec_builds', JSON.stringify(specBuilds));
}

function loadSpecBuildsFromLocalStorage() {
    const saved = localStorage.getItem('swtor_spec_builds');
    if (saved) {
        specBuilds = JSON.parse(saved);
    }
}

function updateSpecSaveButton() {
    const saveBtn = document.getElementById('specSaveBtn');
    if (saveBtn) {
        saveBtn.style.display = currentSpec ? 'block' : 'none';
    }
}

function saveCurrentSpecBuild() {
    if (currentSpec) {
        saveSpecBuild(currentSpec);
        // Show confirmation
        const btn = document.getElementById('specSaveBtn');
        if (btn) {
            const originalText = btn.textContent;
            btn.textContent = 'Saved!';
            btn.style.borderColor = '#4caf50';
            btn.style.color = '#4caf50';
            setTimeout(() => {
                btn.textContent = originalText;
                btn.style.borderColor = '';
                btn.style.color = '';
            }, 1500);
        }
    }
}

function saveCurrentBuild() {
    // Show the spec selection modal
    showSpecSelectionModal();
}

function showSpecSelectionModal() {
    const modal = document.getElementById('specSelectionModal');
    if (modal) {
        // Pre-select current spec if available
        const specSelect = document.getElementById('modalSpecSelect');
        if (specSelect && currentSpec) {
            specSelect.value = currentSpec;
        }
        modal.style.display = 'flex';
    }
}

function hideSpecSelectionModal() {
    const modal = document.getElementById('specSelectionModal');
    if (modal) {
        modal.style.display = 'none';
    }
}

function confirmSaveBuild() {
    const specSelect = document.getElementById('modalSpecSelect');
    const buildNameInput = document.getElementById('modalBuildName');

    const selectedSpec = specSelect.value;
    const buildName = buildNameInput.value.trim();

    if (!buildName) {
        alert('Please enter a build name');
        return;
    }

    // Collect current build state
    const build = {
        id: Date.now(),
        name: buildName,
        spec: selectedSpec || null,
        gearTier: document.getElementById('gearTier').value,
        implantTier: document.getElementById('implantTier').value,
        augmentTier: document.getElementById('augmentTier').value,
        stim: document.getElementById('stim').value,
        crystals: document.getElementById('crystals').value,
        implant1: document.getElementById('implant1').value,
        implant2: document.getElementById('implant2').value,
        targetGCD: document.getElementById('targetGCD')?.value || '1.4',
        guildPerk: document.getElementById('guildPerk')?.checked || false,
        tactical: currentTactical,
        tacticalImage: currentTacticalImage,
        gear: {},
        weapons: {},
        augments: { ...augmentConfig }
    };

    // Save gear piece selections
    GEAR_PIECES.forEach(piece => {
        build.gear[piece.id] = document.getElementById(piece.id).value;
    });

    // Save weapon selections
    WEAPON_PIECES.forEach(weapon => {
        build.weapons[weapon.id] = document.getElementById(weapon.id).value;
    });

    savedBuilds.push(build);
    saveBuildsTolocalStorage();
    renderSavedBuilds();

    // Close modal and reset
    hideSpecSelectionModal();
    buildNameInput.value = '';
}

function loadBuild(buildId, evt) {
    const build = savedBuilds.find(b => b.id === buildId);
    if (!build) return;

    // Apply build settings
    document.getElementById('gearTier').value = build.gearTier;
    document.getElementById('implantTier').value = build.implantTier;
    document.getElementById('augmentTier').value = build.augmentTier;
    document.getElementById('stim').value = build.stim;
    document.getElementById('crystals').value = build.crystals;
    document.getElementById('implant1').value = build.implant1;
    document.getElementById('implant2').value = build.implant2;

    // Apply GCD and Guild Perk settings
    const targetGCDEl = document.getElementById('targetGCD');
    const guildPerkEl = document.getElementById('guildPerk');
    if (targetGCDEl) targetGCDEl.value = build.targetGCD || '1.4';
    if (guildPerkEl) guildPerkEl.checked = build.guildPerk || false;

    // Apply tactical
    if (build.tactical && build.tacticalImage) {
        currentTactical = build.tactical;
        currentTacticalImage = build.tacticalImage;
        const tacticalSlot = document.getElementById('tactical-slot');
        if (tacticalSlot) {
            tacticalSlot.classList.remove('slot-empty');
        }
        const tacticalImg = document.getElementById('tactical-img');
        if (tacticalImg) {
            tacticalImg.src = build.tacticalImage;
        }
    }

    // Apply gear selections
    GEAR_PIECES.forEach(piece => {
        if (build.gear && build.gear[piece.id]) {
            document.getElementById(piece.id).value = build.gear[piece.id];
            updateGearIcon(piece.id, build.gear[piece.id]);
        }
    });

    // Apply weapon selections
    if (build.weapons) {
        WEAPON_PIECES.forEach(weapon => {
            if (build.weapons[weapon.id]) {
                document.getElementById(weapon.id).value = build.weapons[weapon.id];
                updateWeaponIcon(weapon.id, build.weapons[weapon.id]);
            }
        });
    }

    // Apply augment config
    if (build.augments) {
        augmentConfig = { ...build.augments };
        AUGMENT_SLOTS.forEach(slotId => {
            const indicator = document.getElementById('aug-' + slotId);
            if (indicator && augmentConfig[slotId]) {
                indicator.classList.remove('critical', 'accuracy', 'alacrity', 'empty');
                indicator.classList.add(augmentConfig[slotId].stat);
            }
        });
    }

    // Select spec if saved and update character info
    if (build.spec) {
        currentSpec = build.spec;
        const specConfig = SPEC_CONFIGS[build.spec];
        if (specConfig) {
            document.querySelector('.character-name').textContent = specConfig.name.split(' - ')[0].toUpperCase();
            document.querySelector('.character-class').textContent = specConfig.name.split(' - ')[1];
        }
        document.querySelectorAll('.spec-item.active').forEach(item => {
            item.classList.remove('active');
        });
    }

    // Update display
    updateImplantIcons();
    updateWeaponIcons();
    updateThresholdDisplay();
    calculateWithCustomAugments();
    updateSpecSaveButton();

    // Highlight active build
    document.querySelectorAll('.build-item.active').forEach(item => {
        item.classList.remove('active');
    });
    if (evt && evt.currentTarget) {
        evt.currentTarget.classList.add('active');
    }
}

function deleteBuild(buildId, event) {
    event.stopPropagation();
    if (!confirm('Delete this build?')) return;

    savedBuilds = savedBuilds.filter(b => b.id !== buildId);
    saveBuildsTolocalStorage();
    renderSavedBuilds();
}

function saveBuildsTolocalStorage() {
    localStorage.setItem('swtor_augment_builds', JSON.stringify(savedBuilds));
}

function loadBuildsFromLocalStorage() {
    const saved = localStorage.getItem('swtor_augment_builds');
    if (saved) {
        savedBuilds = JSON.parse(saved);
        renderSavedBuilds();
    }
}

function renderSavedBuilds() {
    const container = document.getElementById('savedBuildsList');
    if (!container) return;

    // Group builds by spec
    const groupedBuilds = {};
    const unassignedBuilds = [];

    savedBuilds.forEach(build => {
        if (build.spec && SPEC_CONFIGS[build.spec]) {
            if (!groupedBuilds[build.spec]) {
                groupedBuilds[build.spec] = [];
            }
            groupedBuilds[build.spec].push(build);
        } else {
            unassignedBuilds.push(build);
        }
    });

    let html = '';

    // Render grouped builds by spec
    Object.keys(groupedBuilds).forEach(specId => {
        const specConfig = SPEC_CONFIGS[specId];
        const builds = groupedBuilds[specId];

        html += `<div class="build-group">
            <div class="build-group-header">${specConfig.name}</div>`;

        builds.forEach(build => {
            html += `<div class="build-item" onclick="loadBuild(${build.id}, event)">
                <span style="flex:1">${build.name}</span>
                <span style="color:#e74c3c; cursor:pointer; padding:0 5px;" onclick="deleteBuild(${build.id}, event)">&times;</span>
            </div>`;
        });

        html += `</div>`;
    });

    // Render unassigned builds
    if (unassignedBuilds.length > 0) {
        html += `<div class="build-group">
            <div class="build-group-header" style="color:#6AB6D2;">Custom Builds</div>`;

        unassignedBuilds.forEach(build => {
            html += `<div class="build-item" onclick="loadBuild(${build.id}, event)">
                <span style="flex:1">${build.name}</span>
                <span style="color:#e74c3c; cursor:pointer; padding:0 5px;" onclick="deleteBuild(${build.id}, event)">&times;</span>
            </div>`;
        });

        html += `</div>`;
    }

    container.innerHTML = html;
}

// Go to Home (Custom Build mode) - now just calls clearCalculator
function goToHome() {
    clearCalculator();
}

// Clear/Reset the calculator to initial state
function clearCalculator() {
    // Reset class/spec dropdowns
    const classSelect = document.getElementById('classSelect');
    const specSelect = document.getElementById('specSelect');
    if (classSelect) classSelect.value = '';
    if (specSelect) {
        specSelect.innerHTML = '<option value="">-- Select Spec --</option>';
        specSelect.disabled = true;
    }

    // Reset current selections
    currentClass = null;
    currentSpec = null;

    // Hide character info panel
    const characterInfoPanel = document.getElementById('characterInfoPanel');
    if (characterInfoPanel) characterInfoPanel.style.display = 'none';

    // Disable save button
    const saveBuildBtn = document.getElementById('saveBuildBtn');
    if (saveBuildBtn) saveBuildBtn.disabled = true;

    // Reset gear tier dropdown
    document.getElementById('gearTier').value = '';

    // Reset dropdowns to empty/default
    document.getElementById('stim').value = '';
    document.getElementById('crystals').value = '';
    document.getElementById('implant1').value = '';
    document.getElementById('implant2').value = '';

    // Reset gear selects
    GEAR_PIECES.forEach(piece => {
        document.getElementById(piece.id).value = 'critical';
    });

    // Reset weapon selects
    WEAPON_PIECES.forEach(weapon => {
        document.getElementById(weapon.id).value = weapon.defaultStat;
    });

    // Reset augment config
    const defaultTier = document.getElementById('augmentTier')?.value || 'superior_86';
    AUGMENT_SLOTS.forEach(slot => {
        augmentConfig[slot] = { tier: defaultTier, stat: 'critical' };
    });

    // Initialize empty state visually
    initializeEmptyState();
}

// =====================================================
// CLASS/SPEC SELECTION FUNCTIONS
// =====================================================

// Handle class dropdown change
function onClassChange() {
    const classSelect = document.getElementById('classSelect');
    const specSelect = document.getElementById('specSelect');
    const selectedClass = classSelect.value;

    currentClass = selectedClass;
    currentSpec = null;

    // Reset and populate spec dropdown
    specSelect.innerHTML = '<option value="">-- Select Spec --</option>';

    if (!selectedClass) {
        specSelect.disabled = true;
        document.getElementById('saveBuildBtn').disabled = true;
        document.getElementById('characterInfoPanel').style.display = 'none';
        return;
    }

    // Find the class data
    let classData = null;
    for (const faction of ['empire', 'republic']) {
        const found = CLASSES_DATA[faction].find(c => c.id === selectedClass);
        if (found) {
            classData = found;
            break;
        }
    }

    if (classData) {
        // Populate specs
        classData.specs.forEach(spec => {
            const option = document.createElement('option');
            option.value = spec.id;
            option.textContent = `${spec.name} (${spec.role.toUpperCase()})`;
            specSelect.appendChild(option);
        });
        specSelect.disabled = false;
    }
}

// Handle spec dropdown change
function onSpecChange() {
    const specSelect = document.getElementById('specSelect');
    const selectedSpec = specSelect.value;

    if (!selectedSpec) {
        currentSpec = null;
        document.getElementById('saveBuildBtn').disabled = true;
        document.getElementById('characterInfoPanel').style.display = 'none';
        return;
    }

    currentSpec = selectedSpec;

    // Get spec config
    const specConfig = SPEC_CONFIGS[selectedSpec];
    if (!specConfig) return;

    // Update character info display
    const characterInfoPanel = document.getElementById('characterInfoPanel');
    const characterClassName = document.getElementById('characterClassName');
    const characterSpecName = document.getElementById('characterSpecName');
    const roleIcon = document.getElementById('character-role-icon');

    // Get class name
    const classSelect = document.getElementById('classSelect');
    const classOption = classSelect.options[classSelect.selectedIndex];

    characterClassName.textContent = classOption.textContent.toUpperCase();
    characterSpecName.textContent = specConfig.name.split(' - ')[1] || specConfig.name;

    // Set role icon
    const roleIconMap = {
        'dps': 'classes/dps.png',
        'tank': 'classes/tank.png',
        'healer': 'classes/heal.png'
    };
    roleIcon.src = roleIconMap[specConfig.role] || 'classes/dps.png';
    roleIcon.style.display = 'inline';

    characterInfoPanel.style.display = 'block';

    // Enable save button
    document.getElementById('saveBuildBtn').disabled = false;

    // Auto-set implants based on spec
    setImplantsForSpec(selectedSpec);

    // Update GCD options for Lightning/Telekinetics
    updateGCDOptions();

    // Update tactical for the spec
    updateTacticalFromSpec(selectedSpec);

    // Update optimize button state
    updateOptimizeButtonState();
}

// Set implants based on spec's recommended configuration
function setImplantsForSpec(specId) {
    const specConfig = SPEC_CONFIGS[specId];
    if (!specConfig || !specConfig.implants) return;

    const implant1Select = document.getElementById('implant1');
    const implant2Select = document.getElementById('implant2');

    if (implant1Select && specConfig.implants[0]) {
        implant1Select.value = specConfig.implants[0];
    }
    if (implant2Select && specConfig.implants[1]) {
        implant2Select.value = specConfig.implants[1];
    }

    // Update implant icons immediately (they are defined by spec)
    updateImplantIcons();
}

// =====================================================
// SAVED BUILDS FUNCTIONS
// =====================================================

// Save build to sidebar
function saveBuildToSidebar() {
    if (!currentSpec || !currentClass) {
        alert('Please select a class and spec first.');
        return;
    }

    const specConfig = SPEC_CONFIGS[currentSpec];
    if (!specConfig) return;

    // Create build object
    const build = {
        id: Date.now(),
        classId: currentClass,
        specId: currentSpec,
        name: specConfig.name,
        role: specConfig.role,
        gearTier: document.getElementById('gearTier').value,
        augmentTier: document.getElementById('augmentTier').value,
        stim: document.getElementById('stim').value,
        crystals: document.getElementById('crystals').value,
        implant1: document.getElementById('implant1').value,
        implant2: document.getElementById('implant2').value,
        targetGCD: document.getElementById('targetGCD')?.value || '1.4',
        guildPerk: document.getElementById('guildPerk')?.checked || false,
        tactical: currentTactical,
        tacticalImage: currentTacticalImage,
        gear: {},
        weapons: {},
        augments: { ...augmentConfig }
    };

    // Save gear selections
    GEAR_PIECES.forEach(piece => {
        build.gear[piece.id] = document.getElementById(piece.id).value;
    });

    // Save weapon selections
    WEAPON_PIECES.forEach(weapon => {
        build.weapons[weapon.id] = document.getElementById(weapon.id).value;
    });

    // Check if build already exists for this spec
    const existingIndex = savedBuilds.findIndex(b => b.specId === currentSpec);
    if (existingIndex >= 0) {
        savedBuilds[existingIndex] = build;
    } else {
        savedBuilds.push(build);
    }

    // Save to localStorage
    saveSavedBuildsToLocalStorage();

    // Update sidebar
    renderSavedBuilds();
}

// Render saved builds in sidebar
function renderSavedBuilds() {
    const container = document.getElementById('savedBuildsList');
    if (!container) return;

    if (savedBuilds.length === 0) {
        container.innerHTML = `
            <div class="empty-builds-message" style="text-align:center; color:#6AB6D2; padding: 30px 15px; font-size: 12px;">
                <div style="font-size: 32px; margin-bottom: 10px; opacity: 0.5;">📁</div>
                <div>No saved builds yet.</div>
                <div style="margin-top: 5px; color: #4a8aa8;">Select a class/spec and save your build to see it here.</div>
            </div>
        `;
        return;
    }

    // Group builds by class
    const buildsByClass = {};
    savedBuilds.forEach(build => {
        if (!buildsByClass[build.classId]) {
            buildsByClass[build.classId] = [];
        }
        buildsByClass[build.classId].push(build);
    });

    let html = '';

    for (const classId in buildsByClass) {
        // Find class data
        let classData = null;
        for (const faction of ['empire', 'republic']) {
            const found = CLASSES_DATA[faction].find(c => c.id === classId);
            if (found) {
                classData = found;
                break;
            }
        }

        if (!classData) continue;

        html += `<div class="build-group">`;
        html += `<div class="build-group-header">${classData.name}</div>`;

        buildsByClass[classId].forEach(build => {
            const classIcon = `classes/${classId}.png`;
            const roleIcon = build.role === 'tank' ? 'classes/tank.png' :
                            build.role === 'healer' ? 'classes/heal.png' : 'classes/dps.png';
            const specName = build.name.split(' - ')[1] || build.name;
            const isActive = currentSpec === build.specId;

            html += `
                <div class="build-item ${isActive ? 'active' : ''}" onclick="loadSavedBuild(${build.id})">
                    <div class="spec-icons">
                        <img src="${classIcon}" alt="${classData.name}" class="class-icon">
                        <img src="${roleIcon}" alt="${build.role}" class="role-icon">
                    </div>
                    <div class="spec-info">
                        <div class="spec-name">${specName}</div>
                    </div>
                    <button class="delete-build-btn" onclick="deleteSavedBuild(${build.id}, event)" title="Delete build" style="background:none; border:none; color:#e74c3c; cursor:pointer; padding:5px;">✕</button>
                </div>
            `;
        });

        html += `</div>`;
    }

    container.innerHTML = html;
}

// Load a saved build
function loadSavedBuild(buildId) {
    const build = savedBuilds.find(b => b.id === buildId);
    if (!build) return;

    // Set class dropdown
    const classSelect = document.getElementById('classSelect');
    classSelect.value = build.classId;
    onClassChange();

    // Set spec dropdown
    const specSelect = document.getElementById('specSelect');
    specSelect.value = build.specId;
    onSpecChange();

    // Apply all settings
    document.getElementById('gearTier').value = build.gearTier || '';
    document.getElementById('augmentTier').value = build.augmentTier || 'superior_86';
    document.getElementById('stim').value = build.stim || '';
    document.getElementById('crystals').value = build.crystals || '';
    document.getElementById('implant1').value = build.implant1 || 'critical';
    document.getElementById('implant2').value = build.implant2 || 'critical';

    const targetGCDEl = document.getElementById('targetGCD');
    const guildPerkEl = document.getElementById('guildPerk');
    if (targetGCDEl) targetGCDEl.value = build.targetGCD || '1.4';
    if (guildPerkEl) guildPerkEl.checked = build.guildPerk || false;

    // Apply tactical
    if (build.tactical && build.tacticalImage) {
        currentTactical = build.tactical;
        currentTacticalImage = build.tacticalImage;
        const tacticalSlot = document.getElementById('tactical-slot');
        if (tacticalSlot) tacticalSlot.classList.remove('slot-empty');
        const tacticalImg = document.getElementById('tactical-img');
        if (tacticalImg) tacticalImg.src = build.tacticalImage;
    }

    // Apply gear selections
    if (build.gear) {
        GEAR_PIECES.forEach(piece => {
            const stat = build.gear[piece.id];
            if (stat) {
                document.getElementById(piece.id).value = stat;
                updateGearIcon(piece.id, stat);
            }
        });
    }

    // Apply weapon selections
    if (build.weapons) {
        WEAPON_PIECES.forEach(weapon => {
            const stat = build.weapons[weapon.id];
            if (stat) {
                document.getElementById(weapon.id).value = stat;
                updateWeaponIcon(weapon.id, stat);
            }
        });
    }

    // Apply augments
    if (build.augments) {
        augmentConfig = { ...build.augments };
        AUGMENT_SLOTS.forEach(slotId => {
            const indicator = document.getElementById('aug-' + slotId);
            if (indicator && augmentConfig[slotId]) {
                indicator.classList.remove('critical', 'accuracy', 'alacrity', 'empty');
                indicator.classList.add(augmentConfig[slotId].stat);
            }
        });
    }

    // Update all displays - ensure icons are restored if gearTier exists
    if (build.gearTier) {
        updateImplantIcons();
        updateWeaponIcons();
        restoreFixedSlotImages();
    }
    updateThresholdDisplay();
    calculateWithCustomAugments();
    renderSavedBuilds();

    // Close mobile sidebar after loading build
    closeMobileSidebar();
}

// Delete a saved build
function deleteSavedBuild(buildId, event) {
    event.stopPropagation();

    if (!confirm('Delete this build?')) return;

    savedBuilds = savedBuilds.filter(b => b.id !== buildId);
    saveSavedBuildsToLocalStorage();
    renderSavedBuilds();
}

// Save builds to localStorage
function saveSavedBuildsToLocalStorage() {
    localStorage.setItem('swtor_saved_builds', JSON.stringify(savedBuilds));
}

// Load builds from localStorage
function loadSavedBuildsFromLocalStorage() {
    const saved = localStorage.getItem('swtor_saved_builds');
    if (saved) {
        savedBuilds = JSON.parse(saved);
    }
}

// Empty gear image paths mapping
const EMPTY_GEAR_IMAGES = {
    'earpiece': 'items/empty_ear.png',
    'head': 'items/empty_head.png',
    'chest': 'items/empty_chest.png',
    'gloves': 'items/empty_hands.png',
    'legs': 'items/empty_legs.png',
    'boots': 'items/empty_feet.png',
    'wrists': 'items/empty_wrists.png',
    'waist': 'items/empty_waist.png',
    'mainhand': 'items/empty_mainhand_saber.png',
    'offhand': 'items/empty_offhand_shield.png',
    'implant1': 'items/empty_implant.png',
    'implant2': 'items/empty_implant.png',
    'relic1': 'items/empty_relic.png',
    'relic2': 'items/empty_relic.png',
    'tactical': 'items/empty_tatical.png',
    'augment': 'items/empty_augment.png'
};

// Initialize page with empty/default state
function initializeEmptyState() {
    // Reset all gear to empty state (no colored borders) and set empty images
    GEAR_PIECES.forEach(piece => {
        const slot = document.getElementById(piece.id + '-slot');
        if (slot) {
            slot.className = 'gear-slot slot-empty';
        }
        const img = document.getElementById(piece.id + '-img');
        if (img && EMPTY_GEAR_IMAGES[piece.id]) {
            img.src = EMPTY_GEAR_IMAGES[piece.id];
        }
    });

    // Reset weapons to empty state and set empty images
    WEAPON_PIECES.forEach(weapon => {
        const slot = document.getElementById(weapon.id + '-slot');
        if (slot) {
            slot.className = 'gear-slot slot-empty';
        }
        const img = document.getElementById(weapon.id + '-img');
        if (img && EMPTY_GEAR_IMAGES[weapon.id]) {
            img.src = EMPTY_GEAR_IMAGES[weapon.id];
        }
    });

    // Reset implants to empty state and set empty images
    ['implant1', 'implant2'].forEach(id => {
        const slot = document.getElementById(id + '-slot');
        if (slot) {
            slot.className = 'gear-slot slot-empty';
        }
        const img = document.getElementById(id + '-img');
        if (img && EMPTY_GEAR_IMAGES[id]) {
            img.src = EMPTY_GEAR_IMAGES[id];
        }
    });

    // Reset fixed slots (wrists, waist, relics) to empty images
    ['wrists', 'waist', 'relic1', 'relic2'].forEach(id => {
        const slot = document.getElementById(id + '-slot');
        if (slot) {
            slot.className = 'gear-slot slot-empty fixed';
        }
        const img = document.getElementById(id + '-img');
        if (img && EMPTY_GEAR_IMAGES[id]) {
            img.src = EMPTY_GEAR_IMAGES[id];
        }
    });

    // Reset tactical slot to empty
    const tacticalSlot = document.getElementById('tactical-slot');
    if (tacticalSlot) {
        tacticalSlot.className = 'gear-slot tactical-slot slot-empty';
    }
    const tacticalImg = document.getElementById('tactical-img');
    if (tacticalImg) {
        tacticalImg.src = EMPTY_GEAR_IMAGES['tactical'];
    }

    // Reset augment indicators to neutral (no color, empty background)
    AUGMENT_SLOTS.forEach(slotId => {
        const indicator = document.getElementById('aug-' + slotId);
        if (indicator) {
            indicator.classList.remove('critical', 'accuracy', 'alacrity');
            indicator.classList.add('empty');
        }
    });

    // Clear stats display
    document.getElementById('criticalValue').textContent = '0';
    document.getElementById('accuracyValue').textContent = '0 (100.00%)';
    document.getElementById('alacrityValue').textContent = '0 (0.00%)';

    // Clear augment counts
    document.getElementById('critAugments').textContent = '0';
    document.getElementById('accAugments').textContent = '0';
    document.getElementById('alaAugments').textContent = '0';

    // Clear gear distribution
    const critGear = document.getElementById('critGearCount');
    const accGear = document.getElementById('accGearCount');
    const alaGear = document.getElementById('alaGearCount');
    if (critGear) critGear.textContent = '0';
    if (accGear) accGear.textContent = '0';
    if (alaGear) alaGear.textContent = '0';

    // Clear Item Rating display
    const ratingEl = document.querySelector('.item-rating-value');
    if (ratingEl) {
        ratingEl.textContent = '--';
    }

    // Clear breakdown table
    const tbody = document.getElementById('breakdownTable');
    if (tbody) {
        tbody.innerHTML = '<tr><td colspan="4" style="text-align:center;color:#666;">Select a spec or click Optimize Build</td></tr>';
    }

    // Hide suggestions panel
    const suggestionsPanel = document.getElementById('suggestionsPanel');
    if (suggestionsPanel) {
        suggestionsPanel.style.display = 'none';
    }

    // Reset Character Stats to empty state
    resetCalculatedStatsDisplay();

    // Update threshold display
    updateThresholdDisplay();
}

// Reset calculated stats display to empty/default values
function resetCalculatedStatsDisplay() {
    const statIds = [
        'calcWeaponDamage', 'calcBonusDamageMR', 'calcAccuracyPercent',
        'calcCritChance', 'calcCritMultiplier', 'calcBonusDamageFT',
        'calcBonusHealing', 'calcAlacrityPercent', 'calcHealth',
        'calcMastery', 'calcEndurance', 'calcPower',
        'calcCriticalRating', 'calcAlacrityRating', 'calcAccuracyRating'
    ];

    statIds.forEach(id => {
        const el = document.getElementById(id);
        if (el) {
            if (id === 'calcWeaponDamage') {
                el.textContent = '-- - --';
            } else if (id.includes('Percent') || id === 'calcCritChance' || id === 'calcCritMultiplier') {
                el.textContent = '--%';
            } else {
                el.textContent = '--';
            }
        }
    });
}

// =====================================================
// MOBILE SIDEBAR FUNCTIONS
// =====================================================

function toggleMobileSidebar() {
    const sidebar = document.querySelector('.sidebar');
    const overlay = document.querySelector('.sidebar-overlay');

    sidebar.classList.toggle('open');
    overlay.classList.toggle('active');
}

function closeMobileSidebar() {
    const sidebar = document.querySelector('.sidebar');
    const overlay = document.querySelector('.sidebar-overlay');

    sidebar.classList.remove('open');
    overlay.classList.remove('active');
}

function openMobileSidebar() {
    const sidebar = document.querySelector('.sidebar');
    const overlay = document.querySelector('.sidebar-overlay');

    sidebar.classList.add('open');
    overlay.classList.add('active');
}

// ===== CHARACTER SYNC FUNCTIONS =====
let currentCharacterId = null;

function renderCharacterSelector() {
    const selector = document.getElementById('characterSelector');
    if (!selector) return;

    const chars = JSON.parse(localStorage.getItem('swtor_characters') || '[]');

    // Group by server
    const byServer = {};
    chars.forEach(char => {
        if (!byServer[char.server]) byServer[char.server] = [];
        byServer[char.server].push(char);
    });

    let html = '<option value="">-- Select Character --</option>';

    Object.entries(byServer).forEach(([serverId, serverChars]) => {
        const serverName = serverId.split('-').map(w => w.charAt(0).toUpperCase() + w.slice(1)).join(' ');
        html += `<optgroup label="${serverName}">`;
        serverChars.forEach(char => {
            const selected = char.id === currentCharacterId ? 'selected' : '';
            html += `<option value="${char.id}" ${selected}>${char.name}</option>`;
        });
        html += '</optgroup>';
    });

    selector.innerHTML = html;
    updateSaveButton();
}

function onCharacterSelect(charId) {
    if (!charId) {
        currentCharacterId = null;
        updateSaveButton();
        updateCurrentCharInfo();
        return;
    }

    currentCharacterId = charId;
    const chars = JSON.parse(localStorage.getItem('swtor_characters') || '[]');
    const char = chars.find(c => c.id === charId);

    if (char) {
        // If character has a build, load it
        if (char.build) {
            applyBuildToCalculator(char.build);
        }

        // If character has combat style, select the class/spec
        if (char.combatStyles?.[0]) {
            const style = char.combatStyles[0];
            const classSelect = document.getElementById('classSelect');
            if (classSelect && style.class) {
                classSelect.value = style.class;
                onClassChange();

                // Wait for spec options to populate
                setTimeout(() => {
                    const specSelect = document.getElementById('specSelect');
                    if (specSelect && style.spec) {
                        // Try to find matching spec
                        const specId = `${style.class}-${style.spec.toLowerCase().replace(/\s+/g, '')}`;
                        const options = Array.from(specSelect.options);
                        const match = options.find(o => o.value.toLowerCase().includes(style.spec.toLowerCase().replace(/\s+/g, '')));
                        if (match) {
                            specSelect.value = match.value;
                            onSpecChange();
                        }
                    }
                }, 100);
            }
        }
    }

    updateSaveButton();
    updateCurrentCharInfo();
}

function applyBuildToCalculator(build) {
    // Apply configuration values
    const setValue = (id, value) => {
        const el = document.getElementById(id);
        if (el && value) el.value = value;
    };

    setValue('gearTier', build.gearTier);
    setValue('augmentTier', build.augmentTier);
    setValue('stim', build.stim);
    setValue('crystals', build.crystals);
    setValue('implantTier', build.implantTier);
    setValue('implant1', build.implant1);
    setValue('implant2', build.implant2);
    setValue('targetGCD', build.targetGCD);

    const guildPerk = document.getElementById('guildPerk');
    if (guildPerk && build.guildPerk !== undefined) {
        guildPerk.checked = build.guildPerk;
    }

    // Apply gear slot values
    if (build.gear) {
        Object.entries(build.gear).forEach(([slot, stat]) => {
            setValue(slot, stat);
        });
    }

    // Apply weapon values
    if (build.weapons) {
        Object.entries(build.weapons).forEach(([slot, stat]) => {
            setValue(slot, stat);
        });
    }

    // Apply augments
    if (build.augments && typeof augmentConfig !== 'undefined') {
        Object.assign(augmentConfig, build.augments);
        updateAllAugmentIndicators();
    }

    // Recalculate
    if (typeof applyOptimalBuild === 'function') {
        setTimeout(() => applyOptimalBuild(), 150);
    }
}

function updateAllAugmentIndicators() {
    if (typeof augmentConfig === 'undefined') return;

    Object.entries(augmentConfig).forEach(([slot, config]) => {
        const indicator = document.getElementById(`aug-${slot}`);
        if (indicator) {
            indicator.className = `augment-indicator ${config.stat || 'empty'}`;
        }
    });
}

function saveToCharacter() {
    if (!currentCharacterId) {
        alert('Please select a character first.');
        return;
    }

    const chars = JSON.parse(localStorage.getItem('swtor_characters') || '[]');
    const charIndex = chars.findIndex(c => c.id === currentCharacterId);

    if (charIndex === -1) {
        alert('Character not found.');
        return;
    }

    // Collect current build state
    const getValue = (id) => {
        const el = document.getElementById(id);
        return el ? el.value : '';
    };

    const build = {
        gearTier: getValue('gearTier'),
        augmentTier: getValue('augmentTier'),
        stim: getValue('stim'),
        crystals: getValue('crystals'),
        implantTier: getValue('implantTier'),
        implant1: getValue('implant1'),
        implant2: getValue('implant2'),
        targetGCD: getValue('targetGCD'),
        guildPerk: document.getElementById('guildPerk')?.checked || false,
        tactical: typeof currentTactical !== 'undefined' ? currentTactical : '',
        tacticalImage: typeof currentTacticalImage !== 'undefined' ? currentTacticalImage : '',
        gear: {},
        weapons: {},
        augments: typeof augmentConfig !== 'undefined' ? { ...augmentConfig } : {},
        itemRating: parseInt(document.querySelector('.item-rating-value')?.textContent) || 0,
        stats: {
            critical: parseInt(document.getElementById('criticalValue')?.textContent) || 0,
            accuracy: parseInt(document.getElementById('accuracyValue')?.textContent) || 0,
            alacrity: parseInt(document.getElementById('alacrityValue')?.textContent) || 0
        }
    };

    // Collect gear slots
    ['earpiece', 'head', 'chest', 'gloves', 'legs', 'boots'].forEach(slot => {
        build.gear[slot] = getValue(slot);
    });

    // Collect weapon slots
    ['mainhand', 'offhand'].forEach(slot => {
        build.weapons[slot] = getValue(slot);
    });

    // Save to character
    chars[charIndex].build = build;
    localStorage.setItem('swtor_characters', JSON.stringify(chars));

    // Show success feedback
    const charName = chars[charIndex].name;
    alert(`Build saved to ${charName}!`);

    updateCurrentCharInfo();
}

function updateSaveButton() {
    const btn = document.getElementById('saveToCharBtn');
    if (btn) {
        btn.disabled = !currentCharacterId;
    }
}

function updateCurrentCharInfo() {
    const info = document.getElementById('currentCharInfo');
    if (!info) return;

    if (currentCharacterId) {
        const chars = JSON.parse(localStorage.getItem('swtor_characters') || '[]');
        const char = chars.find(c => c.id === currentCharacterId);
        if (char) {
            info.textContent = `Linked: ${char.name}`;
            info.classList.add('active');
            return;
        }
    }

    info.classList.remove('active');
    info.textContent = '';
}

function loadCharacterFromStorage() {
    const charId = localStorage.getItem('swtor_load_character');
    if (charId) {
        localStorage.removeItem('swtor_load_character');

        // Set the character and load their build
        currentCharacterId = charId;

        const chars = JSON.parse(localStorage.getItem('swtor_characters') || '[]');
        const char = chars.find(c => c.id === charId);

        if (char) {
            // Update selector
            renderCharacterSelector();

            // Load build if exists
            if (char.build) {
                setTimeout(() => applyBuildToCalculator(char.build), 200);
            }

            // Select class/spec if available
            if (char.combatStyles?.[0]) {
                const style = char.combatStyles[0];
                setTimeout(() => {
                    const classSelect = document.getElementById('classSelect');
                    if (classSelect && style.class) {
                        classSelect.value = style.class;
                        onClassChange();

                        setTimeout(() => {
                            const specSelect = document.getElementById('specSelect');
                            if (specSelect && style.spec) {
                                const options = Array.from(specSelect.options);
                                const match = options.find(o =>
                                    o.value.toLowerCase().includes(style.spec.toLowerCase().replace(/\s+/g, ''))
                                );
                                if (match) {
                                    specSelect.value = match.value;
                                    onSpecChange();
                                }
                            }
                        }, 150);
                    }
                }, 100);
            }

            updateSaveButton();
            updateCurrentCharInfo();
        }
    }
}

// ============================================
// STIM SELECTION (Icon-based)
// ============================================

const STIM_DATA = {
    'fortitude': {
        name: 'Advanced Kyrprax Fortitude Stim MK-2',
        rating: 296,
        stats: '+109 Endurance\n+264 Defense Rating',
        color: '#3498db'
    },
    'accuracy_critical': {
        name: 'Advanced Kyrprax Proficient Stim MK-2',
        rating: 296,
        stats: '+109 Critical Rating\n+264 Accuracy Rating',
        color: '#f1c40f'
    },
    'mastery_power': {
        name: 'Advanced Kyrprax Versatile Stim MK-2',
        rating: 296,
        stats: '+109 Mastery\n+264 Power',
        color: '#e74c3c'
    }
};

function selectStim(element) {
    const stimType = element.getAttribute('data-stim');
    const hiddenInput = document.getElementById('stim');
    const allStimIcons = document.querySelectorAll('.stim-icon');

    // If clicking the same stim, deselect it
    if (element.classList.contains('selected')) {
        element.classList.remove('selected');
        if (hiddenInput) hiddenInput.value = '';
    } else {
        // Deselect all stims
        allStimIcons.forEach(icon => icon.classList.remove('selected'));
        // Select this one
        element.classList.add('selected');
        if (hiddenInput) hiddenInput.value = stimType;
    }

    // Trigger recalculation
    if (typeof calculateAugments === 'function') {
        calculateAugments();
    }
    if (typeof calculateCharplannerStats === 'function') {
        calculateCharplannerStats();
    }
}

function showStimTooltip(event, element) {
    const stimType = element.getAttribute('data-stim');
    const data = STIM_DATA[stimType];
    if (!data) return;

    const tooltip = document.getElementById('stimTooltip');
    if (!tooltip) return;

    document.getElementById('stimTooltipName').textContent = data.name;
    document.getElementById('stimTooltipName').style.color = data.color;
    document.getElementById('stimTooltipRating').textContent = 'Item Rating ' + data.rating;
    document.getElementById('stimTooltipStats').innerHTML = data.stats.replace(/\n/g, '<br>');

    tooltip.style.display = 'block';
    tooltip.style.left = (event.clientX + 15) + 'px';
    tooltip.style.top = (event.clientY + 10) + 'px';
}

function hideStimTooltip() {
    const tooltip = document.getElementById('stimTooltip');
    if (tooltip) {
        tooltip.style.display = 'none';
    }
}

// ============================================
// HEADER DROPDOWN TOGGLES
// ============================================

function toggleHeaderDropdown(event, dropdownId) {
    const dropdown = document.getElementById(dropdownId);
    if (!dropdown) return;

    // Close other dropdowns
    document.querySelectorAll('.header-dropdown.expanded').forEach(d => {
        if (d.id !== dropdownId) {
            d.classList.remove('expanded');
        }
    });

    // Toggle this dropdown
    dropdown.classList.toggle('expanded');
}

// Close dropdowns when clicking outside
document.addEventListener('click', function(event) {
    if (!event.target.closest('.header-dropdown')) {
        document.querySelectorAll('.header-dropdown.expanded').forEach(d => {
            d.classList.remove('expanded');
        });
    }
});

// ============================================
// Initialize on DOM ready
// ============================================

// Update Optimize Build button state based on gear rating and augment tier selection
function updateOptimizeButtonState() {
    const gearTier = document.getElementById('gearTier').value;
    const augmentTier = document.getElementById('augmentTier').value;
    const specSelect = document.getElementById('specSelect').value;
    const optimizeBtn = document.getElementById('optimizeBtn');

    if (optimizeBtn) {
        // Enable only if spec is selected and both gear rating and augment tier are selected
        optimizeBtn.disabled = !specSelect || !gearTier || !augmentTier;
    }
}

document.addEventListener('DOMContentLoaded', function() {
    initAugmentConfig();
    loadSavedBuildsFromLocalStorage();
    loadSpecBuildsFromLocalStorage();

    // Hide role icon initially
    const roleIcon = document.getElementById('character-role-icon');
    if (roleIcon) {
        roleIcon.style.display = 'none';
    }

    // Initialize with empty state - no build calculated
    initializeEmptyState();

    // Initialize buffs system
    initializeBuffs();

    // Initialize optimize button state
    updateOptimizeButtonState();

    // Add listeners to update optimize button state when configuration changes
    const configFields = ['gearTier', 'augmentTier', 'specSelect'];
    configFields.forEach(fieldId => {
        const field = document.getElementById(fieldId);
        if (field) {
            field.addEventListener('change', updateOptimizeButtonState);
        }
    });

    // Add listeners to update thresholds when settings change
    const thresholdFields = [
        'targetGCD', 'guildPerk', 'lagCompensation', 'accuracyTarget',
        'berserkBuff', 'polarityShiftBuff', 'alacrityAdrenal', 'fatesealerRelic'
    ];
    thresholdFields.forEach(fieldId => {
        const field = document.getElementById(fieldId);
        if (field) {
            field.addEventListener('change', function() {
                updateThresholdDisplay();
                calculateStats();
            });
        }
    });

    // Render saved builds in sidebar
    renderSavedBuilds();

    // Character sync: populate selector and check for incoming character
    renderCharacterSelector();
    loadCharacterFromStorage();
});

// ============================================
// IMPORT/EXPORT SYSTEM
// ============================================

// Build version for compatibility
const BUILD_EXPORT_VERSION = 1;

// Show Export Modal
function showExportModal() {
    const modal = document.getElementById('importExportModal');
    const header = document.getElementById('importExportModalHeader');
    const label = document.getElementById('importExportLabel');
    const info = document.getElementById('importExportInfo');
    const textarea = document.getElementById('importExportCode');
    const copyBtn = document.getElementById('copyExportBtn');
    const importBtn = document.getElementById('importBuildBtn');
    const message = document.getElementById('importExportMessage');

    header.textContent = 'Export Build';
    label.textContent = 'Build Code:';

    // Check if LZString is loaded
    if (typeof LZString === 'undefined') {
        info.innerHTML = '<span style="color:#ffa500">Warning: Compression library not loaded. Using fallback encoding.</span><br>Copy this code to share your build.';
    } else {
        info.textContent = 'Copy this code to share your build with others. They can use "Import" to load it.';
    }

    copyBtn.style.display = '';
    importBtn.style.display = 'none';
    message.innerHTML = '';

    // Generate export code
    const exportCode = generateExportCode();
    textarea.value = exportCode;
    textarea.readOnly = true;

    modal.style.display = 'flex';
}

// Show Import Modal
function showImportModal() {
    const modal = document.getElementById('importExportModal');
    const header = document.getElementById('importExportModalHeader');
    const label = document.getElementById('importExportLabel');
    const info = document.getElementById('importExportInfo');
    const textarea = document.getElementById('importExportCode');
    const copyBtn = document.getElementById('copyExportBtn');
    const importBtn = document.getElementById('importBuildBtn');
    const message = document.getElementById('importExportMessage');

    header.textContent = 'Import Build';
    label.textContent = 'Paste Build Code:';
    info.textContent = 'Paste a build code here to load that build configuration.';
    copyBtn.style.display = 'none';
    importBtn.style.display = '';
    message.innerHTML = '';

    textarea.value = '';
    textarea.readOnly = false;
    textarea.placeholder = 'Paste build code here...';

    modal.style.display = 'flex';
    textarea.focus();
}

// Hide Import/Export Modal
function hideImportExportModal() {
    const modal = document.getElementById('importExportModal');
    modal.style.display = 'none';
}

// Copy export code to clipboard
function copyExportCode() {
    const textarea = document.getElementById('importExportCode');
    const message = document.getElementById('importExportMessage');

    textarea.select();
    textarea.setSelectionRange(0, 99999); // For mobile

    try {
        navigator.clipboard.writeText(textarea.value).then(() => {
            message.innerHTML = '<div class="modal-success">Code copied to clipboard!</div>';
            setTimeout(() => {
                message.innerHTML = '';
            }, 2000);
        });
    } catch (err) {
        // Fallback for older browsers
        document.execCommand('copy');
        message.innerHTML = '<div class="modal-success">Code copied to clipboard!</div>';
        setTimeout(() => {
            message.innerHTML = '';
        }, 2000);
    }
}

// Generate export code from current build state
function generateExportCode() {
    const buildData = {
        v: BUILD_EXPORT_VERSION,
        // Spec
        spec: currentSpec || '',
        // Gear configuration
        gearTier: document.getElementById('gearTier')?.value || '344',
        implantTier: document.getElementById('implantTier')?.value || '344',
        augmentTier: document.getElementById('augmentTier')?.value || 'superior_86',
        // Consumables
        stim: document.getElementById('stim')?.value || 'none',
        crystals: document.getElementById('crystals')?.value || 'none',
        // Implants
        implant1: document.getElementById('implant1')?.value || '',
        implant2: document.getElementById('implant2')?.value || '',
        // Target GCD and Guild Perk
        targetGCD: document.getElementById('targetGCD')?.value || '1.4',
        guildPerk: document.getElementById('guildPerk')?.checked || false,
        // Gear pieces (tertiary stats)
        gear: {},
        // Weapons (tertiary stats)
        weapons: {},
        // Augment configuration
        augments: { ...augmentConfig },
        // Datacron buffs
        datacrons: {},
        // Class buffs
        classBuffs: {},
        // Companion buffs
        companionBuffs: {},
        // Tactical
        tactical: currentTactical || '',
        tacticalImage: currentTacticalImage || ''
    };

    // Collect gear piece tertiary stats (only if slot is not empty)
    GEAR_PIECES.forEach(piece => {
        const slot = document.getElementById(piece.id + '-slot');
        const select = document.getElementById(piece.id);
        // Only export if the slot is actually configured (not empty)
        if (select && slot && !slot.classList.contains('slot-empty')) {
            buildData.gear[piece.id] = select.value;
        }
    });

    // Collect weapon tertiary stats (only if slot is not empty)
    WEAPON_PIECES.forEach(weapon => {
        const slot = document.getElementById(weapon.id + '-slot');
        const select = document.getElementById(weapon.id);
        // Only export if the slot is actually configured (not empty)
        if (select && slot && !slot.classList.contains('slot-empty')) {
            buildData.weapons[weapon.id] = select.value;
        }
    });

    // Collect datacron buffs
    for (const id of Object.keys(DATACRON_BUFFS)) {
        const checkbox = document.getElementById(`datacron_${id}`);
        if (checkbox) {
            buildData.datacrons[id] = checkbox.checked;
        }
    }

    // Collect class buffs
    for (const id of Object.keys(CLASS_BUFFS)) {
        const checkbox = document.getElementById(`classBuff_${id}`);
        if (checkbox) {
            buildData.classBuffs[id] = checkbox.checked;
        }
    }

    // Collect companion buffs
    for (const id of Object.keys(COMPANION_BUFFS)) {
        const checkbox = document.getElementById(`companionBuff_${id}`);
        if (checkbox) {
            buildData.companionBuffs[id] = checkbox.checked;
        }
    }

    // Convert to JSON and compress
    const jsonString = JSON.stringify(buildData);

    // Use LZString if available (compressToBase64 like charplanner)
    if (typeof LZString !== 'undefined') {
        return LZString.compressToBase64(jsonString);
    } else {
        // Fallback to simple base64 encoding
        return btoa(unescape(encodeURIComponent(jsonString)));
    }
}

// Import build from code
function importBuildFromCode() {
    const textarea = document.getElementById('importExportCode');
    const message = document.getElementById('importExportMessage');
    const code = textarea.value.trim();

    if (!code) {
        message.innerHTML = '<div class="modal-error">Please paste a build code.</div>';
        return;
    }

    console.log('=== Import Debug ===');
    console.log('Code length:', code.length);
    console.log('LZString available:', typeof LZString !== 'undefined');

    try {
        let jsonString = null;

        // Try LZString decompression first (primary method)
        if (typeof LZString !== 'undefined') {
            try {
                jsonString = LZString.decompressFromBase64(code);
                console.log('LZString result:', jsonString ? 'Success (length: ' + jsonString.length + ')' : 'null/empty');
            } catch (e) {
                console.log('LZString decompression error:', e);
            }
        }

        // Fallback: try standard base64 decoding
        if (!jsonString) {
            try {
                jsonString = decodeURIComponent(escape(atob(code)));
                console.log('Base64 result:', jsonString ? 'Success' : 'null/empty');
            } catch (e) {
                console.log('Base64 decoding error:', e);
            }
        }

        // If still no result, show error
        if (!jsonString) {
            message.innerHTML = '<div class="modal-error">Could not decode build code. Check console for details.</div>';
            return;
        }

        console.log('Decoded JSON preview:', jsonString.substring(0, 100) + '...');

        const buildData = JSON.parse(jsonString);
        console.log('Parsed buildData:', buildData);

        // Validate build data
        if (!buildData || typeof buildData !== 'object') {
            throw new Error('Invalid build data structure');
        }

        // Apply the build
        applyImportedBuild(buildData);

        message.innerHTML = '<div class="modal-success">Build imported successfully!</div>';
        setTimeout(() => {
            hideImportExportModal();
        }, 1000);

    } catch (error) {
        console.error('Import error:', error);
        message.innerHTML = '<div class="modal-error">Error: ' + error.message + '</div>';
    }
}

// Apply imported build data
function applyImportedBuild(buildData) {
    // Apply spec if present
    if (buildData.spec) {
        currentSpec = buildData.spec;
        const specConfig = SPEC_CONFIGS[buildData.spec];
        if (specConfig) {
            // Update character display
            const className = document.querySelector('.character-name') || document.getElementById('characterClassName');
            const specName = document.querySelector('.character-class') || document.getElementById('characterSpecName');
            if (className) className.textContent = specConfig.name.split(' - ')[0].toUpperCase();
            if (specName) specName.textContent = specConfig.name.split(' - ')[1];

            // Update role icon
            const roleIcon = document.getElementById('character-role-icon');
            if (roleIcon) {
                const roleIconMap = {
                    'dps': 'classes/dps.png',
                    'tank': 'classes/tank.png',
                    'healer': 'classes/heal.png'
                };
                roleIcon.src = roleIconMap[specConfig.role] || 'classes/dps.png';
                roleIcon.style.display = 'inline';
            }

            // Show character info panel
            const charInfo = document.getElementById('characterInfoPanel');
            if (charInfo) charInfo.style.display = '';

            // Clear active spec selection
            document.querySelectorAll('.spec-item.active').forEach(item => {
                item.classList.remove('active');
            });
        }
    }

    // Apply gear tier
    if (buildData.gearTier) {
        const gearTier = document.getElementById('gearTier');
        if (gearTier) gearTier.value = buildData.gearTier;
    }

    // Apply implant tier
    if (buildData.implantTier) {
        const implantTier = document.getElementById('implantTier');
        if (implantTier) implantTier.value = buildData.implantTier;
    }

    // Apply augment tier
    if (buildData.augmentTier) {
        const augmentTier = document.getElementById('augmentTier');
        if (augmentTier) augmentTier.value = buildData.augmentTier;
    }

    // Apply stim
    if (buildData.stim) {
        const stim = document.getElementById('stim');
        if (stim) stim.value = buildData.stim;
    }

    // Apply crystals
    if (buildData.crystals) {
        const crystals = document.getElementById('crystals');
        if (crystals) crystals.value = buildData.crystals;
    }

    // Apply implants
    if (buildData.implant1) {
        const implant1 = document.getElementById('implant1');
        if (implant1) implant1.value = buildData.implant1;
    }
    if (buildData.implant2) {
        const implant2 = document.getElementById('implant2');
        if (implant2) implant2.value = buildData.implant2;
    }

    // Apply target GCD
    if (buildData.targetGCD) {
        const targetGCD = document.getElementById('targetGCD');
        if (targetGCD) targetGCD.value = buildData.targetGCD;
    }

    // Apply guild perk
    if (buildData.guildPerk !== undefined) {
        const guildPerk = document.getElementById('guildPerk');
        if (guildPerk) guildPerk.checked = buildData.guildPerk;
    }

    // Apply gear piece tertiary stats
    if (buildData.gear) {
        GEAR_PIECES.forEach(piece => {
            if (buildData.gear[piece.id]) {
                const select = document.getElementById(piece.id);
                if (select) {
                    select.value = buildData.gear[piece.id];
                    updateGearIcon(piece.id, buildData.gear[piece.id]);
                }
            }
        });
    }

    // Apply weapon tertiary stats
    if (buildData.weapons) {
        WEAPON_PIECES.forEach(weapon => {
            if (buildData.weapons[weapon.id]) {
                const select = document.getElementById(weapon.id);
                if (select) {
                    select.value = buildData.weapons[weapon.id];
                    updateWeaponIcon(weapon.id, buildData.weapons[weapon.id]);
                }
            }
        });
    }

    // Apply augment config
    if (buildData.augments) {
        augmentConfig = { ...buildData.augments };
        AUGMENT_SLOTS.forEach(slotId => {
            const indicator = document.getElementById('aug-' + slotId);
            if (indicator && augmentConfig[slotId]) {
                indicator.classList.remove('critical', 'accuracy', 'alacrity', 'shield', 'absorb', 'empty');
                indicator.classList.add(augmentConfig[slotId].stat);
            }
        });
    }

    // Apply datacron buffs
    if (buildData.datacrons) {
        for (const [id, checked] of Object.entries(buildData.datacrons)) {
            const checkbox = document.getElementById(`datacron_${id}`);
            if (checkbox) checkbox.checked = checked;
        }
    }

    // Apply class buffs
    if (buildData.classBuffs) {
        for (const [id, checked] of Object.entries(buildData.classBuffs)) {
            const checkbox = document.getElementById(`classBuff_${id}`);
            if (checkbox) checkbox.checked = checked;
        }
    }

    // Apply companion buffs
    if (buildData.companionBuffs) {
        for (const [id, checked] of Object.entries(buildData.companionBuffs)) {
            const checkbox = document.getElementById(`companionBuff_${id}`);
            if (checkbox) checkbox.checked = checked;
        }
    }

    // Apply tactical
    if (buildData.tactical && buildData.tacticalImage) {
        currentTactical = buildData.tactical;
        currentTacticalImage = buildData.tacticalImage;
        const tacticalSlot = document.getElementById('tactical-slot');
        if (tacticalSlot) {
            tacticalSlot.classList.remove('slot-empty');
        }
        const tacticalImg = document.getElementById('tactical-img');
        if (tacticalImg) {
            tacticalImg.src = buildData.tacticalImage;
        }
    }

    // Update all displays
    updateImplantIcons();
    updateWeaponIcons();
    restoreFixedSlotImages(); // Restore wrists, waist, relics images
    updateThresholdDisplay();
    updateBuffsDisplay();
    calculateWithCustomAugments();
    updateSpecSaveButton();
    updateOptimizeButtonState();
}
