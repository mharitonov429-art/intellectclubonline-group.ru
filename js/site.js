/* Согласие, Яндекс.Метрика, PostHog (заглушка), цели кликов, видео по клику */
(function () {
  var YM = 105559467, GA = 'G-6RZGV56ZD5';
  var PH_ENABLED = false; /* поставьте true, когда PostHog нужно включить */
  var PH_KEY = 'phc_xSD5qD85PctombCpnxgkJmmaVEZGm6UiFJeuENWLj9zf', PH_HOST = 'https://us.i.posthog.com';
  var K = 'sj_consent_analytics';
  function get() { try { return localStorage.getItem(K); } catch (e) { return null; } }
  function set(v) { try { localStorage.setItem(K, v); } catch (e) {} }
  function consentGA(state) {
    if (typeof window.gtag !== 'function') return;
    window.gtag('consent', 'update', { analytics_storage: state, ad_storage: state, ad_user_data: state, ad_personalization: state });
  }
  function loadMetrika() {
    if (window.sjYm) return; window.sjYm = true;
    (function (m, e, t, r, i, k, a) {
      m[i] = m[i] || function () { (m[i].a = m[i].a || []).push(arguments); };
      m[i].l = 1 * new Date();
      for (var j = 0; j < document.scripts.length; j++) { if (document.scripts[j].src === r) { return; } }
      k = e.createElement(t); a = e.getElementsByTagName(t)[0]; k.async = 1; k.src = r; a.parentNode.insertBefore(k, a);
    })(window, document, 'script', 'https://mc.yandex.ru/metrika/tag.js?id=' + YM, 'ym');
    window.ym(YM, 'init', { ssr: true, webvisor: false, clickmap: true, accurateTrackBounce: true, trackLinks: true, referrer: document.referrer, url: location.href });
  }
  function loadPostHog() {
    if (!PH_ENABLED || window.sjPh) return; window.sjPh = true;
    !function(t,e){var o,n,p,r;e.__SV||(window.posthog=e,e._i=[],e.init=function(i,s,a){function g(t,e){var o=e.split(".");2==o.length&&(t=t[o[0]],e=o[1]),t[e]=function(){t.push([e].concat(Array.prototype.slice.call(arguments,0)))}}(p=t.createElement("script")).type="text/javascript",p.crossOrigin="anonymous",p.async=!0,p.src=s.api_host.replace(".i.posthog.com","-assets.i.posthog.com")+"/static/array.js",(r=t.getElementsByTagName("script")[0]).parentNode.insertBefore(p,r);var u=e;for(void 0!==a?u=e[a]=[]:a="posthog",u.people=u.people||[],u.toString=function(t){var e="posthog";return"posthog"!==a&&(e+="."+a),t||(e+=" (stub)"),e},u.people.toString=function(){return u.toString(1)+".people (stub)"},o="init capture register register_once register_for_session unregister unregister_for_session getFeatureFlag getFeatureFlagPayload isFeatureEnabled reloadFeatureFlags updateEarlyAccessFeatureEnrollment getEarlyAccessFeatures on onFeatureFlags onSessionId getSurveys getActiveMatchingSurveys renderSurvey canRenderSurvey getNextSurveyStep identify setPersonProperties group resetGroups setPersonPropertiesForFlags resetPersonPropertiesForFlags setGroupPropertiesForFlags resetGroupPropertiesForFlags reset get_distinct_id getGroups get_session_id get_session_replay_url alias set_config startSessionRecording stopSessionRecording sessionRecordingStarted captureException loadToolbar get_property getSessionProperty createPersonProfile opt_in_capturing opt_out_capturing has_opted_in_capturing has_opted_out_capturing clear_opt_in_out_capturing debug".split(" "),n=0;n<o.length;n++)g(u,o[n]);e._i.push([i,s,a])},e.__SV=1)}(document,window.posthog||[]);
    window.posthog.init(PH_KEY, { api_host: PH_HOST, person_profiles: 'identified_only', capture_pageview: true, disable_session_recording: true, autocapture: false });
  }
  function accepted() { consentGA('granted'); loadMetrika(); loadPostHog(); }
  var box = document.getElementById('sj-consent');
  if (get() === 'yes') accepted();
  else if (!get() && box) box.hidden = false;
  var yes = document.getElementById('sj-consent-yes'), no = document.getElementById('sj-consent-no'), st = document.getElementById('sj-cookie-settings');
  if (yes) yes.onclick = function () { set('yes'); box.hidden = true; accepted(); };
  if (no) no.onclick = function () { set('no'); box.hidden = true; consentGA('denied'); };
  if (st) st.onclick = function (e) { e.preventDefault(); try { localStorage.removeItem(K); } catch (er) {} if (box) box.hidden = false; };

  function track(goal, params) {
    if (typeof window.ym === 'function') window.ym(YM, 'reachGoal', goal, params);
    if (typeof window.gtag === 'function') window.gtag('event', goal, { page_path: params.path, link_type: params.type });
    if (window.posthog && window.posthog.capture) window.posthog.capture(goal, params);
  }
  document.addEventListener('click', function (e) {
    var a = e.target && e.target.closest ? e.target.closest('a[href]') : null; if (!a) return;
    var h = a.href || '', goal = '';
    if (h.indexOf('account.superjump.com') > -1) goal = 'register_click';
    else if (h.indexOf('gosmile.io') > -1) goal = 'gosmile_click';
    else if (h.indexOf('t.me/') > -1) goal = 'telegram_click';
    if (!goal) return;
    var type = h.indexOf('/landing/') > -1 ? 'course' : (h.indexOf('/register/') > -1 ? 'club' : 'other');
    track(goal, { path: location.pathname, type: type });
  }, true);

  /* видео: страница ничего не грузит у YouTube/VK, пока посетитель не нажмёт «Смотреть» */
  var vids = document.querySelectorAll('a.vid[data-embed]');
  for (var i = 0; i < vids.length; i++) {
    vids[i].addEventListener('click', function (e) {
      e.preventDefault();
      var a = this, f = document.createElement('iframe');
      f.src = a.getAttribute('data-embed'); f.title = a.getAttribute('data-title') || '';
      f.allow = 'autoplay; encrypted-media; fullscreen; picture-in-picture'; f.allowFullscreen = true; f.loading = 'lazy';
      f.setAttribute('referrerpolicy', 'strict-origin-when-cross-origin');
      a.parentNode.replaceChild(f, a); f.className = 'vf';
      track('video_play', { path: location.pathname, type: a.getAttribute('data-id') || 'video' });
    });
  }
})();
