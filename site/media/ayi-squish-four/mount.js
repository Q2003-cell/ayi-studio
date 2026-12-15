// Mount the tested squish widget only when its hobbies tile is visible.
(() => {
  'use strict';

  const mountScript = document.currentScript;
  const widgetUrl = new URL('widget.js?v=20261215-loadfix', mountScript.src).href;
  const selector = '.squish-slot[data-squish-mount]';
  let bundle = null;

  function setStatus(slot, message, canRetry = false) {
    const state = document.createElement('div');
    state.className = 'squish-state';
    const label = document.createElement('span');
    label.textContent = message;
    state.append(label);
    if (canRetry) {
      const retry = document.createElement('button');
      retry.type = 'button';
      retry.textContent = '重试加载';
      retry.addEventListener('click', () => mount(slot, true), { once: true });
      state.append(retry);
    }
    slot.replaceChildren(state);
  }

  function loadWidget(retry = false) {
    if (customElements.get('ayi-squish')) return Promise.resolve();
    if (!bundle || retry) {
      bundle = new Promise((resolve, reject) => {
        const script = document.createElement('script');
        let settled = false;
        const finish = error => {
          if (settled) return;
          settled = true;
          clearTimeout(timer);
          if (error) {
            script.remove();
            reject(error);
          } else if (customElements.get('ayi-squish')) resolve();
          else reject(new Error('捏捏组件没有完成初始化'));
        };
        const timer = setTimeout(() => finish(new Error('捏捏组件加载超时')), 18000);
        script.src = widgetUrl;
        script.onload = () => finish();
        script.onerror = () => finish(new Error('捏捏组件资源加载失败'));
        document.head.appendChild(script);
      }).catch(error => {
        bundle = null;
        throw error;
      });
    }
    return bundle;
  }

  async function mount(slot, retry = false) {
    if (!slot.isConnected || slot.closest('#panel')?.getAttribute('aria-hidden') === 'true') return;
    slot.dataset.state = 'loading';
    setStatus(slot, '正在准备脆皮捏捏…');
    try {
      await loadWidget(retry);
      if (!slot.isConnected) return;
      const widget = document.createElement('ayi-squish');
      widget.style.cssText = 'flex:1 0 auto;align-self:stretch;width:100%;min-width:0;';
      widget.addEventListener('squish-error', () => {
        slot.dataset.state = 'error';
        setStatus(slot, '脆皮捏捏暂时没有加载成功。', true);
      }, { once: true });
      slot.replaceChildren(widget);
      if (slot.dataset.state !== 'error' && widget.dataset.state !== 'failed') {
        slot.dataset.state = 'ready';
      }
    } catch (error) {
      console.warn('[ayi-squish]', error);
      slot.dataset.state = 'error';
      setStatus(slot, '脆皮捏捏暂时没有加载成功。', true);
    }
  }

  const watched = new WeakSet();
  const observer = window.IntersectionObserver ? new IntersectionObserver(entries => {
    for (const entry of entries) {
      if (!entry.isIntersecting) continue;
      observer.unobserve(entry.target);
      watched.delete(entry.target);
      mount(entry.target);
    }
  }, { rootMargin: '240px' }) : null;

  function scan() {
    document.querySelectorAll(selector).forEach(slot => {
      if (watched.has(slot) || ['loading', 'ready', 'error'].includes(slot.dataset.state) || slot.closest('#panel')?.getAttribute('aria-hidden') === 'true') return;
      if (!observer) {
        mount(slot);
        return;
      }
      watched.add(slot);
      observer.observe(slot);
    });
  }

  new MutationObserver(scan).observe(document.body, { childList: true, subtree: true });
  scan();
})();
