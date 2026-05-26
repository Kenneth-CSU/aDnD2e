(() => {
  if (typeof window.fetch !== 'function') return;
  const originalFetch = window.fetch.bind(window);

  window.fetch = async function patchedFetch(input, init) {
    const url = typeof input === 'string' ? input : ((input && input.url) || '');
    if (window.getAdndDefaultData && window.location && window.location.protocol === 'file:') {
      const fallback = window.getAdndDefaultData(url);
      if (fallback != null) {
        return new Response(JSON.stringify(fallback), {
          status: 200,
          headers: { 'Content-Type': 'application/json; charset=utf-8' }
        });
      }
    }
    return originalFetch(input, init);
  };
})();
