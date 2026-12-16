/**
 * Lightweight accessible UI controls replacing full Preline bundle overhead:
 * - Mobile navbar collapse (.hs-collapse-toggle)
 * - Dropdown menus (.hs-dropdown-toggle)
 * - Accordions (.hs-accordion-toggle)
 * - Tabs ([data-hs-tab])
 */
export function initUIControls(): void {
  // 1. Mobile collapse toggles
  document.querySelectorAll<HTMLElement>('.hs-collapse-toggle').forEach(btn => {
    const targetSel = btn.getAttribute('data-hs-collapse');
    if (!targetSel) return;
    const target = document.querySelector<HTMLElement>(targetSel);
    if (!target) return;

    btn.addEventListener('click', () => {
      const isOpen = !target.classList.contains('hidden');
      target.classList.toggle('hidden', isOpen);
      target.classList.toggle('open', !isOpen);
      btn.classList.toggle('open', !isOpen);
      btn.setAttribute('aria-expanded', String(!isOpen));
    });
  });

  // 2. Dropdowns (LanguagePicker)
  const dropdowns = Array.from(document.querySelectorAll<HTMLElement>('.hs-dropdown'));
  dropdowns.forEach(wrapper => {
    const toggle = wrapper.querySelector<HTMLElement>('.hs-dropdown-toggle');
    const menu = wrapper.querySelector<HTMLElement>('.hs-dropdown-menu');
    if (!toggle || !menu) return;

    const close = () => {
      wrapper.classList.remove('open');
      menu.classList.add('hidden', 'opacity-0');
      menu.classList.remove('opacity-100');
      toggle.setAttribute('aria-expanded', 'false');
    };

    const open = () => {
      dropdowns.forEach(other => {
        if (other !== wrapper) {
          other.classList.remove('open');
          const m = other.querySelector<HTMLElement>('.hs-dropdown-menu');
          m?.classList.add('hidden', 'opacity-0');
          m?.classList.remove('opacity-100');
          other.querySelector('.hs-dropdown-toggle')?.setAttribute('aria-expanded', 'false');
        }
      });
      wrapper.classList.add('open');
      menu.classList.remove('hidden', 'opacity-0');
      menu.classList.add('opacity-100');
      toggle.setAttribute('aria-expanded', 'true');
    };

    toggle.setAttribute('aria-expanded', 'false');
    toggle.addEventListener('click', e => {
      e.stopPropagation();
      if (wrapper.classList.contains('open')) close();
      else open();
    });

    wrapper.addEventListener('keydown', e => {
      if (e.key === 'Escape') {
        close();
        toggle.focus();
      }
    });
  });

  document.addEventListener('click', e => {
    const target = e.target as Node | null;
    dropdowns.forEach(wrapper => {
      if (target && !wrapper.contains(target)) {
        wrapper.classList.remove('open');
        const menu = wrapper.querySelector<HTMLElement>('.hs-dropdown-menu');
        menu?.classList.add('hidden', 'opacity-0');
        menu?.classList.remove('opacity-100');
        wrapper.querySelector('.hs-dropdown-toggle')?.setAttribute('aria-expanded', 'false');
      }
    });
  });

  // 3. FAQ Accordions
  document.querySelectorAll<HTMLElement>('.hs-accordion-group').forEach(group => {
    const items = Array.from(group.querySelectorAll<HTMLElement>('.hs-accordion'));
    items.forEach(item => {
      const btn = item.querySelector<HTMLElement>('.hs-accordion-toggle');
      const panelId = btn?.getAttribute('aria-controls');
      const panel = panelId ? document.getElementById(panelId) : null;
      if (!btn || !panel) return;

      btn.addEventListener('click', () => {
        const isActive = item.classList.contains('active');
        items.forEach(other => {
          other.classList.remove('active');
          const oBtn = other.querySelector<HTMLElement>('.hs-accordion-toggle');
          const oId = oBtn?.getAttribute('aria-controls');
          const oPanel = oId ? document.getElementById(oId) : null;
          oBtn?.setAttribute('aria-expanded', 'false');
          oPanel?.classList.add('hidden');
        });

        if (!isActive) {
          item.classList.add('active');
          btn.setAttribute('aria-expanded', 'true');
          panel.classList.remove('hidden');
        }
      });
    });
  });

  // 4. Tabs
  document.querySelectorAll<HTMLElement>('[role="tablist"]').forEach(tablist => {
    const tabs = Array.from(tablist.querySelectorAll<HTMLElement>('[data-hs-tab]'));
    tabs.forEach(tab => {
      tab.addEventListener('click', () => {
        const targetSel = tab.getAttribute('data-hs-tab');
        if (!targetSel) return;

        tabs.forEach(other => {
          other.classList.remove('active');
          other.setAttribute('aria-selected', 'false');
          const otherSel = other.getAttribute('data-hs-tab');
          const otherPanel = otherSel ? document.querySelector<HTMLElement>(otherSel) : null;
          otherPanel?.classList.add('hidden');
        });

        tab.classList.add('active');
        tab.setAttribute('aria-selected', 'true');
        const targetPanel = document.querySelector<HTMLElement>(targetSel);
        targetPanel?.classList.remove('hidden');
      });
    });
  });
}
