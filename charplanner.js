// ============================================
// CHARPLANNER - Manual Gear Building Mode
// ============================================

// State Management
const charplannerState = {
    isActive: false,
    equippedItems: {
        head: null,
        chest: null,
        gloves: null,
        legs: null,
        boots: null,
        mainhand: null,
        offhand: null,
        earpiece: null,
        implant1: null,
        implant2: null,
        relic1: null,
        relic2: null,
        tactical: null
    },
    currentSlot: null,
    selectedItem: null,
    savedCalculatorState: null  // For preserving calculator state when switching modes
};

// Slot display names
const SLOT_DISPLAY_NAMES = {
    head: 'Head',
    chest: 'Chest',
    gloves: 'Gloves',
    legs: 'Legs',
    boots: 'Boots',
    mainhand: 'Main Hand',
    offhand: 'Off Hand',
    earpiece: 'Earpiece',
    implant1: 'Implant 1',
    implant2: 'Implant 2',
    relic1: 'Relic 1',
    relic2: 'Relic 2',
    tactical: 'Tactical'
};

// Slot icons for display
const SLOT_ICONS = {
    head: '🎭',
    chest: '👕',
    gloves: '🧤',
    legs: '👖',
    boots: '👢',
    mainhand: '⚔️',
    offhand: '🛡️',
    earpiece: '👂',
    implant1: '💊',
    implant2: '💊',
    relic1: '🔮',
    relic2: '🔮',
    tactical: '📜'
};

// ============================================
// MODE TOGGLE FUNCTIONS
// ============================================

function toggleCharplannerMode() {
    const toggle = document.getElementById('charplannerModeToggle');
    const indicator = document.getElementById('charplannerModeIndicator');

    charplannerState.isActive = toggle.checked;

    if (charplannerState.isActive) {
        // Entering Charplanner mode
        document.body.classList.add('charplanner-active');
        indicator.style.display = 'block';

        // Save current calculator state
        saveCalculatorState();

        // Initialize the gear database if not already done
        if (typeof initializeGearDatabase === 'function') {
            initializeGearDatabase();
        }

        // Populate source filter
        populateSourceFilter();

        // Add click handlers to gear slots
        addGearSlotClickHandlers();

        // Disable certain calculator controls
        disableCalculatorControls();

        console.log('Charplanner mode activated');
    } else {
        // Exiting Charplanner mode
        document.body.classList.remove('charplanner-active');
        indicator.style.display = 'none';

        // Close the panel if open
        closeCharplannerPanel();

        // Remove click handlers
        removeGearSlotClickHandlers();

        // Restore calculator state
        restoreCalculatorState();

        // Re-enable calculator controls
        enableCalculatorControls();

        console.log('Charplanner mode deactivated');
    }
}

function saveCalculatorState() {
    // Save current calculator configuration for restoration
    charplannerState.savedCalculatorState = {
        gearTier: document.getElementById('gearTier')?.value,
        implant1: document.getElementById('implant1')?.value,
        implant2: document.getElementById('implant2')?.value
    };
}

function restoreCalculatorState() {
    if (charplannerState.savedCalculatorState) {
        const state = charplannerState.savedCalculatorState;
        if (state.gearTier && document.getElementById('gearTier')) {
            document.getElementById('gearTier').value = state.gearTier;
        }
        if (state.implant1 && document.getElementById('implant1')) {
            document.getElementById('implant1').value = state.implant1;
        }
        if (state.implant2 && document.getElementById('implant2')) {
            document.getElementById('implant2').value = state.implant2;
        }
    }
}

function disableCalculatorControls() {
    // Disable Optimize Build button in charplanner mode
    const optimizeBtn = document.getElementById('optimizeBtn');
    if (optimizeBtn) {
        optimizeBtn.disabled = true;
        optimizeBtn.title = 'Not available in Charplanner mode';
    }
}

function enableCalculatorControls() {
    // Re-enable Optimize Build button
    const optimizeBtn = document.getElementById('optimizeBtn');
    if (optimizeBtn) {
        optimizeBtn.disabled = false;
        optimizeBtn.title = '';
    }
}

// ============================================
// GEAR SLOT CLICK HANDLERS
// ============================================

