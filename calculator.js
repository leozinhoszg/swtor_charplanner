const GEAR_PIECES = [
    { id: 'earpiece', name: 'Earpiece' },
    { id: 'head', name: 'Head' },
    { id: 'chest', name: 'Chest' },
    { id: 'gloves', name: 'Gloves' },
    { id: 'legs', name: 'Legs' },
    { id: 'boots', name: 'Boots' }
];

// Weapons are now customizable (default: mainhand=critical, offhand=alacrity)
const WEAPON_PIECES = [
    { id: 'mainhand', name: 'Main Hand', defaultStat: 'critical' },
    { id: 'offhand', name: 'Off Hand', defaultStat: 'alacrity' }
];

const MAX_AUGMENTS = 14;

// Gear tiers with tertiary stats per piece
const GEAR_TIERS = {
    '344': { name: 'Rating 344', gearStats: 640, weaponStats: 640, itemRating: 344 },
    '342': { name: 'Rating 342', gearStats: 627, weaponStats: 627, itemRating: 342 },
    '340': { name: 'Rating 340', gearStats: 614, weaponStats: 614, itemRating: 340 },
    '338': { name: 'Rating 338', gearStats: 602, weaponStats: 602, itemRating: 338 },
    '336': { name: 'Rating 336', gearStats: 589, weaponStats: 589, itemRating: 336 }
};

// Implant tiers (separate from gear, max at 340)
const IMPLANT_TIERS = {
    '340': { name: 'Rating 340', stats: 614 },
    '338': { name: 'Rating 338', stats: 602 },
    '336': { name: 'Rating 336', stats: 589 },
    '334': { name: 'Rating 334', stats: 577 },
    '332': { name: 'Rating 332', stats: 566 },
    '330': { name: 'Rating 330', stats: 554 }
};

// Default gear stats
let GEAR_STATS = 640;
let IMPLANT_STATS = 614;
let WEAPON_STATS = 640;

