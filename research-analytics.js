/* Optional research engagement analytics. No advertising features. */
(function () {
  'use strict';
  var id = 'G-SYX6L3GQ6V';
  var key = 'research-analytics-consent';
  var enabled = false;
  var paper = location.pathname.match(/^\/publications\/([^/]+)/);
  var title = document.querySelector('meta[name="citation_title"]');
  var paperId = paper ? paper[1] : '';
  function choice() { try { return localStorage.getItem(key); } catch (_) { return null; } }
  function save(value) { try { localStorage.setItem(key, value); } catch (_) {} }
  function enable() {
    if (enabled || navigator.globalPrivacyControl || navigator.doNotTrack === '1') return;
    enabled = true;
    window.dataLayer = window.dataLayer || [];
    window.gtag = function () { window.dataLayer.push(arguments); };
    gtag('js', new Date());
    gtag('set', {allow_google_signals: false, allow_ad_personalization_signals: false});
    gtag('config', id, {page_location: location.origin + location.pathname,
      page_referrer: document.referrer ? new URL(document.referrer).origin : '',
      send_page_view: true});
    if (paperId) gtag('event', 'paper_view', {paper_id: paperId, paper_title: title ? title.content : document.title});
    var script = document.createElement('script');
    script.async = true; script.src = 'https://www.googletagmanager.com/gtag/js?id=' + id;
    document.head.appendChild(script);
  }
  var panel = document.createElement('section');
  panel.setAttribute('aria-label', 'Optional analytics');
  panel.style.cssText = 'max-width:1100px;margin:20px auto;padding:16px 24px;font:14px/1.6 system-ui;border-top:1px solid #ddd';
  function render() {
    panel.replaceChildren();
    var text = document.createElement('span');
    text.textContent = 'Optional Google Analytics measures visits, publication-link clicks, and BibTeX clicks to help improve access to this research. ';
    panel.appendChild(text);
    var privacy = document.createElement('a'); privacy.href = 'https://policies.google.com/privacy';
    privacy.textContent = 'Google privacy policy'; panel.appendChild(privacy);
    var status = document.createElement('span');
    status.textContent = choice() === 'yes' && !navigator.globalPrivacyControl && navigator.doNotTrack !== '1' ? ' · Analytics allowed. ' : ' · Analytics off. ';
    panel.appendChild(status);
    ['Allow analytics','Decline analytics'].forEach(function (label, i) {
      var button = document.createElement('button'); button.type = 'button'; button.textContent = label;
      button.style.cssText = 'margin:6px;padding:6px 10px;cursor:pointer;font:inherit';
      button.addEventListener('click', function () {
        save(i === 0 ? 'yes' : 'no');
        if (i === 0) enable(); else {
          window['ga-disable-' + id] = true;
          document.cookie.split(';').forEach(function (part) {
            var name = part.trim().split('=')[0];
            if (name === '_ga' || name.indexOf('_ga_') === 0) {
              ['', ';domain=' + location.hostname, ';domain=.' + location.hostname].forEach(function (domain) {
                document.cookie = name + '=;max-age=0;path=/' + domain;
              });
            }
          });
        }
        if (i === 0) window['ga-disable-' + id] = false;
        render();
      });
      panel.appendChild(button);
    });
  }
  document.body.appendChild(panel); render();
  if (choice() === 'yes') enable();
  document.addEventListener('click', function (event) {
    if (!enabled || choice() !== 'yes') return;
    var a = event.target.closest('a[href]'); if (!a) return;
    var url = new URL(a.href, location.href);
    var bib = /\.bib$/i.test(url.pathname);
    var publishers = ['ieeexplore.ieee.org','interactions.acm.org','dl.acm.org','doi.org','www.researchgate.net','aws.amazon.com','securityboulevard.com','devops.com','dzone.com','www.rsaconference.com'];
    if (!bib && publishers.indexOf(url.hostname) < 0) return;
    var container = a.closest('article');
    var localPaper = paperId;
    if (!localPaper && container) {
      var internal = container.querySelector('a[href*="/publications/"]');
      var match = internal && new URL(internal.href).pathname.match(/^\/publications\/([^/]+)/);
      if (match) localPaper = match[1];
    }
    var pathPaper = url.pathname.match(/^\/publications\/([^/]+)/);
    if (bib && pathPaper) localPaper = pathPaper[1];
    gtag('event', bib ? 'citation_download' : 'paper_fulltext_click', {
      paper_id: localPaper || 'homepage', link_url: url.origin + url.pathname,
      link_domain: url.hostname, transport_type: 'beacon'
    });
  });
}());
