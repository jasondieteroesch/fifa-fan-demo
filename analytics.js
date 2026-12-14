/* Only the verified, public Analytics ingestion key belongs in config.js. */
(() => {
  const cfg = window.FIFA_CONFIG;
  const app = /\/app\/?(?:index\.html)?$/.test(location.pathname);
  const origin = sessionStorage.getItem('fifa-origin') || 'live_demo';
  let uid = localStorage.getItem('fifa-uid');
  if (!uid) { uid = 'fifa-demo-' + crypto.randomUUID(); localStorage.setItem('fifa-uid', uid); }
  const script = (src) => new Promise((resolve, reject) => {
    const s = document.createElement('script'); s.src = src; s.onload = resolve; s.onerror = reject; document.head.append(s);
  });
  let pending = [], ready = false;
  window.FifaAnalytics = {
    userId: () => uid,
    nativeExperiment: null,
    track(name, properties = {}) {
      const p = { synthetic: true, data_origin: origin, dataset_version: cfg.datasetVersion,
        surface: app ? 'app' : 'web', 'Oberfläche': app ? 'App-Simulation' : 'Website',
        'Lieblingsteam': localStorage.getItem('fifa-team') || 'Noch nicht gewählt',
        'Gerät': innerWidth < 700 ? 'Mobilgerät' : 'Desktop',
        presentation_mode: sessionStorage.getItem('fifa-preview-variant') ? 'forced_preview' : 'standard', ...properties };
      document.dispatchEvent(new CustomEvent('fifa:event', { detail: { name, properties: p, user_id: uid } }));
      if (!ready) { pending.push([name, p]); return; }
      amplitude.track(name, p);
    },
    async variant(surface) {
      const forced = sessionStorage.getItem('fifa-preview-variant');
      if (forced) return { value: forced, native: false };
      await window.FIFA_SDK_READY;
      const client = this.nativeExperiment;
      if (client && surface === 'app') {
        const result = client.variant('fifa-app-direkte-aktivierung');
        if (['control','treatment'].includes(result.value)) return { value: result.value, native: true };
      }
      // A native web experiment can apply this DOM treatment; no fabricated exposures.
      return { value: document.documentElement.dataset.fifaVariant || 'control', native: false };
    }
  };
  window.FIFA_SDK_READY = (async () => {
    if (!cfg.apiKey) return { connected: false, reason: 'Ingestion-Key noch nicht konfiguriert' };
    try {
      await script('https://cdn.amplitude.com/libs/analytics-browser-2.54.0-min.js.gz');
      await script('https://cdn.amplitude.com/libs/plugin-session-replay-browser-1.39.4-min.js.gz');
      await script('https://cdn.eu.amplitude.com/script/' + encodeURIComponent(cfg.apiKey) + '.engagement.js').catch(() => console.warn('Guides & Surveys SDK derzeit nicht verfügbar; Analytics und Replay starten separat.'));
      amplitude.add(sessionReplay.plugin({ sampleRate: 1 }));
      if (window.engagement?.plugin) amplitude.add(window.engagement.plugin({ serverZone: 'EU', locale: 'de-DE' }));
      amplitude.add({ name: 'fifa-demo-identity', type: 'enrichment', setup: async () => {}, execute: async (event) => {
        // DemoBot's bundled preview uses the literal shared id "preview". Keep a fresh
        // site-owned identity per browser context while preserving it across Web/App.
        if (event.user_id === 'preview') event.user_id = uid;
        else if (event.user_id && event.user_id !== uid) { uid = event.user_id; localStorage.setItem('fifa-uid', uid); }
        return event;
      } });
      await amplitude.init(cfg.apiKey, uid, { serverZone: 'EU', autocapture: { elementInteractions: true, pageViews: false },
        defaultTracking: false }).promise;
      ready = true;
      pending.splice(0).forEach(([n,p]) => amplitude.track(n,p));
      if (app && cfg.experimentDeploymentKey) {
        await script('https://unpkg.com/@amplitude/experiment-js-client@1.25.0/dist/experiment.umd.js');
        const client = Experiment.initializeWithAmplitudeAnalytics(cfg.experimentDeploymentKey, { serverZone: 'eu' });
        await client.fetch(); window.FifaAnalytics.nativeExperiment = client;
      }
      if (!app && cfg.webExperimentScript && !sessionStorage.getItem('fifa-preview-variant')) await script(cfg.webExperimentScript);
      return { connected: true };
    } catch (error) { console.error('FIFA SDK konnte nicht vollständig starten', error); return { connected: ready, error: String(error) }; }
  })();
})();
