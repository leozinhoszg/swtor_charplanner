// ============================================
// SWTOR GEAR DATABASE - 7.0+
// ============================================
// Base de dados de itens para o modo Charplanner
// Dados extraídos do Jedipedia

// ============================================
// GEAR SOURCES (Fontes de Conteúdo)
// ============================================
const GEAR_SOURCES = {
    'thyrsian': {
        name: 'Thyrsian',
        fullName: 'Thyrsian (PVP)',
        content: 'PVP',
        ratingRange: [322, 336],
        rarities: {
            322: 'prototype',  // Blue
            324: 'artifact',   // Purple
            326: 'artifact',
            328: 'artifact',
            330: 'artifact',
            332: 'artifact',
            334: 'artifact',
            336: 'artifact'
        }
    },
    'noble_decurion': {
        name: 'Noble Decurion',
        fullName: 'Noble Decurion (Conquest/Solo)',
        content: 'Conquest',
        ratingRange: [324, 340],
        rarities: {
            324: 'premium',  // Green
            326: 'premium',
            328: 'premium',
            330: 'premium',
            332: 'premium',
            334: 'premium',
            336: 'premium',
            338: 'premium',
            340: 'premium'
        }
    },
    'elite_decurion': {
        name: 'Elite Decurion',
        fullName: 'Elite Decurion (Veteran Flashpoints)',
        content: 'Veteran FPs',
        ratingRange: [324, 340],
        rarities: {
            324: 'premium',
            326: 'premium',
            328: 'premium',
            330: 'premium',
            332: 'premium',
            334: 'premium',
            336: 'premium',
            338: 'premium',
            340: 'premium'
        }
    },
    'supreme_decurion': {
        name: 'Supreme Decurion',
        fullName: 'Supreme Decurion (Master Flashpoints)',
        content: 'Master FPs',
        ratingRange: [324, 340],
        rarities: {
            324: 'prototype',
            326: 'prototype',
            328: 'prototype',
            330: 'prototype',
            332: 'prototype',
            334: 'prototype',
            336: 'prototype',
            338: 'prototype',
            340: 'prototype'
        }
    },
    'tionese': {
        name: 'Tionese',
        fullName: 'Tionese (Story Operations)',
        content: 'Story Ops',
        ratingRange: [324, 340],
        rarities: {
            324: 'premium',
            326: 'premium',
            328: 'premium',
            330: 'premium',
            332: 'premium',
            334: 'premium',
            336: 'premium',
            338: 'premium',
            340: 'premium'
        }
    },
    'columi': {
        name: 'Columi',
        fullName: 'Columi (Veteran Operations)',
        content: 'Veteran Ops',
        ratingRange: [324, 340],
        rarities: {
            324: 'prototype',
            326: 'prototype',
            328: 'prototype',
            330: 'prototype',
            332: 'prototype',
            334: 'prototype',
            336: 'prototype',
            338: 'prototype',
            340: 'prototype'
        }
    },
    'rakata': {
        name: 'Rakata',
        fullName: 'Rakata (Master Operations)',
        content: 'Master Ops',
        ratingRange: [324, 344],
        rarities: {
            324: 'artifact',
            326: 'artifact',
            328: 'artifact',
            330: 'artifact',
            332: 'artifact',
            334: 'artifact',
            336: 'artifact',
            338: 'artifact',
            340: 'artifact',
            342: 'artifact',
            344: 'artifact'
        }
    },
    'hazardous': {
        name: 'Hazardous',
        fullName: 'Hazardous (Story R4)',
        content: 'Story R4',
        ratingRange: [328, 340],
        rarities: {
            328: 'prototype',
            330: 'prototype',
            332: 'prototype',
            334: 'prototype',
            336: 'prototype',
            338: 'prototype',
            340: 'prototype'
        }
    },
    'virulent': {
        name: 'Virulent',
        fullName: 'Virulent (Veteran R4)',
        content: 'Veteran R4',
        ratingRange: [340, 340],
        rarities: {
            340: 'artifact'
        }
    }
};

