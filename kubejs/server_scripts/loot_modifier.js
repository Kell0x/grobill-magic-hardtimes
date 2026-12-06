LootJS.modifiers((event) => {
  event
    .addLootTableModifier(/^minecraft:chests\/.*/)
    .removeLoot('kubejs:pov_interplanaire')
    .removeLoot('kubejs:bloodied_wedding_ring')
    .removeLoot('kubejs:adelm_scroll')
    .removeLoot('kubejs:overworld_scroll')
    .removeLoot('kubejs:nether_scroll')
    .removeLoot('kubejs:end_scroll')
    .removeLoot('kubejs:noosphere_scroll')
    .removeLoot('kubejs:deep_noosphere_scroll')
    .removeLoot('kubejs:au_dela_scroll')
    .removeLoot('kubejs:overworld11_scroll')
    .removeLoot('kubejs:life_essence_block_oc')
    .removeLoot('kubejs:life_essence_block')
    .removeLoot('kubejs:soul_registry')
    .removeLoot('kubejs:resurrection_altar')
    .removeLoot('kubejs:portoloin')
});

ServerEvents.tags('item', event => {
    const lootTag = 'irons_spellbooks:lootable_focus';
    const excludedItem = 'kubejs:pov_interplanaire';

    // Récupère les objets du tag, y compris les tags imbriqués
    const items = event.get(lootTag).getObjectIds();

    // Vide le tag de loot
    event.removeAll(lootTag);

    // Reconstitue le tag sans notre objet
    items.forEach(id => {
        if (String(id) !== excludedItem) {
            event.add(lootTag, id);
        }
    });
});