function addGearSlotClickHandlers() {
    const gearSlotIds = ['head', 'chest', 'gloves', 'legs', 'boots', 'mainhand', 'offhand', 'earpiece'];

    gearSlotIds.forEach(slotId => {
        const slot = document.getElementById(slotId + '-slot');
        if (slot) {
            slot.addEventListener('click', handleGearSlotClick);
            slot.style.cursor = 'pointer';
        }
    });

    // Also handle implants and relics from the fixed slots
    const fixedSlots = document.querySelectorAll('.fixed-slot');
    fixedSlots.forEach(slot => {
        const slotType = slot.getAttribute('data-slot');
        if (slotType) {
            slot.addEventListener('click', handleFixedSlotClick);
            slot.style.cursor = 'pointer';
        }
    });
}

function removeGearSlotClickHandlers() {
    const gearSlotIds = ['head', 'chest', 'gloves', 'legs', 'boots', 'mainhand', 'offhand', 'earpiece'];

    gearSlotIds.forEach(slotId => {
        const slot = document.getElementById(slotId + '-slot');
        if (slot) {
            slot.removeEventListener('click', handleGearSlotClick);
            slot.style.cursor = '';
        }
    });

    const fixedSlots = document.querySelectorAll('.fixed-slot');
    fixedSlots.forEach(slot => {
        slot.removeEventListener('click', handleFixedSlotClick);
        slot.style.cursor = '';
    });
}

function handleGearSlotClick(event) {
    if (!charplannerState.isActive) return;

    event.preventDefault();
    event.stopPropagation();

    const slotId = this.id.replace('-slot', '');
    openCharplannerPanel(slotId);
}

function handleFixedSlotClick(event) {
    if (!charplannerState.isActive) return;

    event.preventDefault();
    event.stopPropagation();

    const slotType = this.getAttribute('data-slot');
    if (slotType) {
        openCharplannerPanel(slotType);
    }
}

// ============================================
// PANEL FUNCTIONS
// ============================================

function openCharplannerPanel(slotId) {
    charplannerState.currentSlot = slotId;
    charplannerState.selectedItem = null;

    const panel = document.getElementById('charplannerPanel');
    const title = document.getElementById('charplannerSlotTitle');
    const equipBtn = document.getElementById('charplannerEquipBtn');

    // Update title
    title.textContent = 'Select ' + (SLOT_DISPLAY_NAMES[slotId] || slotId);

    // Reset selection
    equipBtn.disabled = true;
    document.getElementById('charplannerPreview').innerHTML = '<div class="preview-empty">Click an item to preview</div>';

    // Highlight current slot
    highlightCurrentSlot(slotId);

    // Update filters based on slot type
    updateFiltersForSlot(slotId);

    // Populate item list
    updateCharplannerItemList();

    // Open panel
    panel.classList.add('open');
}

function closeCharplannerPanel() {
    const panel = document.getElementById('charplannerPanel');
    panel.classList.remove('open');

    // Remove slot highlight
    clearSlotHighlights();

    charplannerState.currentSlot = null;
    charplannerState.selectedItem = null;
}

function highlightCurrentSlot(slotId) {
    clearSlotHighlights();

    // Try gear slot
    let slot = document.getElementById(slotId + '-slot');
    if (!slot) {
        // Try fixed slot
        slot = document.querySelector(`.fixed-slot[data-slot="${slotId}"]`);
    }

    if (slot) {
        slot.classList.add('slot-selected');
    }
}

function clearSlotHighlights() {
    document.querySelectorAll('.slot-selected').forEach(el => {
        el.classList.remove('slot-selected');
    });
}

// ============================================
// FILTER FUNCTIONS
// ============================================

function populateSourceFilter() {
    const sourceFilter = document.getElementById('sourceFilter');
    if (!sourceFilter) return;

    sourceFilter.innerHTML = '<option value="">All Sources</option>';

    for (const [key, source] of Object.entries(GEAR_SOURCES)) {
        const option = document.createElement('option');
        option.value = key;
        option.textContent = source.fullName;
        sourceFilter.appendChild(option);
    }
}