// ============================================
// RARITY COLORS (for UI display)
// ============================================
const RARITY_COLORS = {
    'premium': '#2ecc71',     // Green
    'prototype': '#3498db',   // Blue
    'artifact': '#9b59b6',    // Purple
    'legendary': '#f1c40f'    // Gold/Yellow
};

const RARITY_NAMES = {
    'premium': 'Premium',
    'prototype': 'Prototype',
    'artifact': 'Artifact',
    'legendary': 'Legendary'
};

// ============================================
// SLOT DEFINITIONS
// ============================================
const GEAR_SLOTS = {
    // Armor
    'head': { name: 'Head', type: 'armor', armorType: 'primary' },
    'chest': { name: 'Chest', type: 'armor', armorType: 'primary' },
    'legs': { name: 'Legs', type: 'armor', armorType: 'primary' },
    'gloves': { name: 'Hands', type: 'armor', armorType: 'secondary' },
    'boots': { name: 'Feet', type: 'armor', armorType: 'secondary' },
    'wrists': { name: 'Wrists', type: 'armor', armorType: 'secondary' },
    'waist': { name: 'Waist', type: 'armor', armorType: 'secondary' },

    // Accessories
    'earpiece': { name: 'Earpiece', type: 'accessory' },
    'implant1': { name: 'Implant', type: 'implant' },
    'implant2': { name: 'Implant', type: 'implant' },
    'relic1': { name: 'Relic', type: 'relic' },
    'relic2': { name: 'Relic', type: 'relic' },

    // Weapons
    'mainhand': { name: 'Main Hand', type: 'weapon' },
    'offhand': { name: 'Off Hand', type: 'weapon' }
};

// ============================================
// WEAPON TYPES BY CLASS
// ============================================
const WEAPON_TYPES = {
    mainhand: {
        'saber': { name: 'Lightsaber', classes: ['juggernaut', 'marauder', 'assassin', 'sorcerer', 'guardian', 'sentinel', 'shadow', 'sage'] },
        'staff': { name: 'Saberstaff', classes: ['assassin', 'shadow'] },
        'pistol': { name: 'Blaster Pistol', classes: ['mercenary', 'powertech', 'operative', 'scoundrel', 'commando', 'vanguard'] },
        'rifle': { name: 'Blaster Rifle', classes: ['mercenary', 'powertech', 'vanguard', 'commando'] },
        'cannon': { name: 'Assault Cannon', classes: ['mercenary', 'commando'] },
        'sniper': { name: 'Sniper Rifle', classes: ['sniper', 'gunslinger'] },
        'shotgun': { name: 'Shotgun', classes: ['scoundrel', 'operative'] }
    },
    offhand: {
        'shield': { name: 'Shield', classes: ['juggernaut', 'powertech', 'assassin', 'guardian', 'vanguard', 'shadow'] },
        'focus': { name: 'Focus', classes: ['sorcerer', 'sage'] },
        'generator': { name: 'Generator', classes: ['mercenary', 'commando'] },
        'knife': { name: 'Vibroknife', classes: ['operative', 'scoundrel'] },
        'offhand_saber': { name: 'Offhand Lightsaber', classes: ['marauder', 'sentinel'] },
        'offhand_pistol': { name: 'Offhand Blaster', classes: ['mercenary', 'gunslinger', 'scoundrel'] },
        'offhand_rifle': { name: 'Offhand Rifle', classes: ['sniper'] }
    }
};

