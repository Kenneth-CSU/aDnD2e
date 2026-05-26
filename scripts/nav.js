(() => {
  const links = [
    { href: 'index.html', label: 'Character' },
    { href: 'races.html', label: 'Races' },
    { href: 'classes.html', label: 'Classes' },
    { href: 'wizardSpells.html', label: 'Wizard Spells' },
    { href: 'clericSpells.html', label: 'Cleric Spells' },
    { href: 'weapons.html', label: 'Weapons' },
    { href: 'armour.html', label: 'Armour' },
    { href: 'items.html', label: 'Items' },
    { href: 'itemMechanics.html', label: 'Item Mechanics' },
    { href: 'proficiencies.html', label: 'Proficiencies' },
    { href: 'combat.html', label: 'Combat' },
    { href: 'crafting.html', label: 'Crafting' },
    { href: 'campaign.html', label: 'Campaign' },
    { href: 'admin.html', label: 'Admin' }
  ];

  function currentPage() {
    const raw = (window.location.pathname || '').split('/').pop();
    return raw || 'index.html';
  }

  function renderNavigation() {
    const root = document.getElementById('nav-root') || document.querySelector('nav');
    if (!root) return;

    const page = currentPage();
    const linksHtml = links.map(link => '<a href="' + link.href + '" class="' + (link.href === page ? 'current' : '') + '">' + link.label + '</a>').join('');
    root.innerHTML = '<nav class="adnd-nav" aria-label="Main navigation">'
      + '<button type="button" class="adnd-nav-toggle" aria-expanded="false" aria-controls="adnd-nav-links">Menu</button>'
      + '<div id="adnd-nav-links" class="adnd-nav-links">' + linksHtml + '</div>'
      + '</nav>';

    const nav = root.querySelector('.adnd-nav');
    const toggle = root.querySelector('.adnd-nav-toggle');
    if (nav && toggle) {
      toggle.addEventListener('click', () => {
        const open = nav.classList.toggle('open');
        toggle.setAttribute('aria-expanded', String(open));
      });
    }
  }

  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', renderNavigation);
  } else {
    renderNavigation();
  }
})();