function updateFiltersForSlot(slotId) {
    const tertiaryFilter = document.getElementById('tertiaryFilter');
    if (!tertiaryFilter) return;

    // Show/hide tank options based on spec
    const isTank = typeof isTankSpec === 'function' && isTankSpec();
    const tankOptions = tertiaryFilter.querySelectorAll('option[value="shield"], option[value="absorb"]');

    tankOptions.forEach(opt => {
        opt.style.display = isTank ? '' : 'none';
    });

    // Reset filter to "All"
    tertiaryFilter.value = '';

    // Update rating filter based on selected source
    updateRatingFilter();
}

function updateRatingFilter() {
    const sourceFilter = document.getElementById('sourceFilter');
    const ratingFilter = document.getElementById('ratingFilter');
    if (!ratingFilter) return;

    const selectedSource = sourceFilter?.value;

    ratingFilter.innerHTML = '<option value="">All Ratings</option>';

    if (selectedSource && GEAR_SOURCES[selectedSource]) {
        const source = GEAR_SOURCES[selectedSource];
        for (let rating = source.ratingRange[0]; rating <= source.ratingRange[1]; rating += 2) {
            const option = document.createElement('option');
            option.value = rating;
            option.textContent = 'iR ' + rating;
            ratingFilter.appendChild(option);
        }
    } else {
        // All ratings from 322 to 344
        for (let rating = 322; rating <= 344; rating += 2) {
            const option = document.createElement('option');
            option.value = rating;
            option.textContent = 'iR ' + rating;
            ratingFilter.appendChild(option);
        }
    }
}

// ============================================
// ITEM LIST FUNCTIONS
// ============================================

function updateCharplannerItemList() {
    const itemList = document.getElementById('charplannerItemList');
    if (!itemList) return;

    const slotId = charplannerState.currentSlot;
    if (!slotId) {
        itemList.innerHTML = '<div class="preview-empty">Select a slot first</div>';
        return;
    }

    // Get filter values
    const sourceFilter = document.getElementById('sourceFilter')?.value || '';
    const ratingFilter = document.getElementById('ratingFilter')?.value || '';
    const tertiaryFilter = document.getElementById('tertiaryFilter')?.value || '';

    // Update rating filter when source changes
    if (sourceFilter) {
        updateRatingFilter();
    }

    let items = [];

    // Determine item type based on slot
    if (['head', 'chest', 'gloves', 'legs', 'boots', 'earpiece'].includes(slotId)) {
        items = filterGearItems({
            slot: slotId,
            source: sourceFilter || null,
            rating: ratingFilter ? parseInt(ratingFilter) : null,
            tertiaryStat: tertiaryFilter || null
        });
    } else if (['mainhand', 'offhand'].includes(slotId)) {
        items = filterWeapons(slotId, {
            source: sourceFilter || null,
            rating: ratingFilter ? parseInt(ratingFilter) : null
        });
    } else if (['implant1', 'implant2'].includes(slotId)) {
        items = filterImplants({
            tertiaryStat: tertiaryFilter || null,
            rating: ratingFilter ? parseInt(ratingFilter) : null
        });
    } else if (['relic1', 'relic2'].includes(slotId)) {
        items = filterRelics({
            rating: ratingFilter ? parseInt(ratingFilter) : null
        });
    }

    // Render items
    if (items.length === 0) {
        itemList.innerHTML = '<div class="preview-empty">No items match filters</div>';
        return;
    }

    itemList.innerHTML = '';

    items.forEach(item => {
        const itemEl = createItemElement(item);
        itemList.appendChild(itemEl);
    });
}