// ============================================
// SET NAMES BY ROLE/CLASS
// ============================================
const SET_NAMES = {
    // DPS Sets
    'boltblaster': { name: "Boltblaster's", role: 'dps', classes: ['mercenary', 'commando'] },
    'weaponmaster': { name: "Weaponmaster's", role: 'dps', classes: ['marauder', 'sentinel'] },
    'force_lord': { name: "Force-lord's", role: 'dps', classes: ['sorcerer', 'sage'] },
    'duelist': { name: "Duelist's", role: 'dps', classes: ['all'] },
    'pummeler': { name: "Pummeler's", role: 'dps', classes: ['powertech', 'vanguard'] },
    'targeter': { name: "Targeter's", role: 'dps', classes: ['sniper', 'gunslinger'] },
    'nimble': { name: 'Nimble', role: 'dps', classes: ['operative', 'scoundrel'] },

    // Tank Sets
    'bulwark': { name: "Bulwark's", role: 'tank', classes: ['juggernaut', 'guardian'] },
    'demolisher': { name: "Demolisher's", role: 'tank', classes: ['powertech', 'vanguard'] },
    'survivor': { name: "Survivor's", role: 'tank', classes: ['assassin', 'shadow'] },

    // Healer Sets
    'force_healer': { name: "Force-healer's", role: 'healer', classes: ['sorcerer', 'sage'] },
    'medtech': { name: "Med-tech's", role: 'healer', classes: ['mercenary', 'commando'] },
    'mender': { name: "Mender's", role: 'healer', classes: ['operative', 'scoundrel'] }
};

// ============================================
// GEAR DATABASE
// ============================================
const GEAR_DATABASE = {
    items: [],
    implants: [],
    relics: [],
    weapons: {
        mainhand: [],
        offhand: []
    },
    loadedSources: {}
};

// ============================================
// IMPLANT SET BONUSES
// ============================================
const IMPLANT_SETS = {
    'sha_tek': {
        name: "Sha'tek Relic",
        effect: "Dealing damage has a chance to grant Mastery for 15 seconds.",
        role: 'dps'
    },
    'package_efficient_termination': {
        name: 'Package of Efficient Termination',
        effect: "Dealing damage has a chance to grant Power for 15 seconds.",
        role: 'dps'
    },
    'device_tech_wizard': {
        name: "Tech Wizard's Device",
        effect: "Using an ability has a chance to restore Force/Energy.",
        role: 'dps'
    },
    'package_aggressive_treatment': {
        name: 'Package of Aggressive Treatment',
        effect: "Healing has a chance to grant Mastery for 15 seconds.",
        role: 'healer'
    },
    'device_amplified_champion': {
        name: "Amplified Champion's Device",
        effect: "Using an ability has a chance to grant Critical Rating.",
        role: 'all'
    }
};

// ============================================
// RELIC PROC EFFECTS
// ============================================
const RELIC_TYPES = {
    'focused_retribution': {
        name: 'Relic of Focused Retribution',
        trigger: 'On damage dealt',
        effect: 'Grants Mastery for 6 seconds',
        cooldown: '20 seconds',
        role: 'dps'
    },
    'serendipitous_assault': {
        name: 'Relic of Serendipitous Assault',
        trigger: 'On damage dealt',
        effect: 'Grants Power for 6 seconds',
        cooldown: '20 seconds',
        role: 'dps'
    },
    'devastating_vengeance': {
        name: 'Relic of Devastating Vengeance',
        trigger: 'On critical hit',
        effect: 'Grants Mastery for 6 seconds',
        cooldown: '20 seconds',
        role: 'dps'
    },
    'primeval_fatesealer': {
        name: 'Relic of the Primeval Fatesealer',
        trigger: 'On damage dealt',
        effect: 'Grants Critical Rating for 6 seconds',
        cooldown: '20 seconds',
        role: 'dps'
    },
    'boundless_ages': {
        name: 'Relic of Boundless Ages',
        trigger: 'On use',
        effect: 'Grants Mastery for 15 seconds',
        cooldown: '120 seconds',
        role: 'all'
    },
    'shield_matrix': {
        name: 'Relic of the Shield Matrix',
        trigger: 'Passive',
        effect: 'Increases Shield Rating',
        cooldown: null,
        role: 'tank'
    },
    'avoidance': {
        name: 'Relic of Avoidance',
        trigger: 'Passive',
        effect: 'Increases Absorb Rating',
        cooldown: null,
        role: 'tank'
    },
    'fortunate_redoubt': {
        name: 'Relic of Fortunate Redoubt',
        trigger: 'On being attacked',
        effect: 'Grants Defense Rating for 6 seconds',
        cooldown: '20 seconds',
        role: 'tank'
    }
};