// Augment tiers
const AUGMENT_TIERS = {
    'superior_86': { name: 'Superior 86 (7.7)', stats: 162, rating: 318 },
    'advanced_86': { name: 'Advanced 86 (7.7)', stats: 147, rating: 310 },
    'superior_77': { name: 'Superior 77 (7.4)', stats: 130, rating: 300 },
    'advanced_74': { name: 'Advanced 74 (7.4)', stats: 108, rating: 286 }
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
const ALACRITY_THRESHOLDS = {
    // No passive alacrity buff (0%) - Standard DPS specs
    0: {
        '1.4': [2054, 560],
        '1.3': [5431, 3206]
    },
    // 3% passive alacrity buff (Carnage/Combat, Arsenal/Gunnery)
    3: {
        '1.4': [1123, 0],
        '1.3': [3596, 1895]  // Same as Lightning without Guild Perk
    },
    // 5% passive alacrity buff (Lightning/Telekinetics) - Mental Alacrity
    5: {
        '1.4': [560, 0],
        '1.3': [1895, 0],           // 1895 without Guild Perk, 0 with
        '1.1': [2125, 0]            // For Polarity Shift (1.1s GCD during buff)
    }
};

// Function to get the correct alacrity threshold
function getAlacrityThreshold() {
    const targetGCD = document.getElementById('targetGCD')?.value || '1.4';
    const guildPerk = document.getElementById('guildPerk')?.checked || false;

    // Get spec's passive alacrity buff
    let alacrityBuff = 0;
    if (currentSpec && SPEC_CONFIGS[currentSpec]) {
        alacrityBuff = SPEC_CONFIGS[currentSpec].alacrityBuff || 0;
    }

    // Get threshold from table
    const thresholds = ALACRITY_THRESHOLDS[alacrityBuff] || ALACRITY_THRESHOLDS[0];
    const gcdThresholds = thresholds[targetGCD] || thresholds['1.4'];

    return guildPerk ? gcdThresholds[1] : gcdThresholds[0];
}

// Function to check if current spec is a healer (no accuracy needed)
function isHealerSpec() {
    if (currentSpec && SPEC_CONFIGS[currentSpec]) {
        return SPEC_CONFIGS[currentSpec].role === 'healer';
    }
    return false;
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

// Function to get accuracy threshold (0 for healers)
function getAccuracyThreshold() {
    return isHealerSpec() ? 0 : 2694;
}

// Function to update threshold display
function updateThresholdDisplay() {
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

// Sets e seus stats por peca
const SETS = {
    'Force-Lord': {
        head: 'accuracy',
        chest: 'accuracy',
        gloves: 'critical',
        legs: 'alacrity',
        boots: 'alacrity'
    },
    'Pummeler': {
        head: 'alacrity',
        chest: 'alacrity',
        gloves: 'accuracy',
        legs: 'accuracy',
        boots: 'critical'
    },
    'Boltblaster': {
        head: 'alacrity',
        chest: 'accuracy',
        gloves: 'critical',
        legs: 'accuracy',
        boots: 'alacrity'
    },
    'Targeter': {
        head: 'accuracy',
        chest: 'alacrity',
        gloves: 'alacrity',
        legs: 'critical',
        boots: 'accuracy'
    },
    'Force-Healer': {
        head: 'critical',
        chest: 'critical',
        gloves: 'alacrity',
        legs: 'alacrity',
        boots: 'critical'
    },
    'Mender': {
        head: 'critical',
        chest: 'critical',
        gloves: 'alacrity',
        legs: 'alacrity',
        boots: 'alacrity'
    },
    'Med-Tech': {
        head: 'alacrity',
        chest: 'alacrity',
        gloves: 'critical',
        legs: 'critical',
        boots: 'critical'
    }
};

// Imagens para cada peca/stat
const GEAR_IMAGES = {
    earpiece: {
        critical: 'items/ear_adept.png',
        accuracy: 'items/ear_initiative.png',
        alacrity: 'items/ear_nimble.png'
    },
    head: 'items/virulent_head.png',
    chest: 'items/virulent_chest.png',
    gloves: 'items/virulent_hands.png',
    legs: 'items/virulent_legs.png',
    boots: 'items/virulent_boots.png'
};

const IMPLANT_IMAGES = {
    critical: 'items/implant_critical.png',
    alacrity: 'items/implant_alacrity.png'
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
        default: return 'slot-empty';
    }
}

function getStatColor(stat) {
    switch(stat) {
        case 'critical': return '#f44336';
        case 'accuracy': return '#ffd700';
        case 'alacrity': return '#4caf50';
        default: return '#96D6F1';
    }
}

// Tooltip functions
function showGearTooltip(event, pieceId) {
    event.stopPropagation();

    const tooltip = document.getElementById('tooltipEl');
    const select = document.getElementById('tooltipSelect');
    const titleEl = document.getElementById('tooltipTitle');
    const statsEl = document.getElementById('tooltipStats');
    const setEl = document.getElementById('tooltipSet');

    currentTooltipPiece = pieceId;

    // Get current stat for this piece
    const currentStat = document.getElementById(pieceId).value;
    select.value = currentStat;

    // Check if it's a weapon piece
    const weaponPiece = WEAPON_PIECES.find(p => p.id === pieceId);
    const gearPiece = GEAR_PIECES.find(p => p.id === pieceId);

    let pieceName = '';
    let statValue = 0;

    if (weaponPiece) {
        pieceName = weaponPiece.name;
        statValue = getWeaponStats();
        setEl.textContent = '';
    } else if (gearPiece) {
        pieceName = gearPiece.name;
        statValue = getGearStats();
        // Get set info for armor pieces
        if (pieceId !== 'earpiece') {
            const sets = getAllSetsForPiece(pieceId, currentStat);
            if (sets.length > 0) {
                setEl.textContent = 'Sets: ' + sets.join(', ');
            } else {
                setEl.textContent = '';
            }
        } else {
            setEl.textContent = '';
        }
    }

    titleEl.textContent = pieceName;
    statsEl.innerHTML = `<span style="color:${getStatColor(currentStat)}">+${statValue} ${currentStat.charAt(0).toUpperCase() + currentStat.slice(1)}</span>`;

    // Position tooltip
    const rect = event.target.getBoundingClientRect();
    tooltip.style.left = (rect.right + 10) + 'px';
    tooltip.style.top = rect.top + 'px';
    tooltip.style.display = 'block';
}

function hideTooltip() {
    document.getElementById('tooltipEl').style.display = 'none';
    currentTooltipPiece = null;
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

    if (!slot) return;

    // Update border color on slot based on stat
    slot.className = 'gear-slot ' + getSlotColor(stat);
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

    // Position tooltip
    const rect = event.target.getBoundingClientRect();
    tooltip.style.left = (rect.left - 210) + 'px';
    tooltip.style.top = rect.top + 'px';
    tooltip.style.display = 'block';

    // Hide gear tooltip if open
    document.getElementById('tooltipEl').style.display = 'none';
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

    // Recalculate with custom augments
    calculateWithCustomAugments();
}

function selectAugmentStat(stat) {
    if (!currentAugmentSlot) return;

    augmentConfig[currentAugmentSlot].stat = stat;

    // Update indicator color
    const indicator = document.getElementById('aug-' + currentAugmentSlot);
    if (indicator) {
        indicator.classList.remove('critical', 'accuracy', 'alacrity');
        indicator.classList.add(stat);
    }

    // Update UI
    document.querySelectorAll('.augment-stat-btn').forEach(btn => {
        btn.classList.remove('selected');
        if (btn.classList.contains(stat)) {
            btn.classList.add('selected');
        }
    });

    // Recalculate with custom augments
    calculateWithCustomAugments();
}

function calculateWithCustomAugments() {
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

function calculateWithAugmentOverride(augmentStatsOverride) {
    // Get current gear tier stats
    const gearStats = getGearStats();
    const implantStats = getImplantStats();
    const weaponStats = getWeaponStats();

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

    // Weapons (customizable, skip if empty)
    WEAPON_PIECES.forEach(weapon => {
        const stat = document.getElementById(weapon.id)?.value;
        if (stat && stats[stat] !== undefined) {
            stats[stat] += weaponStats;
            breakdown.push({
                name: weapon.name,
                critical: stat === 'critical' ? weaponStats : 0,
                accuracy: stat === 'accuracy' ? weaponStats : 0,
                alacrity: stat === 'alacrity' ? weaponStats : 0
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

    // Update display
    document.getElementById('criticalValue').textContent = stats.critical;
    document.getElementById('accuracyValue').textContent = stats.accuracy;
    document.getElementById('alacrityValue').textContent = stats.alacrity;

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
            // Remove all stat classes
            indicator.classList.remove('critical', 'accuracy', 'alacrity');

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
        img1.src = IMPLANT_IMAGES[implant1];
        slot1.className = 'gear-slot ' + getSlotColor(implant1);
    }
    if (img2 && slot2) {
        img2.src = IMPLANT_IMAGES[implant2];
        slot2.className = 'gear-slot ' + getSlotColor(implant2);
    }
}

function calculateOptimalBuild() {
    const implant1 = document.getElementById('implant1').value;
    const implant2 = document.getElementById('implant2').value;
    const stim = document.getElementById('stim').value;
    const crystals = document.getElementById('crystals').value;
    const augmentStats = getAugmentStats();
    const gearStats = getGearStats();
    const implantStats = getImplantStats();
    const weaponStats = getWeaponStats();

    // Calculate base stats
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

    // Weapons (customizable)
    WEAPON_PIECES.forEach(weapon => {
        const stat = document.getElementById(weapon.id)?.value || weapon.defaultStat;
        if (stat && baseStats[stat] !== undefined) {
            baseStats[stat] += weaponStats;
        }
    });

    // Stim (handle empty)
    const stimStats = STIM_STATS[stim] || STIM_STATS[''];
    baseStats.accuracy += stimStats.accuracy;
    baseStats.critical += stimStats.critical;

    // Crystals (handle empty)
    const crystalStats = CRYSTAL_STATS[crystals] || CRYSTAL_STATS[''];
    baseStats.critical += crystalStats.critical;

    // For healers, exclude accuracy from gear options since they don't need it
    const isHealer = isHealerSpec();
    const statOptions = isHealer ? ['critical', 'alacrity'] : ['critical', 'accuracy', 'alacrity'];

    // Store all valid builds
    let allBuilds = [];

    // Test all combinations
    function generateCombinations(pieces, index, current) {
        if (index === pieces.length) {
            let testStats = { ...baseStats };

            for (const pieceId in current) {
                testStats[current[pieceId]] += gearStats;
            }

            let accAugments = Math.max(0, Math.ceil((THRESHOLDS.accuracy - testStats.accuracy) / augmentStats));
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

                // Count gear by stat
                let gearCount = { critical: 0, accuracy: 0, alacrity: 0 };
                for (const pieceId in current) {
                    gearCount[current[pieceId]]++;
                }

                // Score: prioritize critical, penalize waste
                let score = totalCritical - (totalWaste * 0.5);

                allBuilds.push({
                    config: { ...current },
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

        const piece = pieces[index];
        for (const stat of statOptions) {
            current[piece.id] = stat;
            generateCombinations(pieces, index + 1, current);
        }
    }

    generateCombinations(GEAR_PIECES, 0, {});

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
                </div>
                ${tagHtml}
            </div>
        `;
    });

    list.innerHTML = html;
    panel.style.display = 'block';

    // Store builds for later use
    window.currentBuildSuggestions = topBuilds;

    // Apply the first (best) build automatically
    applyBuildSuggestion(0);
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
    // For healers, automatically switch to mastery/power stim (no accuracy needed)
    if (isHealerSpec()) {
        const stimEl = document.getElementById('stim');
        if (stimEl && stimEl.value === 'accuracy_critical') {
            stimEl.value = 'mastery_power';
        }
    }

    // Update thresholds based on current spec and settings
    updateThresholdDisplay();

    // Update implant icons
    updateImplantIcons();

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

function calculate() {
    // Get current gear tier stats
    const gearStats = getGearStats();
    const implantStats = getImplantStats();
    const weaponStats = getWeaponStats();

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

    // Weapons (customizable, skip if empty)
    WEAPON_PIECES.forEach(weapon => {
        const stat = document.getElementById(weapon.id)?.value;
        if (stat && stats[stat] !== undefined) {
            stats[stat] += weaponStats;
            breakdown.push({
                name: weapon.name,
                critical: stat === 'critical' ? weaponStats : 0,
                accuracy: stat === 'accuracy' ? weaponStats : 0,
                alacrity: stat === 'alacrity' ? weaponStats : 0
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

    // Update display
    document.getElementById('criticalValue').textContent = stats.critical;
    document.getElementById('accuracyValue').textContent = stats.accuracy;
    document.getElementById('alacrityValue').textContent = stats.alacrity;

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
}

// Close tooltips when clicking outside
document.addEventListener('click', function(event) {
    const tooltip = document.getElementById('tooltipEl');
    const augmentTooltip = document.getElementById('augmentTooltip');
    const tacticalTooltip = document.getElementById('tacticalTooltip');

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
});

// =====================================================
// SIDEBAR FUNCTIONS
// =====================================================

let currentSpec = null;
let savedBuilds = [];
let specBuilds = {}; // Auto-saved builds per spec

// Spec configurations with recommendations
const SPEC_CONFIGS = {
    // ========== EMPIRE ==========
    // Juggernaut
    'juggernaut-immortal': {
        name: 'Juggernaut - Immortal',
        role: 'tank',
        tactical: 'Grit Teeth',
        tacticalImage: 'taticals/Grit-Teeth.webp',
        implants: ['critical', 'critical'],
        implantNames: 'Force Resistance + Retaliator + Second Wind'
    },
    'juggernaut-vengeance': {
        name: 'Juggernaut - Vengeance',
        role: 'dps',
        tactical: 'Hemophilic Slash (ST) / Cut to Pieces (AoE)',
        tacticalImage: 'taticals/Hemophilic-Slash.webp',
        tacticalAlt: 'taticals/Cut-To-Pieces.webp',
        implants: ['critical', 'critical'],
        implantNames: 'Fearless Victor + Champion\'s Precision'
    },
    'juggernaut-rage': {
        name: 'Juggernaut - Rage',
        role: 'dps',
        tactical: 'Cauterized Coronary',
        tacticalImage: 'taticals/Cauterized-Coronary.webp',
        implants: ['critical', 'critical'],
        implantNames: 'Fearless Victor + Champion\'s Precision'
    },
    // Marauder
    'marauder-annihilation': {
        name: 'Marauder - Annihilation',
        role: 'dps',
        tactical: 'Spiteful Saber',
        tacticalImage: 'taticals/Spiteful-Saber.webp',
        implants: ['critical', 'alacrity'],
        implantNames: 'Dispatcher + Berserker\'s Call'
    },
    'marauder-carnage': {
        name: 'Marauder - Carnage',
        role: 'dps',
        tactical: 'Shard of Mortis',
        tacticalImage: 'taticals/Shard-of-Mortis.webp',
        implants: ['critical', 'critical'],
        implantNames: 'Fearless Victor + Dispatcher',
        alacrityBuff: 3 // Ataru Form passive
    },
    'marauder-fury': {
        name: 'Marauder - Fury',
        role: 'dps',
        tactical: 'Cauterized Coronary',
        tacticalImage: 'taticals/Cauterized-Coronary.webp',
        implants: ['critical', 'alacrity'],
        implantNames: 'Fearless Victor + Berserker\'s Call'
    },
    // Assassin
    'assassin-darkness': {
        name: 'Assassin - Darkness',
        role: 'tank',
        tactical: 'Two Cloaks',
        tacticalImage: 'taticals/Two-Cloaks.webp',
        implants: ['critical', 'critical'],
        implantNames: 'Force Resistance + Dynamic Force + Ballast Point'
    },
    'assassin-deception': {
        name: 'Assassin - Deception',
        role: 'dps',
        tactical: 'The Awakened Flame',
        tacticalImage: 'taticals/The-Awakened-Flame.webp',
        implants: ['critical', 'critical'],
        implantNames: 'Dynamic Force + Force Training'
    },
    'assassin-hatred': {
        name: 'Assassin - Hatred',
        role: 'dps',
        tactical: 'Two Time Trouble',
        tacticalImage: 'taticals/Two-Time-Trouble.webp',
        implants: ['critical', 'critical'],
        implantNames: 'Dynamic Force + Force Training'
    },
    // Sorcerer
    'sorcerer-corruption': {
        name: 'Sorcerer - Corruption',
        role: 'healer',
        tactical: 'One for All',
        tacticalImage: 'taticals/One-for-All.webp',
        implants: ['critical', 'alacrity'],
        implantNames: 'Unmatched Haste + Revitalize + Dynamic Force'
    },
    'sorcerer-lightning': {
        name: 'Sorcerer - Lightning',
        role: 'dps',
        tactical: 'Stormwatch',
        tacticalImage: 'taticals/Stormwatch.png',
        implants: ['critical', 'alacrity'],
        implantNames: 'Unmatched Haste + Gathering Storm',
        alacrityBuff: 5 // Focal Lightning passive
    },
    'sorcerer-madness': {
        name: 'Sorcerer - Madness',
        role: 'dps',
        tactical: 'Tempest of Rho',
        tacticalImage: 'taticals/Tempest-of-Rho.png',
        implants: ['critical', 'alacrity'],
        implantNames: 'Unmatched Haste + Gathering Storm'
    },
    // Sniper
    'sniper-marksmanship': {
        name: 'Sniper - Marksmanship',
        role: 'dps',
        tactical: 'Agitating Energies',
        tacticalImage: 'taticals/Volatile-Strike.webp',
        implants: ['critical', 'critical'],
        implantNames: 'Locked and Loaded + Energy Regulators + Improved Targeting'
    },
    'sniper-engineering': {
        name: 'Sniper - Engineering',
        role: 'dps',
        tactical: 'Ruthless Interrogation',
        tacticalImage: 'taticals/Volatile-Strike.webp',
        implants: ['critical', 'critical'],
        implantNames: 'Locked and Loaded + Energy Regulators'
    },
    'sniper-virulence': {
        name: 'Sniper - Virulence',
        role: 'dps',
        tactical: 'Exploited Weakness (ST) / Airborne Agents (AoE)',
        tacticalImage: 'taticals/Exploited-Weakness-.webp',
        tacticalAlt: 'taticals/Airborne-Agents.webp',
        implants: ['critical', 'critical'],
        implantNames: 'Locked and Loaded + Improved Targeting + Energy Regulators'
    },
    // Operative
    'operative-medicine': {
        name: 'Operative - Medicine',
        role: 'healer',
        tactical: 'Critical Surgery',
        tacticalImage: 'taticals/Critical-Surgery.webp',
        implants: ['critical', 'alacrity'],
        implantNames: 'Tactician + Aggressive Treatment'
    },
    'operative-concealment': {
        name: 'Operative - Concealment',
        role: 'dps',
        tactical: 'Acid Lash (ST) / Explosive Cells (AoE)',
        tacticalImage: 'taticals/Acid-Lash.webp',
        tacticalAlt: 'taticals/Explosive-Cells.webp',
        implants: ['critical', 'critical'],
        implantNames: 'Locked and Loaded + Tactician'
    },
    'operative-lethality': {
        name: 'Operative - Lethality',
        role: 'dps',
        tactical: 'Synox Shots (ST) / Viral Elements (AoE)',
        tacticalImage: 'taticals/Catalyzed-Toxins.webp',
        tacticalAlt: 'taticals/Viral-Elements.webp',
        implants: ['critical', 'critical'],
        implantNames: 'Locked and Loaded + Tactician'
    },
    // Powertech
    'powertech-shieldtech': {
        name: 'Powertech - Shield Tech',
        role: 'tank',
        tactical: 'Thermal Screen',
        tacticalImage: 'taticals/Thermal-Screen-Tactical.webp',
        implants: ['critical', 'critical'],
        implantNames: 'Supercommando + Squad Leader + Shock Trooper'
    },
    'powertech-ap': {
        name: 'Powertech - Advanced Prototype',
        role: 'dps',
        tactical: 'Energized Vambrace',
        tacticalImage: 'taticals/Energized-Vambrace.webp',
        implants: ['critical', 'critical'],
        implantNames: 'Shock Trooper + Mandalorian Armaments'
    },
    'powertech-pyrotech': {
        name: 'Powertech - Pyrotech',
        role: 'dps',
        tactical: 'Flame Dissipation',
        tacticalImage: 'taticals/Flame-Dissipation-Tactical-Icon.webp',
        implants: ['critical', 'critical'],
        implantNames: 'Shock Trooper + Mandalorian Armaments'
    },
    // Mercenary
    'mercenary-bodyguard': {
        name: 'Mercenary - Bodyguard',
        role: 'healer',
        tactical: 'SC-4 Treatment Scanner',
        tacticalImage: 'taticals/Running-Restoration-Tactical-Icon.webp',
        implants: ['critical', 'alacrity'],
        implantNames: 'Concentrated Fire + Overcharged Cell'
    },
    'mercenary-arsenal': {
        name: 'Mercenary - Arsenal',
        role: 'dps',
        tactical: 'Primed Ignition',
        tacticalImage: 'taticals/Burning-Bright.webp',
        implants: ['critical', 'critical'],
        implantNames: 'Concentrated Fire + Overcharged Cell',
        alacrityBuff: 3 // High Velocity Gas Cylinder passive
    },
    'mercenary-io': {
        name: 'Mercenary - Innovative Ordnance',
        role: 'dps',
        tactical: 'Energized Charges',
        tacticalImage: 'taticals/Energized-Charges.webp',
        implants: ['critical', 'critical'],
        implantNames: 'Concentrated Fire + Overcharged Cell'
    },

    // ========== REPUBLIC ==========
    // Guardian (mirror of Juggernaut)
    'guardian-defense': {
        name: 'Guardian - Defense',
        role: 'tank',
        tactical: 'Grit Teeth',
        tacticalImage: 'taticals/Grit-Teeth.webp',
        implants: ['critical', 'critical'],
        implantNames: 'Force Resistance + Retaliator + Second Wind'
    },
    'guardian-vigilance': {
        name: 'Guardian - Vigilance',
        role: 'dps',
        tactical: 'Hemophilic Slash (ST) / Cut to Pieces (AoE)',
        tacticalImage: 'taticals/Hemophilic-Slash.webp',
        tacticalAlt: 'taticals/Cut-To-Pieces.webp',
        implants: ['critical', 'critical'],
        implantNames: 'Fearless Victor + Champion\'s Precision'
    },
    'guardian-focus': {
        name: 'Guardian - Focus',
        role: 'dps',
        tactical: 'Cauterized Coronary',
        tacticalImage: 'taticals/Cauterized-Coronary.webp',
        implants: ['critical', 'critical'],
        implantNames: 'Fearless Victor + Champion\'s Precision'
    },
    // Sentinel (mirror of Marauder)
    'sentinel-watchman': {
        name: 'Sentinel - Watchman',
        role: 'dps',
        tactical: 'Spiteful Saber',
        tacticalImage: 'taticals/Spiteful-Saber.webp',
        implants: ['critical', 'alacrity'],
        implantNames: 'Dispatcher + Berserker\'s Call'
    },
    'sentinel-combat': {
        name: 'Sentinel - Combat',
        role: 'dps',
        tactical: 'Shard of Mortis',
        tacticalImage: 'taticals/Shard-of-Mortis.webp',
        implants: ['critical', 'critical'],
        implantNames: 'Fearless Victor + Dispatcher',
        alacrityBuff: 3 // Ataru Form passive
    },
    'sentinel-concentration': {
        name: 'Sentinel - Concentration',
        role: 'dps',
        tactical: 'Cauterized Coronary',
        tacticalImage: 'taticals/Cauterized-Coronary.webp',
        implants: ['critical', 'alacrity'],
        implantNames: 'Fearless Victor + Berserker\'s Call'
    },
    // Shadow (mirror of Assassin)
    'shadow-kinetic': {
        name: 'Shadow - Kinetic Combat',
        role: 'tank',
        tactical: 'Two Cloaks',
        tacticalImage: 'taticals/Two-Cloaks.webp',
        implants: ['critical', 'critical'],
        implantNames: 'Force Resistance + Dynamic Force + Ballast Point'
    },
    'shadow-infiltration': {
        name: 'Shadow - Infiltration',
        role: 'dps',
        tactical: 'The Awakened Flame',
        tacticalImage: 'taticals/The-Awakened-Flame.webp',
        implants: ['critical', 'critical'],
        implantNames: 'Dynamic Force + Force Training'
    },
    'shadow-serenity': {
        name: 'Shadow - Serenity',
        role: 'dps',
        tactical: 'Two Time Trouble',
        tacticalImage: 'taticals/Two-Time-Trouble.webp',
        implants: ['critical', 'critical'],
        implantNames: 'Dynamic Force + Force Training'
    },
    // Sage (mirror of Sorcerer)
    'sage-seer': {
        name: 'Sage - Seer',
        role: 'healer',
        tactical: 'One for All',
        tacticalImage: 'taticals/One-for-All.webp',
        implants: ['critical', 'alacrity'],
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
        implants: ['critical', 'critical'],
        implantNames: 'Locked and Loaded + Energy Regulators + Improved Targeting'
    },
    'gunslinger-saboteur': {
        name: 'Gunslinger - Saboteur',
        role: 'dps',
        tactical: 'Ruthless Interrogation',
        tacticalImage: 'taticals/Volatile-Strike.webp',
        implants: ['critical', 'critical'],
        implantNames: 'Locked and Loaded + Energy Regulators'
    },
    'gunslinger-dirtyfighting': {
        name: 'Gunslinger - Dirty Fighting',
        role: 'dps',
        tactical: 'Exploited Weakness (ST) / Airborne Agents (AoE)',
        tacticalImage: 'taticals/Exploited-Weakness-.webp',
        tacticalAlt: 'taticals/Airborne-Agents.webp',
        implants: ['critical', 'critical'],
        implantNames: 'Locked and Loaded + Improved Targeting + Energy Regulators'
    },
    // Scoundrel (mirror of Operative)
    'scoundrel-sawbones': {
        name: 'Scoundrel - Sawbones',
        role: 'healer',
        tactical: 'Critical Surgery',
        tacticalImage: 'taticals/Critical-Surgery.webp',
        implants: ['critical', 'alacrity'],
        implantNames: 'Tactician + Aggressive Treatment'
    },
    'scoundrel-scrapper': {
        name: 'Scoundrel - Scrapper',
        role: 'dps',
        tactical: 'Acid Lash (ST) / Explosive Cells (AoE)',
        tacticalImage: 'taticals/Acid-Lash.webp',
        tacticalAlt: 'taticals/Explosive-Cells.webp',
        implants: ['critical', 'critical'],
        implantNames: 'Locked and Loaded + Tactician'
    },
    'scoundrel-ruffian': {
        name: 'Scoundrel - Ruffian',
        role: 'dps',
        tactical: 'Synox Shots (ST) / Viral Elements (AoE)',
        tacticalImage: 'taticals/Catalyzed-Toxins.webp',
        tacticalAlt: 'taticals/Viral-Elements.webp',
        implants: ['critical', 'critical'],
        implantNames: 'Locked and Loaded + Tactician'
    },
    // Vanguard (mirror of Powertech)
    'vanguard-shieldspecialist': {
        name: 'Vanguard - Shield Specialist',
        role: 'tank',
        tactical: 'Thermal Screen',
        tacticalImage: 'taticals/Thermal-Screen-Tactical.webp',
        implants: ['critical', 'critical'],
        implantNames: 'Supercommando + Squad Leader + Shock Trooper'
    },
    'vanguard-tactics': {
        name: 'Vanguard - Tactics',
        role: 'dps',
        tactical: 'Energized Vambrace',
        tacticalImage: 'taticals/Energized-Vambrace.webp',
        implants: ['critical', 'critical'],
        implantNames: 'Shock Trooper + Mandalorian Armaments'
    },
    'vanguard-plasmatech': {
        name: 'Vanguard - Plasmatech',
        role: 'dps',
        tactical: 'Flame Dissipation',
        tacticalImage: 'taticals/Flame-Dissipation-Tactical-Icon.webp',
        implants: ['critical', 'critical'],
        implantNames: 'Shock Trooper + Mandalorian Armaments'
    },
    // Commando (mirror of Mercenary)
    'commando-combatmedic': {
        name: 'Commando - Combat Medic',
        role: 'healer',
        tactical: 'SC-4 Treatment Scanner',
        tacticalImage: 'taticals/Running-Restoration-Tactical-Icon.webp',
        implants: ['critical', 'alacrity'],
        implantNames: 'Concentrated Fire + Overcharged Cell'
    },
    'commando-gunnery': {
        name: 'Commando - Gunnery',
        role: 'dps',
        tactical: 'Primed Ignition',
        tacticalImage: 'taticals/Burning-Bright.webp',
        implants: ['critical', 'critical'],
        implantNames: 'Concentrated Fire + Overcharged Cell',
        alacrityBuff: 3 // Armor Piercing Cell passive
    },
    'commando-assaultspecialist': {
        name: 'Commando - Assault Specialist',
        role: 'dps',
        tactical: 'Energized Charges',
        tacticalImage: 'taticals/Energized-Charges.webp',
        implants: ['critical', 'critical'],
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

    // Update the tactical slot image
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

        // Update the tactical slot image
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
                indicator.classList.remove('critical', 'accuracy', 'alacrity');
                indicator.classList.add(augmentConfig[slotId].stat);
            }
        });
    }

    // Update display
    updateImplantIcons();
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
                indicator.classList.remove('critical', 'accuracy', 'alacrity');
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

// Go to Home (Custom Build mode)
function goToHome() {
    // Save current spec build before switching (if we have a current spec)
    if (currentSpec) {
        saveSpecBuild(currentSpec);
    }

    // Clear current spec
    currentSpec = null;

    // Remove active state from all specs
    document.querySelectorAll('.spec-item.active').forEach(item => {
        item.classList.remove('active');
    });

    // Set Home button as active
    const homeBtn = document.getElementById('homeBtn');
    if (homeBtn) {
        homeBtn.classList.add('active');
    }

    // Update header to show Custom Build
    document.querySelector('.character-name').textContent = 'CUSTOM BUILD';
    document.querySelector('.character-class').textContent = 'Augment Optimizer';

    // Hide role icon
    const roleIcon = document.getElementById('character-role-icon');
    if (roleIcon) {
        roleIcon.style.display = 'none';
    }

    // Reset tactical to default
    currentTactical = null;
    currentTacticalImage = 'taticals/Grit-Teeth.webp';
    const tacticalImg = document.getElementById('tactical-img');
    if (tacticalImg) {
        tacticalImg.src = 'taticals/Grit-Teeth.webp';
    }

    // Hide Lightning-specific GCD options
    updateGCDOptions();

    // Initialize with empty state
    initializeEmptyState();
    updateSpecSaveButton();
}

// Update Home button active state
function updateHomeButtonState(isHome) {
    const homeBtn = document.getElementById('homeBtn');
    if (homeBtn) {
        if (isHome) {
            homeBtn.classList.add('active');
        } else {
            homeBtn.classList.remove('active');
        }
    }
}

// Clear/Reset the calculator to initial state
function clearCalculator() {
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

// Initialize page with empty/default state
function initializeEmptyState() {
    // Reset all gear to empty state (no colored borders)
    GEAR_PIECES.forEach(piece => {
        const slot = document.getElementById(piece.id + '-slot');
        if (slot) {
            slot.className = 'gear-slot slot-empty';
        }
    });

    // Reset weapons to empty state
    WEAPON_PIECES.forEach(weapon => {
        const slot = document.getElementById(weapon.id + '-slot');
        if (slot) {
            slot.className = 'gear-slot slot-empty';
        }
    });

    // Reset implants to empty state
    ['implant1', 'implant2'].forEach(id => {
        const slot = document.getElementById(id + '-slot');
        if (slot) {
            slot.className = 'gear-slot slot-empty';
        }
    });

    // Reset augment indicators to neutral
    AUGMENT_SLOTS.forEach(slotId => {
        const indicator = document.getElementById('aug-' + slotId);
        if (indicator) {
            indicator.classList.remove('critical', 'accuracy', 'alacrity');
        }
    });

    // Clear stats display
    document.getElementById('criticalValue').textContent = '0';
    document.getElementById('accuracyValue').textContent = '0';
    document.getElementById('alacrityValue').textContent = '0';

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

    // Clear breakdown table
    const tbody = document.getElementById('breakdownTable');
    if (tbody) {
        tbody.innerHTML = '<tr><td colspan="4" style="text-align:center;color:#666;">Select a spec or click Optimize Build</td></tr>';
    }

    // Update threshold display
    updateThresholdDisplay();
}

// Initialize on DOM ready
document.addEventListener('DOMContentLoaded', function() {
    initAugmentConfig();
    loadBuildsFromLocalStorage();
    loadSpecBuildsFromLocalStorage();

    // Set initial header for Custom Build mode
    document.querySelector('.character-name').textContent = 'CUSTOM BUILD';
    document.querySelector('.character-class').textContent = 'Augment Optimizer';

    // Hide role icon initially
    const roleIcon = document.getElementById('character-role-icon');
    if (roleIcon) {
        roleIcon.style.display = 'none';
    }

    // Set Home button as active
    updateHomeButtonState(true);

    // Initialize with empty state - no build calculated
    initializeEmptyState();
    updateSpecSaveButton();
});