function createItemElement(item) {
    const div = document.createElement('div');
    div.className = 'charplanner-item';
    div.setAttribute('data-item-id', item.id);

    // Icon
    const iconDiv = document.createElement('div');
    iconDiv.className = 'item-icon';
    iconDiv.textContent = SLOT_ICONS[item.slot] || '📦';

    // Info section
    const infoDiv = document.createElement('div');
    infoDiv.className = 'item-info';

    // Name with rarity color
    const nameDiv = document.createElement('div');
    nameDiv.className = 'item-name rarity-' + item.rarity;
    nameDiv.textContent = item.name;

    // Details (source + rating)
    const detailsDiv = document.createElement('div');
    detailsDiv.className = 'item-details';
    const sourceName = item.source && GEAR_SOURCES[item.source] ? GEAR_SOURCES[item.source].name : '';
    detailsDiv.textContent = (sourceName ? sourceName + ' - ' : '') + 'iR ' + item.rating;

    // Stats summary
    const statsDiv = document.createElement('div');
    statsDiv.className = 'item-stats';

    const stats = item.stats;
    const statParts = [];
    if (stats.mastery) statParts.push(stats.mastery + ' Mas');
    if (stats.power) statParts.push(stats.power + ' Pow');
    if (stats.endurance) statParts.push(stats.endurance + ' End');
    if (item.tertiaryStat && stats.tertiary) {
        const tertiaryName = item.tertiaryStat.charAt(0).toUpperCase() + item.tertiaryStat.slice(1, 4);
        statParts.push(stats.tertiary + ' ' + tertiaryName);
    }
    statsDiv.textContent = statParts.join(' | ');

    infoDiv.appendChild(nameDiv);
    infoDiv.appendChild(detailsDiv);
    infoDiv.appendChild(statsDiv);

    div.appendChild(iconDiv);
    div.appendChild(infoDiv);

    // Click handler
    div.addEventListener('click', () => selectCharplannerItem(item, div));

    return div;
}

function selectCharplannerItem(item, element) {
    // Remove previous selection
    document.querySelectorAll('.charplanner-item.selected').forEach(el => {
        el.classList.remove('selected');
    });

    // Add selection to clicked item
    element.classList.add('selected');

    charplannerState.selectedItem = item;

    // Update preview
    updateItemPreview(item);

    // Enable equip button
    document.getElementById('charplannerEquipBtn').disabled = false;
}

function updateItemPreview(item) {
    const preview = document.getElementById('charplannerPreview');
    if (!preview) return;

    const stats = item.stats;

    let html = `
        <div class="item-name rarity-${item.rarity}" style="font-size: 12px; margin-bottom: 8px;">${item.name}</div>
        <div style="font-size: 10px; color: #888; margin-bottom: 5px;">Item Rating ${item.rating}</div>
        <div style="font-size: 10px; color: #96D6F1;">
    `;

    if (stats.mastery) html += `<div>+${stats.mastery} Mastery</div>`;
    if (stats.power) html += `<div>+${stats.power} Power</div>`;
    if (stats.endurance) html += `<div>+${stats.endurance} Endurance</div>`;
    if (item.tertiaryStat && stats.tertiary) {
        const tertiaryName = item.tertiaryStat.charAt(0).toUpperCase() + item.tertiaryStat.slice(1);
        html += `<div>+${stats.tertiary} ${tertiaryName}</div>`;
    }

    html += '</div>';

    // Add set bonus or proc effect if present
    if (item.setBonus) {
        html += `
            <div style="margin-top: 8px; padding-top: 8px; border-top: 1px solid #1a4a6a;">
                <div style="color: #ffc107; font-size: 10px; margin-bottom: 3px;">${item.setBonus.name}</div>
                <div style="color: #4caf50; font-size: 9px;">${item.setBonus.effect}</div>
            </div>
        `;
    }

    if (item.procEffect) {
        html += `
            <div style="margin-top: 8px; padding-top: 8px; border-top: 1px solid #1a4a6a;">
                <div style="color: #ff9800; font-size: 9px; margin-bottom: 3px;">${item.procEffect.trigger}</div>
                <div style="color: #4caf50; font-size: 9px;">${item.procEffect.effect}</div>
                <div style="color: #888; font-size: 8px;">CD: ${item.procEffect.cooldown}</div>
            </div>
        `;
    }

    preview.innerHTML = html;
}

// ============================================
// EQUIP FUNCTIONS
// ============================================

function equipSelectedItem() {
    const item = charplannerState.selectedItem;
    const slotId = charplannerState.currentSlot;

    if (!item || !slotId) return;

    // Store item in state
    charplannerState.equippedItems[slotId] = item;

    // Update slot visual
    updateSlotVisual(slotId, item);

    // Recalculate stats
    calculateCharplannerStats();

    // Close panel
    closeCharplannerPanel();
}