// ============================================
// HELPER FUNCTIONS
// ============================================

/**
 * Get available ratings for a gear source
 */
function getAvailableRatings(sourceId) {
    const source = GEAR_SOURCES[sourceId];
    if (!source) return [];

    const [min, max] = source.ratingRange;
    const ratings = [];
    for (let r = min; r <= max; r += 2) {
        ratings.push(r);
    }
    return ratings;
}

/**
 * Get rarity for a source at a specific rating
 */
function getRarityForSourceRating(sourceId, rating) {
    const source = GEAR_SOURCES[sourceId];
    if (!source || !source.rarities) return 'artifact';
    return source.rarities[rating] || 'artifact';
}

/**
 * Filter gear items by criteria
 */
function filterGearItems(options = {}) {
    const { slot, source, rating, rarity, tertiaryStat, role, className } = options;

    return GEAR_DATABASE.items.filter(item => {
        if (slot && item.slot !== slot) return false;
        if (source && item.source !== source) return false;
        if (rating && item.rating !== rating) return false;
        if (rarity && item.rarity !== rarity) return false;
        if (tertiaryStat && item.tertiaryStat !== tertiaryStat) return false;
        if (role && item.role && item.role !== role) return false;
        if (className && item.classes && !item.classes.includes(className)) return false;
        return true;
    });
}

/**
 * Filter implants by criteria
 */
function filterImplants(options = {}) {
    const { rating, tertiaryStat, role, setId } = options;

    return GEAR_DATABASE.implants.filter(item => {
        if (rating && item.rating !== rating) return false;
        if (tertiaryStat && item.tertiaryStat !== tertiaryStat) return false;
        if (role && item.role && item.role !== role && item.role !== 'all') return false;
        if (setId && item.setId !== setId) return false;
        return true;
    });
}

/**
 * Filter relics by criteria
 */
function filterRelics(options = {}) {
    const { rating, role, relicType } = options;

    return GEAR_DATABASE.relics.filter(item => {
        if (rating && item.rating !== rating) return false;
        if (role && item.role && item.role !== role && item.role !== 'all') return false;
        if (relicType && item.relicType !== relicType) return false;
        return true;
    });
}

/**
 * Filter weapons by criteria
 */
function filterWeapons(slot, options = {}) {
    const { source, rating, tertiaryStat, weaponType, className } = options;
    const weapons = slot === 'mainhand' ? GEAR_DATABASE.weapons.mainhand : GEAR_DATABASE.weapons.offhand;

    return weapons.filter(item => {
        if (source && item.source !== source) return false;
        if (rating && item.rating !== rating) return false;
        if (tertiaryStat && item.tertiaryStat !== tertiaryStat) return false;
        if (weaponType && item.weaponType !== weaponType) return false;
        if (className) {
            const weaponInfo = WEAPON_TYPES[slot]?.[item.weaponType];
            if (weaponInfo && !weaponInfo.classes.includes(className)) return false;
        }
        return true;
    });
}

/**
 * Get item by ID
 */
function getGearItemById(itemId) {
    // Check all collections
    let item = GEAR_DATABASE.items.find(i => i.id === itemId);
    if (item) return item;

    item = GEAR_DATABASE.implants.find(i => i.id === itemId);
    if (item) return item;

    item = GEAR_DATABASE.relics.find(i => i.id === itemId);
    if (item) return item;

    item = GEAR_DATABASE.weapons.mainhand.find(i => i.id === itemId);
    if (item) return item;

    item = GEAR_DATABASE.weapons.offhand.find(i => i.id === itemId);
    if (item) return item;

    return null;
}

