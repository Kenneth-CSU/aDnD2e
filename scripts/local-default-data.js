(() => {
  const byPath = {
    'data/armour.json': () => window.ADND_DEFAULT_ARMOUR,
    'data/armourTraitTrace.json': () => window.ADND_DEFAULT_ARMOUR_TRAIT_TRACE,
    'data/bookCorpusTrace.json': () => window.ADND_DEFAULT_BOOK_CORPUS_TRACE,
    'data/classTraitTrace.json': () => window.ADND_DEFAULT_CLASS_TRAIT_TRACE,
    'data/classes.json': () => window.ADND_DEFAULT_CLASSES,
    'data/clericSpells.json': () => window.ADND_DEFAULT_CLERIC_SPELLS,
    'data/itemClassifications.json': () => window.ADND_DEFAULT_ITEM_CLASSIFICATIONS,
    'data/items.json': () => window.ADND_DEFAULT_ITEMS,
    'data/itemsTraitTrace.json': () => window.ADND_DEFAULT_ITEMS_TRAIT_TRACE,
    'data/proficiencies.json': () => window.ADND_DEFAULT_PROFICIENCIES,
    'data/races.json': () => window.ADND_DEFAULT_RACES,
    'data/weaponProficiencies.json': () => window.ADND_DEFAULT_WEAPON_PROFICIENCIES,
    'data/weapons.json': () => window.ADND_DEFAULT_WEAPONS,
    'data/weaponsTraitTrace.json': () => window.ADND_DEFAULT_WEAPONS_TRAIT_TRACE,
    'data/wizardSpells.json': () => window.ADND_DEFAULT_WIZARD_SPELLS
  };

  function normalizePath(pathLike) {
    if (!pathLike) return '';
    let path = String(pathLike).trim();
    if (!path) return '';
    if (/^https?:\/\//i.test(path) || /^file:\/\//i.test(path)) {
      try {
        const u = new URL(path);
        path = u.pathname.replace(/^\/+/, '');
      } catch (_) {}
    }
    path = path.replace(/^\.\//, '').replace(/^\/+/, '');
    const dataIdx = path.lastIndexOf('data/');
    if (dataIdx >= 0) {
      path = path.slice(dataIdx);
    }
    return path;
  }

  function getDefaultData(pathLike) {
    const normalized = normalizePath(pathLike);
    const getter = byPath[normalized];
    if (!getter) return null;
    const value = getter();
    if (value == null) return null;
    try {
      return JSON.parse(JSON.stringify(value));
    } catch (_) {
      return value;
    }
  }

  window.getAdndDefaultData = getDefaultData;
})();