function updateSlotVisual(slotId, item) {
    // Try gear slot first
    let slot = document.getElementById(slotId + '-slot');

    if (slot) {
        // Update gear slot
        slot.classList.remove('slot-empty');

        // Update the slot icon/visual
        const icon = slot.querySelector('.slot-icon');
        if (icon) {
            icon.classList.add('rarity-' + item.rarity);
        }

        // Update the tertiary stat display
        const statLabel = slot.querySelector('.tertiary-stat');
        if (statLabel && item.tertiaryStat) {
            statLabel.textContent = item.tertiaryStat.charAt(0).toUpperCase() + item.tertiaryStat.slice(1);
            statLabel.className = 'tertiary-stat stat-' + item.tertiaryStat;
        }

        // Update hidden select for integration with existing calculator
        const hiddenSelect = document.getElementById(slotId.replace('-slot', ''));
        if (hiddenSelect && item.tertiaryStat) {
            hiddenSelect.value = item.tertiaryStat;
        }
    } else {
        // Try fixed slot
        slot = document.querySelector(`.fixed-slot[data-slot="${slotId}"]`);
        if (slot) {
            slot.classList.remove('slot-empty');

            const icon = slot.querySelector('.slot-icon');
            if (icon) {
                icon.classList.add('rarity-' + item.rarity);
            }
        }
    }
}

// ============================================
// STATS CALCULATION
// ============================================

function calculateCharplannerStats() {
    if (!charplannerState.isActive) return;

    // Start with base character stats (level 80)
    const totalStats = {
        mastery: 1000,    // Base mastery
        power: 0,
        endurance: 900,   // Base endurance
        critical: 0,
        alacrity: 0,
        accuracy: 0,
        shield: 0,
        absorb: 0
    };

    // Sum stats from all equipped items
    for (const [slot, item] of Object.entries(charplannerState.equippedItems)) {
        if (item && item.stats) {
            totalStats.mastery += item.stats.mastery || 0;
            totalStats.power += item.stats.power || 0;
            totalStats.endurance += item.stats.endurance || 0;

            // Add tertiary stat
            if (item.tertiaryStat && item.stats.tertiary) {
                totalStats[item.tertiaryStat] += item.stats.tertiary;
            }
        }
    }

    // Add augment stats if the function exists
    if (typeof calculateAugmentTotalStats === 'function') {
        // Get augment tier
        const augmentTier = document.getElementById('augmentTier')?.value || 'superior_86';

        // Get augment counts from UI
        const critAugEl = document.getElementById('critAugments');
        const accAugEl = document.getElementById('accAugments');
        const alaAugEl = document.getElementById('alaAugments');
        const shieldAugEl = document.getElementById('shieldAugments');
        const absorbAugEl = document.getElementById('absorbAugments');

        const augmentCounts = {
            critical: critAugEl ? parseInt(critAugEl.textContent) || 0 : 0,
            accuracy: accAugEl ? parseInt(accAugEl.textContent) || 0 : 0,
            alacrity: alaAugEl ? parseInt(alaAugEl.textContent) || 0 : 0,
            shield: shieldAugEl ? parseInt(shieldAugEl.textContent) || 0 : 0,
            absorb: absorbAugEl ? parseInt(absorbAugEl.textContent) || 0 : 0,
            versatile: 0,
            redoubt: 0
        };

        const augmentStats = calculateAugmentTotalStats(augmentTier, augmentCounts);
        if (augmentStats) {
            totalStats.mastery += augmentStats.mastery || 0;
            totalStats.power += augmentStats.power || 0;
            totalStats.endurance += augmentStats.endurance || 0;
            totalStats.critical += augmentStats.critical || 0;
            totalStats.alacrity += augmentStats.alacrity || 0;
            totalStats.accuracy += augmentStats.accuracy || 0;
            totalStats.shield += augmentStats.shield || 0;
            totalStats.absorb += augmentStats.absorb || 0;
        }
    }

    // Add datacron buffs if available
    if (typeof getDatacronBuffs === 'function') {
        const datacronBuffs = getDatacronBuffs();
        totalStats.mastery += datacronBuffs.mastery || 0;
        totalStats.endurance += datacronBuffs.endurance || 0;
    }

    // Add stim stats
    const stim = document.getElementById('stim')?.value || '';
    if (typeof STIM_STATS !== 'undefined') {
        const stimStats = STIM_STATS[stim] || STIM_STATS[''] || { accuracy: 0, critical: 0 };
        totalStats.accuracy += stimStats.accuracy || 0;
        totalStats.critical += stimStats.critical || 0;
    }

    // Add crystal stats
    const crystals = document.getElementById('crystals')?.value || '';
    if (typeof CRYSTAL_STATS !== 'undefined') {
        const crystalStats = CRYSTAL_STATS[crystals] || CRYSTAL_STATS[''] || { critical: 0 };
        totalStats.critical += crystalStats.critical || 0;
    }

    // Update the stats display
    updateCharplannerStatsDisplay(totalStats);
}