/**
 * Calculate total stats from equipped items
 */
function calculateStatsFromEquippedItems(equippedItems) {
    const stats = {
        mastery: 0,
        power: 0,
        endurance: 0,
        critical: 0,
        accuracy: 0,
        alacrity: 0,
        shield: 0,
        absorb: 0,
        defense: 0,
        armor: 0,
        weaponDamageMin: 0,
        weaponDamageMax: 0
    };

    for (const [slotId, item] of Object.entries(equippedItems)) {
        if (!item) continue;

        // Add base stats
        if (item.stats) {
            stats.mastery += item.stats.mastery || 0;
            stats.power += item.stats.power || 0;
            stats.endurance += item.stats.endurance || 0;

            // Add tertiary stat
            if (item.tertiaryStat && item.stats.tertiary) {
                stats[item.tertiaryStat] += item.stats.tertiary;
            }
        }

        // Add armor
        if (item.armor) {
            stats.armor += item.armor;
        }

        // Add weapon damage
        if (item.damage) {
            stats.weaponDamageMin += item.damage.min || 0;
            stats.weaponDamageMax += item.damage.max || 0;
        }
    }

    return stats;
}

/**
 * Generate item ID
 */
function generateItemId(source, slot, tertiaryStat, rating) {
    return `${source}_${slot}_${tertiaryStat}_${rating}`;
}

/**
 * Get source abbreviation for UI badges
 */
function getSourceAbbrev(sourceId) {
    const abbrevs = {
        'thyrsian': 'THY',
        'noble_decurion': 'NDC',
        'elite_decurion': 'EDC',
        'supreme_decurion': 'SDC',
        'tionese': 'TIO',
        'columi': 'COL',
        'rakata': 'RAK',
        'hazardous': 'HAZ',
        'virulent': 'VIR'
    };
    return abbrevs[sourceId] || sourceId.substring(0, 3).toUpperCase();
}

// ============================================
// DATA POPULATION (will be filled by extraction script)
// ============================================

/**
 * Add a gear item to the database
 */
function addGearItem(item) {
    if (!item.id) {
        item.id = generateItemId(item.source, item.slot, item.tertiaryStat, item.rating);
    }
    GEAR_DATABASE.items.push(item);
}

/**
 * Add an implant to the database
 */
function addImplant(implant) {
    GEAR_DATABASE.implants.push(implant);
}

/**
 * Add a relic to the database
 */
function addRelic(relic) {
    GEAR_DATABASE.relics.push(relic);
}

/**
 * Add a weapon to the database
 */
function addWeapon(slot, weapon) {
    if (slot === 'mainhand') {
        GEAR_DATABASE.weapons.mainhand.push(weapon);
    } else {
        GEAR_DATABASE.weapons.offhand.push(weapon);
    }
}

// ============================================
// DYNAMIC ITEM GENERATION
// ============================================
// Uses stats from calculator.js ITEM_STATS_BY_RATING

/**
 * Generate all items for a specific source
 * Call this after calculator.js is loaded
 */
function generateItemsForSource(sourceId) {
    if (typeof ITEM_STATS_BY_RATING === 'undefined') {
        console.error('ITEM_STATS_BY_RATING not loaded. Make sure calculator.js is loaded first.');
        return;
    }

    const source = GEAR_SOURCES[sourceId];
    if (!source) return;

    const ratings = getAvailableRatings(sourceId);
    const tertiaryStats = ['critical', 'accuracy', 'alacrity'];
    const tankTertiaryStats = ['shield', 'absorb'];

    // Armor slots
    const armorSlots = ['head', 'chest', 'legs', 'gloves', 'boots'];
    const secondaryArmorSlots = ['wrists', 'waist'];

    ratings.forEach(rating => {
        const ratingStr = String(rating);
        const itemStats = ITEM_STATS_BY_RATING[ratingStr];
        if (!itemStats) return;

        const rarity = getRarityForSourceRating(sourceId, rating);
        const armorData = typeof ARMOR_BY_RATING !== 'undefined' ? ARMOR_BY_RATING[ratingStr] : null;

        // Generate DPS/Healer armor pieces
        tertiaryStats.forEach(tertiaryStat => {
            // Primary armor (head, chest, legs)
            ['head', 'chest', 'legs'].forEach(slot => {
                const setName = getSetNameForSlot(sourceId, slot, tertiaryStat);
                addGearItem({
                    id: generateItemId(sourceId, slot, tertiaryStat, rating),
                    name: `${source.name} ${setName} ${capitalizeSlot(slot)}`,
                    source: sourceId,
                    slot: slot,
                    rating: rating,
                    rarity: rarity,
                    tertiaryStat: tertiaryStat,
                    role: 'dps',
                    stats: {
                        mastery: itemStats.armorPrimary.mastery,
                        power: itemStats.armorPrimary.power,
                        endurance: itemStats.armorPrimary.endurance,
                        tertiary: itemStats.armorPrimary.tertiary
                    },
                    armor: armorData ? armorData.mediumPri : 0
                });
            });

            // Secondary armor (gloves, boots)
            ['gloves', 'boots'].forEach(slot => {
                const setName = getSetNameForSlot(sourceId, slot, tertiaryStat);
                addGearItem({
                    id: generateItemId(sourceId, slot, tertiaryStat, rating),
                    name: `${source.name} ${setName} ${capitalizeSlot(slot)}`,
                    source: sourceId,
                    slot: slot,
                    rating: rating,
                    rarity: rarity,
                    tertiaryStat: tertiaryStat,
                    role: 'dps',
                    stats: {
                        mastery: itemStats.armorSecondary.mastery,
                        power: itemStats.armorSecondary.power,
                        endurance: itemStats.armorSecondary.endurance,
                        tertiary: itemStats.armorSecondary.tertiary
                    },
                    armor: armorData ? armorData.mediumSec : 0
                });
            });

            // Fixed slots (wrists, waist) - no tertiary selection
            if (tertiaryStat === 'critical') { // Only generate once
                ['wrists', 'waist'].forEach(slot => {
                    addGearItem({
                        id: generateItemId(sourceId, slot, 'none', rating),
                        name: `${source.name} ${capitalizeSlot(slot)}`,
                        source: sourceId,
                        slot: slot,
                        rating: rating,
                        rarity: rarity,
                        tertiaryStat: null,
                        role: 'all',
                        stats: {
                            mastery: itemStats.armorSecondary.mastery,
                            power: itemStats.armorSecondary.power,
                            endurance: itemStats.armorSecondary.endurance,
                            tertiary: 0
                        },
                        armor: armorData ? armorData.mediumSec : 0
                    });
                });
            }

            // Earpiece
            addGearItem({
                id: generateItemId(sourceId, 'earpiece', tertiaryStat, rating),
                name: `${source.name} ${tertiaryStat === 'critical' ? 'Quick Savant' : tertiaryStat === 'accuracy' ? 'Adept' : 'Initiative'} Device`,
                source: sourceId,
                slot: 'earpiece',
                rating: rating,
                rarity: rarity,
                tertiaryStat: tertiaryStat,
                role: 'dps',
                stats: {
                    mastery: itemStats.earpiece.mastery,
                    power: itemStats.earpiece.power,
                    endurance: itemStats.earpiece.endurance,
                    tertiary: itemStats.earpiece.tertiary
                },
                armor: 0
            });
        });

        // Generate weapons
        tertiaryStats.forEach(tertiaryStat => {
            // Mainhand weapons
            Object.keys(WEAPON_TYPES.mainhand).forEach(weaponType => {
                addWeapon('mainhand', {
                    id: `${sourceId}_mainhand_${weaponType}_${tertiaryStat}_${rating}`,
                    name: `${source.name} ${capitalizeFirst(weaponType)}`,
                    source: sourceId,
                    slot: 'mainhand',
                    weaponType: weaponType,
                    rating: rating,
                    rarity: rarity,
                    tertiaryStat: tertiaryStat,
                    role: 'dps',
                    stats: {
                        mastery: itemStats.weapon.mastery,
                        power: itemStats.weapon.power,
                        endurance: itemStats.weapon.endurance,
                        tertiary: itemStats.weapon.tertiary
                    },
                    damage: getWeaponDamage(weaponType, rating)
                });
            });

            // Offhand weapons
            Object.keys(WEAPON_TYPES.offhand).forEach(weaponType => {
                addWeapon('offhand', {
                    id: `${sourceId}_offhand_${weaponType}_${tertiaryStat}_${rating}`,
                    name: `${source.name} ${WEAPON_TYPES.offhand[weaponType].name}`,
                    source: sourceId,
                    slot: 'offhand',
                    weaponType: weaponType,
                    rating: rating,
                    rarity: rarity,
                    tertiaryStat: tertiaryStat,
                    role: weaponType === 'shield' ? 'tank' : 'dps',
                    stats: {
                        mastery: itemStats.weapon.mastery,
                        power: itemStats.weapon.power,
                        endurance: itemStats.weapon.endurance,
                        tertiary: itemStats.weapon.tertiary
                    },
                    damage: weaponType !== 'shield' && weaponType !== 'focus' && weaponType !== 'generator'
                        ? getWeaponDamage(weaponType, rating) : null
                });
            });
        });
    });

    GEAR_DATABASE.loadedSources[sourceId] = true;
    console.log(`Generated items for ${sourceId}: ${GEAR_DATABASE.items.length} total items`);
}