function updateCharplannerStatsDisplay(stats) {
    // Use the same element IDs as calculator.js
    // Update main stats
    const masteryEl = document.getElementById('calcMastery');
    const enduranceEl = document.getElementById('calcEndurance');
    const powerEl = document.getElementById('calcPower');

    if (masteryEl) masteryEl.textContent = stats.mastery.toLocaleString();
    if (enduranceEl) enduranceEl.textContent = stats.endurance.toLocaleString();
    if (powerEl) powerEl.textContent = stats.power.toLocaleString();

    // Calculate health (base formula: endurance * 10 + base)
    const baseHealth = 14970; // Level 80 base
    const health = Math.floor(stats.endurance * 10 + baseHealth);
    const healthEl = document.getElementById('calcHealth');
    if (healthEl) healthEl.textContent = health.toLocaleString();

    // Update tertiary ratings
    const critRatingEl = document.getElementById('calcCriticalRating');
    const alacrityRatingEl = document.getElementById('calcAlacrityRating');
    const accuracyRatingEl = document.getElementById('calcAccuracyRating');

    if (critRatingEl) critRatingEl.textContent = stats.critical.toLocaleString();
    if (alacrityRatingEl) alacrityRatingEl.textContent = stats.alacrity.toLocaleString();
    if (accuracyRatingEl) accuracyRatingEl.textContent = stats.accuracy.toLocaleString();

    // Calculate and display percentages
    if (typeof getAccuracyPercent === 'function') {
        const accPercent = getAccuracyPercent(stats.accuracy);
        const accuracyPercEl = document.getElementById('calcAccuracyPercent');
        if (accuracyPercEl) accuracyPercEl.textContent = accPercent.toFixed(2) + '%';
    }

    if (typeof getAlacrityPercent === 'function') {
        const alacPercent = getAlacrityPercent(stats.alacrity);
        const alacrityPercEl = document.getElementById('calcAlacrityPercent');
        if (alacrityPercEl) alacrityPercEl.textContent = alacPercent.toFixed(2) + '%';
    }

    // Calculate crit chance (requires mastery too)
    if (typeof calculateCritChance === 'function') {
        const critChance = calculateCritChance(stats.critical, stats.mastery);
        const critChanceEl = document.getElementById('calcCritChance');
        if (critChanceEl) critChanceEl.textContent = critChance.toFixed(2) + '%';
    }

    // Calculate crit multiplier
    if (typeof calculateCritMultiplier === 'function') {
        const critMult = calculateCritMultiplier(stats.critical);
        const critMultEl = document.getElementById('calcCritMultiplier');
        if (critMultEl) critMultEl.textContent = critMult.toFixed(2) + '%';
    }

    // Update tank stats if applicable
    if (typeof isTankSpec === 'function' && isTankSpec()) {
        const shieldRatingEl = document.getElementById('calcShieldRating');
        const absorbRatingEl = document.getElementById('calcAbsorbRating');

        if (shieldRatingEl) shieldRatingEl.textContent = stats.shield.toLocaleString();
        if (absorbRatingEl) absorbRatingEl.textContent = stats.absorb.toLocaleString();
    }
}

// ============================================
// INITIALIZATION
// ============================================

function initCharplanner() {
    // Ensure the toggle reflects the current state
    const toggle = document.getElementById('charplannerModeToggle');
    if (toggle) {
        toggle.checked = charplannerState.isActive;
    }

    console.log('Charplanner module initialized');
}

// Initialize when DOM is ready
if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', initCharplanner);
} else {
    initCharplanner();
}