/**
 * Get weapon damage from calculator.js data
 */
function getWeaponDamage(weaponType, rating) {
    if (typeof WEAPON_DAMAGE_BY_RATING === 'undefined') return { min: 0, max: 0 };

    const ratingStr = String(rating);
    const damageData = WEAPON_DAMAGE_BY_RATING[ratingStr];
    if (!damageData) return { min: 0, max: 0 };

    // Map weapon types to damage data keys
    const typeMap = {
        'saber': 'saber',
        'staff': 'staff',
        'pistol': 'pistol',
        'rifle': 'pistol', // Similar to pistol
        'cannon': 'cannon',
        'sniper': 'sniper',
        'shotgun': 'shotgun',
        'knife': 'knife',
        'offhand_saber': 'saber',
        'offhand_pistol': 'pistol'
    };

    const key = typeMap[weaponType] || 'saber';
    const damage = damageData[key];

    if (Array.isArray(damage)) {
        return { min: damage[0], max: damage[1] };
    }
    return { min: 0, max: 0 };
}

/**
 * Get set name based on slot and tertiary stat
 */
function getSetNameForSlot(sourceId, slot, tertiaryStat) {
    // Generic set names based on tertiary stat
    const setNames = {
        'critical': "Duelist's",
        'accuracy': "Targeter's",
        'alacrity': "Quick Savant"
    };
    return setNames[tertiaryStat] || "Duelist's";
}

/**
 * Capitalize slot name for display
 */
function capitalizeSlot(slot) {
    const names = {
        'head': 'Helmet',
        'chest': 'Chestguard',
        'legs': 'Greaves',
        'gloves': 'Gauntlets',
        'boots': 'Boots',
        'wrists': 'Bracers',
        'waist': 'Belt',
        'earpiece': 'Earpiece'
    };
    return names[slot] || capitalizeFirst(slot);
}

/**
 * Capitalize first letter
 */
function capitalizeFirst(str) {
    return str.charAt(0).toUpperCase() + str.slice(1);
}

/**
 * Initialize database with all sources
 */
function initializeGearDatabase() {
    if (typeof ITEM_STATS_BY_RATING === 'undefined') {
        console.warn('Calculator not loaded yet. Gear database will be initialized later.');
        return false;
    }

    // Generate items for all sources
    Object.keys(GEAR_SOURCES).forEach(sourceId => {
        generateItemsForSource(sourceId);
    });

    // Generate implants
    generateImplants();

    // Generate relics
    generateRelics();

    console.log('Gear Database initialized:', {
        items: GEAR_DATABASE.items.length,
        implants: GEAR_DATABASE.implants.length,
        relics: GEAR_DATABASE.relics.length,
        mainhandWeapons: GEAR_DATABASE.weapons.mainhand.length,
        offhandWeapons: GEAR_DATABASE.weapons.offhand.length
    });

    return true;
}

/**
 * Generate implants with set bonuses
 */
function generateImplants() {
    const ratings = [326, 328, 330, 332, 334, 336, 338, 340];
    const tertiaryStats = ['critical', 'accuracy', 'alacrity'];

    Object.entries(IMPLANT_SETS).forEach(([setId, setInfo]) => {
        ratings.forEach(rating => {
            const ratingStr = String(rating);
            const itemStats = ITEM_STATS_BY_RATING[ratingStr];
            if (!itemStats) return;

            tertiaryStats.forEach(tertiaryStat => {
                if (setInfo.role !== 'all' && setInfo.role !== 'dps' && setInfo.role !== 'healer') return;

                addImplant({
                    id: `implant_${setId}_${tertiaryStat}_${rating}`,
                    name: `${setInfo.name} Package`,
                    setId: setId,
                    slot: 'implant',
                    rating: rating,
                    rarity: 'legendary',
                    tertiaryStat: tertiaryStat,
                    role: setInfo.role,
                    stats: {
                        mastery: itemStats.earpiece.mastery,
                        power: itemStats.earpiece.power,
                        endurance: itemStats.earpiece.endurance,
                        tertiary: itemStats.earpiece.tertiary
                    },
                    setBonus: {
                        name: setInfo.name,
                        effect: setInfo.effect
                    }
                });
            });
        });
    });
}

/**
 * Generate relics with proc effects
 */
function generateRelics() {
    const ratings = [326, 328, 330, 332, 334, 336, 338, 340];

    Object.entries(RELIC_TYPES).forEach(([relicType, relicInfo]) => {
        ratings.forEach(rating => {
            // Get relic stats from tank stats if available
            const relicStats = typeof TANK_RELIC_STATS !== 'undefined' ? TANK_RELIC_STATS[String(rating)] : 0;

            addRelic({
                id: `relic_${relicType}_${rating}`,
                name: relicInfo.name,
                relicType: relicType,
                slot: 'relic',
                rating: rating,
                rarity: 'artifact',
                role: relicInfo.role,
                stats: relicInfo.role === 'tank' ? { [relicType === 'shield_matrix' ? 'shield' : 'absorb']: relicStats } : {},
                procEffect: {
                    trigger: relicInfo.trigger,
                    effect: relicInfo.effect,
                    cooldown: relicInfo.cooldown
                }
            });
        });
    });
}

// ============================================
// AUTO-INITIALIZATION
// ============================================

// Try to initialize when script loads, or set up for later
if (typeof ITEM_STATS_BY_RATING !== 'undefined') {
    document.addEventListener('DOMContentLoaded', initializeGearDatabase);
} else {
    // Will be called manually after calculator.js loads
    console.log('Gear Database ready. Call initializeGearDatabase() after calculator.js loads.');
}

console.log('Gear Database module loaded. Sources:', Object.keys(GEAR_SOURCES).length);
