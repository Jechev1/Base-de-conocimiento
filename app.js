'use strict';
(function () {
  var KB = window.KB;
  var CATS = KB.categories;
  var ARTICLES = KB.articles;
  var byId = {};
  ARTICLES.forEach(function (a) { byId[a.id] = a; });
  var catById = {};
  CATS.forEach(function (c) { catById[c.id] = c; });

  var $ = function (s) { return document.querySelector(s); };
  var content = $('#content'), title = $('#title'), intro = $('#intro'), eyebrow = $('#eyebrow');
  var live = $('#live'), input = $('#q'), list = $('#suggestions'), form = $('#searchForm');
  var levelBtns = Array.prototype.slice.call(document.querySelectorAll('[data-level]'));

  var SUMMARY_MAX = 1000; // límite de «Mensaje» en «Nuevo ticket» de la app
  var SUBJECT_MAX = 80;   // límite de «Asunto» en «Nuevo ticket» de la app
  var DESC_MAX = 450;     // deja espacio al resto del resumen dentro de los 1000 caracteres
  var level = store('local', 'kb-level') === 'Soporte' ? 'Soporte' : 'Usuario';
  var draft = loadDraft(); // reporte en preparación (solo en esta pestaña)
  var lastQuery = '';
  var renderedAt = 0;

  // ---------- utilidades ----------
  function store(kind, key, value) {
    try {
      var s = kind === 'session' ? window.sessionStorage : window.localStorage;
      if (value === undefined) return s.getItem(key);
      if (value === null) s.removeItem(key); else s.setItem(key, value);
    } catch (e) { /* almacenamiento no disponible */ }
    return null;
  }
  function loadDraft() {
    try {
      var d = JSON.parse(store('session', 'kb-draft') || 'null');
      if (d && typeof d.id === 'string' && typeof d.desc === 'string' && Array.isArray(d.evidence)) return d;
    } catch (e) { /* borrador dañado */ }
    return null;
  }
  function saveDraft() { store('session', 'kb-draft', draft ? JSON.stringify(draft) : null); }
  function esc(s) {
    return String(s == null ? '' : s).replace(/[&<>"']/g, function (c) {
      return { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c];
    });
  }
  function norm(s) {
    return String(s || '').normalize('NFD').replace(/[̀-ͯ]/g, '').toLowerCase();
  }
  var STOP = {};
  ('a al algo ante como con contra de del desde el ella en entre era es esa ese eso esta este esto estoy fue ha hay la las le les lo los me mi mis muy mas no nos o otra otro para pero por porque puedo puede que se ser si sin sobre su sus te tengo ti tu tus un una uno unos y ya yo hace hacer cuando donde quiero tiene tener pasa paso')
    .split(' ').forEach(function (w) { STOP[w] = true; });
  // Palabras normalizadas, sin vacías y con un singular simple («pagos» → «pago»).
  function tokens(s) {
    return norm(s).split(/[^a-z0-9]+/).filter(function (w) { return w.length > 1 && !STOP[w]; })
      .map(function (w) { return w.length > 4 ? w.replace(/(es|s)$/, '') : w; });
  }
  function fmtDate(iso) {
    var p = String(iso).split('-');
    var m = ['ene', 'feb', 'mar', 'abr', 'may', 'jun', 'jul', 'ago', 'sep', 'oct', 'nov', 'dic'];
    return Number(p[2]) + ' ' + m[Number(p[1]) - 1] + ' ' + p[0];
  }
  function visible(a) { return level === 'Soporte' || a.level === 'Usuario'; }
  function articlesOf(catId) {
    return ARTICLES.filter(function (a) { return visible(a) && (catId === 'faq' ? a.faq : a.cat === catId); });
  }
  function catOf(a) { return catById[a.cat]; }
  function cut(s, n) { return s.length > n ? s.slice(0, n - 1) + '…' : s; }

  // ---------- búsqueda ----------
  var INDEX = ARTICLES.map(function (a) {
    return {
      a: a,
      title: ' ' + norm(a.title),
      tags: ' ' + norm(a.tags + ' ' + a.sub + ' ' + catOf(a).name),
      body: ' ' + norm(a.desc + ' ' + a.prev.join(' ') + ' ' + a.module),
      steps: ' ' + norm(a.steps.join(' '))
    };
  });
  function hasWord(hay, t) { return hay.indexOf(' ' + t) !== -1 || hay.indexOf('«' + t) !== -1 || hay.indexOf('(' + t) !== -1; }
  function search(q) {
    var ts = tokens(q);
    if (!ts.length) return [];
    var res = INDEX.filter(function (x) { return visible(x.a); }).map(function (x) {
      var score = 0, hits = 0;
      ts.forEach(function (t) {
        var s = 0;
        if (hasWord(x.title, t)) s += 6;
        if (hasWord(x.tags, t)) s += 5;
        if (hasWord(x.body, t)) s += 2;
        if (hasWord(x.steps, t)) s += 1;
        if (s) hits++;
        score += s;
      });
      // Se premian los artículos que contienen todas las palabras buscadas.
      if (hits === ts.length && ts.length > 1) score *= 1.5;
      return { a: x.a, score: score };
    }).filter(function (r) { return r.score > 0; })
      .sort(function (p, q2) { return q2.score - p.score || p.a.id.localeCompare(q2.a.id); });
    if (!res.length) return [];
    // Se descartan coincidencias débiles frente al mejor resultado.
    var min = res[0].score * 0.35;
    return res.filter(function (r) { return r.score >= min; }).map(function (r) { return r.a; });
  }
  function highlight(text, q) {
    var ts = tokens(q);
    var n = norm(text);
    // norm() conserva la longitud solo si el texto viene en forma NFC; los datos lo están.
    if (n.length !== text.length) return esc(text);
    var marks = [];
    ts.forEach(function (t) {
      var i = n.indexOf(t);
      while (i !== -1) {
        if (i === 0 || /[^a-z0-9]/.test(n.charAt(i - 1))) marks.push([i, i + t.length]);
        i = n.indexOf(t, i + 1);
      }
    });
    if (!marks.length) return esc(text);
    marks.sort(function (x, y) { return x[0] - y[0]; });
    var out = '', pos = 0;
    marks.forEach(function (m) {
      if (m[0] < pos) return;
      out += esc(text.slice(pos, m[0])) + '<mark>' + esc(text.slice(m[0], m[1])) + '</mark>';
      pos = m[1];
    });
    return out + esc(text.slice(pos));
  }

  // ---------- combobox de sugerencias ----------
  var active = -1, current = [], announceTimer = null;
  function openList(open) {
    list.hidden = !open;
    input.setAttribute('aria-expanded', open ? 'true' : 'false');
    if (!open) { active = -1; input.removeAttribute('aria-activedescendant'); }
  }
  function updateSuggestions() {
    var q = input.value.trim();
    if (q.length < 2) { openList(false); list.innerHTML = ''; return; }
    current = search(q).slice(0, 6);
    active = -1;
    input.removeAttribute('aria-activedescendant');
    if (!current.length) {
      list.innerHTML = '<li class="empty" role="option" aria-disabled="true" id="opt-none">No encontramos artículos con ese texto. Presiona Enter para ver opciones.</li>';
    } else {
      list.innerHTML = current.map(function (a, i) {
        return '<li role="option" id="opt-' + i + '" data-i="' + i + '" aria-selected="false"><strong>' + highlight(a.title, q) +
          '</strong><small>' + esc(catOf(a).name + ' › ' + a.sub) + (a.level === 'Soporte' ? ' · Soporte' : '') + '</small></li>';
      }).join('') + '<li role="option" id="opt-all" data-i="all" class="all" aria-selected="false">Ver todos los resultados para “' + esc(q) + '”</li>';
    }
    openList(true);
    clearTimeout(announceTimer);
    announceTimer = setTimeout(function () {
      live.textContent = current.length ? current.length + ' artículos sugeridos' : 'Sin artículos sugeridos';
    }, 500);
  }
  function setActive(i) {
    var items = list.querySelectorAll('li[data-i]');
    if (!items.length) return;
    active = (i + items.length) % items.length;
    Array.prototype.forEach.call(items, function (li, k) {
      li.classList.toggle('active', k === active);
      li.setAttribute('aria-selected', k === active ? 'true' : 'false');
    });
    input.setAttribute('aria-activedescendant', items[active].id);
    items[active].scrollIntoView({ block: 'nearest' });
  }
  function choose(i) {
    var q = input.value.trim();
    openList(false);
    if (i === 'all' || i === undefined) { go('#/buscar/' + encodeURIComponent(q)); return; }
    var a = current[Number(i)];
    if (a) { lastQuery = q; input.value = ''; go('#/articulo/' + a.id); }
  }
  input.addEventListener('input', updateSuggestions);
  input.addEventListener('keydown', function (e) {
    if (e.isComposing) return;
    if (e.key === 'ArrowDown') { e.preventDefault(); if (list.hidden) updateSuggestions(); setActive(active + 1); }
    else if (e.key === 'ArrowUp') { e.preventDefault(); setActive(active - 1); }
    else if (e.key === 'Escape') { if (!list.hidden) { e.preventDefault(); openList(false); } }
    else if (e.key === 'Enter' && !list.hidden && active >= 0) {
      e.preventDefault();
      choose(list.querySelectorAll('li[data-i]')[active].getAttribute('data-i'));
    }
  });
  input.addEventListener('blur', function () { setTimeout(function () { openList(false); }, 150); });
  list.addEventListener('mousedown', function (e) { e.preventDefault(); });
  list.addEventListener('click', function (e) {
    var li = e.target.closest('li[data-i]');
    if (li) choose(li.getAttribute('data-i'));
  });
  form.addEventListener('submit', function (e) {
    e.preventDefault();
    if (!input.value.trim()) { input.focus(); return; }
    choose('all');
  });

  // ---------- nivel ----------
  function setLevel(l) {
    level = l;
    store('local', 'kb-level', level);
    levelBtns.forEach(function (b) { b.setAttribute('aria-pressed', b.getAttribute('data-level') === level ? 'true' : 'false'); });
  }
  levelBtns.forEach(function (b) {
    b.addEventListener('click', function () {
      setLevel(b.getAttribute('data-level'));
      if (!list.hidden) updateSuggestions();
      render(false);
    });
  });
  setLevel(level);

  // ---------- piezas de interfaz ----------
  var ICONS = {
    phone: '<rect x="7" y="2.5" width="10" height="19" rx="2.5"/><path d="M11 18h2"/>',
    car: '<path d="M5 16V11l2-5h10l2 5v5"/><path d="M3.5 16h17"/><circle cx="7.5" cy="16.5" r="1.8"/><circle cx="16.5" cy="16.5" r="1.8"/><path d="M5 11h14"/>',
    lock: '<rect x="5" y="10.5" width="14" height="10" rx="2"/><path d="M8 10.5V7.5a4 4 0 0 1 8 0v3"/>',
    gear: '<circle cx="12" cy="12" r="3"/><path d="M12 2.8v2.4M12 18.8v2.4M2.8 12h2.4M18.8 12h2.4M5.5 5.5l1.7 1.7M16.8 16.8l1.7 1.7M5.5 18.5l1.7-1.7M16.8 7.2l1.7-1.7"/>',
    monitor: '<rect x="3" y="4" width="18" height="12" rx="2"/><path d="M8 20h8M12 16v4"/>',
    help: '<circle cx="12" cy="12" r="9"/><path d="M9.6 9.3a2.5 2.5 0 0 1 4.8.9c0 1.7-2.4 2.2-2.4 3.6"/><path d="M12 17.2h.01"/>'
  };
  var CHEV = '<svg class="chev" viewBox="0 0 24 24" aria-hidden="true"><path d="M9 6l6 6-6 6"/></svg>';
  var SOS_NOTICE = '<div class="notice danger"><p><strong>Si estás en peligro, llama primero al 911.</strong></p></div>';
  function bot(html) { return '<div class="botline"><img src="logo.png" alt="" width="30" height="30"><div class="bubble">' + html + '</div></div>'; }
  function user(text) { return '<div class="userline"><div class="bubble">' + esc(text) + '</div></div>'; }
  function isSos(a) { return a && a.cat === 'sec' && a.sub === 'SOS'; }
  function articleList(arts, q) {
    return '<ul class="alist">' + arts.map(function (a) {
      return '<li><a href="#/articulo/' + a.id + '"><span><strong>' + (q ? highlight(a.title, q) : esc(a.title)) + '</strong><small>' +
        esc(catOf(a).name + ' › ' + a.sub) + (a.level === 'Soporte' ? ' · Nivel Soporte' : '') + '</small></span>' + CHEV + '</a></li>';
    }).join('') + '</ul>';
  }
  function categoryCards() {
    return '<div class="cats">' + CATS.filter(function (c) { return !c.level || level === 'Soporte'; }).map(function (c) {
      var n = articlesOf(c.id).length;
      return '<a class="cat" href="#/categoria/' + c.id + '"><span class="cat-icon"><svg viewBox="0 0 24 24" aria-hidden="true">' + ICONS[c.icon] +
        '</svg></span><span><strong>' + esc(c.name) + '</strong><small>' + esc(c.desc) + '</small><span class="count">' + n + (n === 1 ? ' artículo' : ' artículos') + '</span></span></a>';
    }).join('') + '</div>';
  }
  function backLink(href, text) { return '<a class="back" href="' + href + '"><span aria-hidden="true">←</span> ' + esc(text) + '</a>'; }
  function row(k, v) { return '<dt>' + esc(k) + '</dt><dd>' + esc(v) + '</dd>'; }
  function localNow() {
    var d = new Date();
    return new Date(d.getTime() - d.getTimezoneOffset() * 60000).toISOString().slice(0, 16);
  }

  // ---------- vistas ----------
  function viewHome() {
    var featured = KB.featured.map(function (id) { return byId[id]; }).filter(Boolean).filter(visible);
    var html = bot('<p>Hola, soy el Asistente e Viajes. ¿Por dónde empezamos?</p>') +
      '<h2>Categorías</h2>' + categoryCards() +
      '<h2>Artículos recomendados</h2>' + articleList(featured);
    if (level === 'Soporte') {
      html += '<h2>Procedimientos críticos</h2>' + articleList(ARTICLES.filter(function (a) { return a.level === 'Soporte' && a.priority === 'Crítica'; }));
    }
    return { step: 1, eyebrow: 'Centro de ayuda', title: '¿Qué problema estás presentando?', intro: 'Busca por palabra clave, problema o solución, o elige una categoría.', html: html };
  }
  function viewCategory(id) {
    var c = catById[id];
    if (!c || (c.level && level !== 'Soporte')) return null;
    var arts = articlesOf(id);
    var html = backLink('#/', 'Todas las categorías') + bot('<p>Estos son los artículos de <strong>' + esc(c.name) + '</strong>. Elige el que mejor describa lo que ocurre.</p>');
    if (id === 'faq') {
      html += articleList(arts);
    } else {
      var subs = [];
      arts.forEach(function (a) { if (subs.indexOf(a.sub) === -1) subs.push(a.sub); });
      subs.forEach(function (s) {
        html += '<h2 class="sec">' + esc(s) + '</h2>' + articleList(arts.filter(function (a) { return a.sub === s; }));
      });
    }
    return { step: 1, eyebrow: 'Categoría', title: c.name, intro: c.desc, html: html };
  }
  function viewArticle(id) {
    var a = byId[id];
    if (!a) return null;
    var c = catOf(a), m = KB.meta;
    if (!visible(a)) {
      return {
        step: 1, eyebrow: 'Nivel Soporte', title: a.title, intro: 'Este artículo es para el equipo de soporte de e Viajes.',
        html: bot('<p>Este procedimiento es para el equipo de soporte. Si eres pasajero o conductor, busca tu problema o elige una categoría.</p>') +
          '<div class="actions"><a class="btn primary" href="#/">Ir al inicio</a><button type="button" class="btn secondary" data-act="to-soporte">Soy del equipo de soporte</button></div>'
      };
    }
    var related = (a.related || []).map(function (r) { return byId[r]; }).filter(Boolean).filter(visible);
    var back = lastQuery ? backLink('#/buscar/' + encodeURIComponent(lastQuery), 'Resultados de búsqueda') : backLink('#/categoria/' + c.id, c.name);
    var chips = level === 'Soporte'
      ? '<span class="chip id">' + esc(a.id) + '</span><span class="chip ' + (a.level === 'Soporte' ? 'lvl-soporte' : '') + '">Nivel ' + esc(a.level) +
        '</span><span class="chip p-' + norm(a.priority) + '">Prioridad ' + esc(a.priority) + '</span><span class="chip">' + esc(a.module) + '</span>'
      : '<span class="chip">' + esc(a.module) + '</span>';
    var html = back + '<div class="chips">' + chips + '</div>' + (isSos(a) ? SOS_NOTICE : '') +
      '<h2 class="sec">Cómo identificarlo</h2><ul class="ident">' + a.prev.map(function (p) { return '<li>' + esc(p) + '</li>'; }).join('') + '</ul>' +
      '<h2 class="sec">Solución</h2>' + bot('<p><strong>Vamos a resolverlo paso a paso:</strong></p><ol class="solution-list">' + a.steps.map(function (s) { return '<li>' + esc(s) + '</li>'; }).join('') + '</ol>');
    if (a.evidence.length) {
      html += '<h2 class="sec">Evidencia útil si necesitas reportarlo</h2><ul class="ident">' + a.evidence.map(function (e) { return '<li>' + esc(e) + '</li>'; }).join('') + '</ul>';
    }
    html += '<div class="no-print"><h2>¿Se resolvió tu problema?</h2><div class="choices">' +
      '<a class="choice" href="#/resuelto/' + a.id + '"><strong>Sí, quedó resuelto</strong><small>Finalizar consulta</small></a>' +
      '<a class="choice" href="#/reportar/' + a.id + '"><strong>No, reportar un problema</strong><small>Preparar un resumen para soporte</small></a></div></div>';
    if (related.length) html += '<h2>Artículos relacionados</h2>' + articleList(related);
    var relLinks = (a.related || []).filter(function (r) { return byId[r]; }).map(function (r) { return '<a href="#/articulo/' + r + '">' + esc(r) + '</a>'; }).join(', ');
    html += '<details class="card"><summary>Ficha del artículo</summary><dl class="meta">' +
      row('ID', a.id) + row('Título', a.title) + row('Categoría', c.name) + row('Subcategoría', a.sub) + row('Descripción', a.desc) +
      row('Nivel', a.level) + row('Módulo', a.module) + row('Prioridad', a.priority) + row('Responsable', m.owner) + row('Estado', m.status) +
      row('Fecha de creación', fmtDate(m.created)) + row('Última actualización', fmtDate(m.updated)) + row('Versión', m.version) +
      '<dt>Artículos relacionados</dt><dd>' + (relLinks || 'Ninguno') + '</dd></dl></details>' +
      '<div class="actions no-print"><button type="button" class="btn secondary" data-act="print">Imprimir artículo</button></div>';
    return { step: 1, eyebrow: c.name + ' › ' + a.sub, title: a.title, intro: a.desc, html: html };
  }
  function viewSearch(q) {
    var res = search(q);
    var html = user(q);
    if (res.length) {
      html += bot('<p>Encontré ' + res.length + (res.length === 1 ? ' artículo relacionado' : ' artículos relacionados') + '. Elige el que mejor describa tu caso.</p>') + articleList(res.slice(0, 12), q) +
        '<p class="hint">¿Ninguno describe tu caso? <a href="#/reportar/general">Reporta un problema</a>.</p>';
    } else {
      html += bot('<p>No encontramos una solución conocida para eso. Puedes revisar las categorías o preparar un reporte para soporte.</p>') +
        '<div class="actions"><a class="btn primary" href="#/reportar/general">Reportar un problema</a></div><h2>Categorías</h2>' + categoryCards();
    }
    return { step: 1, eyebrow: 'Resultados de búsqueda', title: 'Resultados para “' + cut(q, 60) + '”', intro: res.length ? 'Elige el artículo que mejor describa tu caso.' : 'No hay artículos para esta búsqueda.', html: html };
  }
  function viewResolved(id) {
    var a = byId[id];
    var html = '<div class="successmark" aria-hidden="true">✓</div>' + bot('<p>Gracias por consultar el Centro de Ayuda e Viajes.</p>') +
      '<div class="actions"><a class="btn primary" href="#/">Hacer otra consulta</a>' + (a ? '<a class="btn secondary" href="#/articulo/' + a.id + '">Volver al artículo</a>' : '') + '</div>';
    return { step: 1, done: 1, eyebrow: 'Consulta finalizada', title: '¡Qué bueno que se resolvió!', intro: 'Puedes volver al centro de ayuda si necesitas revisar otro tema.', html: html };
  }
  function viewReport(id) {
    var a = id === 'general' ? null : byId[id];
    if (id !== 'general' && !a) return null;
    if (!draft || draft.id !== id) {
      // Si la persona ya había escrito algo (p. ej. venía de un artículo sugerido), se conserva.
      var prev = draft || {};
      var prefill = lastQuery.split(/\s+/).length >= 3 ? lastQuery : '';
      draft = { id: id, desc: prev.desc || prefill, when: prev.when || '', trip: prev.trip || '', evidence: prev.evidence || [], cat: a ? a.cat : (prev.cat || '') };
      saveDraft();
    }
    var html = (a ? backLink('#/articulo/' + a.id, 'Volver al artículo') : backLink('#/', 'Volver al inicio')) + (isSos(a) ? SOS_NOTICE : '') +
      bot('<p>' + (a ? 'Los pasos del artículo no resolvieron tu caso. Cuéntanos qué pasó y prepararemos un resumen para soporte.' : 'Cuéntanos qué pasó y prepararemos un resumen para soporte.') + '</p>');
    if (a) {
      html += '<div class="card"><dl class="meta">' + row('Artículo consultado', (level === 'Soporte' ? a.id + ' · ' : '') + a.title) + row('Categoría', catOf(a).name + ' › ' + a.sub) +
        (level === 'Soporte' ? row('Módulo', a.module) + row('Prioridad sugerida', a.priority) : '') + '</dl></div>';
    }
    html += '<form id="reportForm" novalidate>';
    if (!a) {
      html += '<div class="formrow"><label for="f-cat">Categoría</label><select class="field" id="f-cat"><option value="">Selecciona una categoría</option>' +
        CATS.filter(function (c) { return c.id !== 'faq' && (!c.level || level === 'Soporte'); }).map(function (c) {
          return '<option value="' + c.id + '"' + (draft.cat === c.id ? ' selected' : '') + '>' + esc(c.name) + '</option>';
        }).join('') + '</select></div>';
    }
    html += '<div class="formrow"><label for="f-desc">¿Qué intentabas hacer y qué pasó? <span class="req" aria-hidden="true">*</span></label>' +
      '<textarea class="field" id="f-desc" maxlength="' + DESC_MAX + '" required aria-required="true" aria-describedby="f-hint f-err" placeholder="Ej.: Terminé el viaje, pero el recibo sigue diciendo «Pago pendiente».">' + esc(draft.desc) + '</textarea>' +
      '<p class="hint" id="f-hint">Incluye el mensaje exacto que viste. <span id="f-count">' + draft.desc.length + '</span>/' + DESC_MAX + ' caracteres.</p>' +
      '<p class="error" id="f-err" hidden>Describe brevemente lo que pasó para continuar.</p></div>' +
      '<div class="formrow"><label for="f-when">Fecha y hora aproximada (opcional)</label><input class="field" id="f-when" type="datetime-local" max="' + localNow() + '" value="' + esc(draft.when) + '"></div>' +
      '<div class="formrow"><label for="f-trip">Viaje relacionado (opcional)</label><input class="field" id="f-trip" maxlength="80" value="' + esc(draft.trip) + '" placeholder="Ej.: 28 nov, Centro → Aeropuerto"></div>' +
      '<fieldset><legend>Evidencia que tienes (opcional)</legend><div class="checks">' +
      ['Captura de pantalla', 'Fotografía', 'Mensaje de error', 'Audio o video'].map(function (ev, i) {
        return '<label><input type="checkbox" name="ev" value="' + esc(ev) + '"' + (draft.evidence.indexOf(ev) !== -1 ? ' checked' : '') + ' id="ev' + i + '"> ' + esc(ev) + '</label>';
      }).join('') + '</div><p class="hint">No adjuntes archivos aquí: tenlos listos por si soporte te los pide.</p></fieldset>' +
      '<div class="suggest" id="f-suggest" aria-live="polite"></div>' +
      '<div class="actions"><button type="submit" class="btn primary">Preparar resumen</button>' +
      (a ? '<a class="btn secondary" href="#/articulo/' + a.id + '">Volver al artículo</a>' : '<a class="btn secondary" href="#/">Cancelar</a>') + '</div></form>';
    return { step: 2, eyebrow: a ? catOf(a).name + ' › ' + a.sub : 'Reporte', title: 'Reportar un problema', intro: 'Antes de enviarlo, revisa si alguno de los artículos sugeridos resuelve tu caso.', html: html, after: bindReport };
  }
  function bindReport() {
    var f = $('#reportForm');
    var desc = $('#f-desc'), when = $('#f-when'), trip = $('#f-trip'), cat = $('#f-cat');
    var timer = null;
    function save() {
      draft.desc = desc.value;
      draft.when = when.value;
      draft.trip = trip.value;
      if (cat) draft.cat = cat.value;
      draft.evidence = Array.prototype.map.call(f.querySelectorAll('input[name="ev"]:checked'), function (x) { return x.value; });
      saveDraft();
    }
    function suggest() {
      var box = $('#f-suggest');
      if (!box) return;
      var res = search(desc.value).filter(function (a) { return a.id !== draft.id; }).slice(0, 3);
      box.innerHTML = desc.value.trim().length >= 4 && res.length ? '<p>Antes de continuar, estos artículos podrían ayudarte:</p>' + articleList(res) : '';
    }
    f.addEventListener('input', function (e) {
      save();
      if (e.target === desc) {
        $('#f-count').textContent = desc.value.length;
        if (desc.value.trim()) { desc.removeAttribute('aria-invalid'); $('#f-err').hidden = true; }
        clearTimeout(timer);
        timer = setTimeout(suggest, 300);
      }
    });
    f.addEventListener('change', save);
    f.addEventListener('submit', function (e) {
      e.preventDefault();
      save();
      if (!draft.desc.trim()) {
        desc.setAttribute('aria-invalid', 'true');
        $('#f-err').hidden = false;
        desc.focus();
        return;
      }
      go('#/resumen');
    });
    suggest();
  }
  function summaryText() {
    var a = draft.id === 'general' ? null : byId[draft.id];
    var c = a ? catOf(a) : catById[draft.cat];
    var lines = [];
    if (a) {
      lines.push('Artículo consultado (no lo resolvió): ' + a.id + ' · ' + a.title);
      lines.push('Categoría: ' + c.name + ' › ' + a.sub);
      lines.push('Módulo: ' + a.module + ' · Prioridad sugerida: ' + a.priority);
    } else {
      lines.push('Artículo consultado: ninguno (sin solución conocida).');
      lines.push('Categoría: ' + (c ? c.name : 'Sin clasificar'));
    }
    if (draft.when) {
      var d = new Date(draft.when);
      lines.push('Fecha y hora aproximada: ' + (isNaN(d) ? draft.when : d.toLocaleString('es-MX', { dateStyle: 'medium', timeStyle: 'short' })));
    }
    if (draft.trip.trim()) lines.push('Viaje relacionado: ' + draft.trip.trim());
    lines.push('Evidencia disponible: ' + (draft.evidence.length ? draft.evidence.join(', ') : 'ninguna'));
    lines.push('', 'Descripción:', draft.desc.trim());
    return lines.join('\n');
  }
  function subjectText() {
    var a = draft.id === 'general' ? null : byId[draft.id];
    return cut(a ? '[' + a.id + '] ' + a.title : draft.desc.trim().replace(/\s+/g, ' '), SUBJECT_MAX);
  }
  function viewSummary() {
    if (!draft || !draft.desc.trim()) return null;
    var a = draft.id === 'general' ? null : byId[draft.id];
    var text = summaryText(), subj = subjectText();
    var forSupport = a && a.level === 'Soporte';
    var html = (isSos(a) ? SOS_NOTICE : '') + '<div class="notice"><p><strong>Este centro de ayuda no envía reportes.</strong> ' +
      (forSupport ? 'Copia el resumen y escálalo al equipo técnico por el canal interno de e Viajes.' : 'Envíalo desde la app e Viajes:') + '</p>' +
      (forSupport ? '' : '<ol class="howto"><li>Copia el asunto y el resumen.</li><li>En la app entra a «Ayuda» y toca «Nuevo ticket».</li><li>Pega el asunto en «Asunto» y el resumen en «Mensaje».</li></ol>') +
      '</div>' +
      '<div class="copy-head"><h2 class="sec">Asunto</h2><button type="button" class="btn secondary" data-act="copy" data-target="subj">Copiar asunto</button></div>' +
      '<div class="copybox"><pre id="subj">' + esc(subj) + '</pre></div>' +
      '<div class="copy-head"><h2 class="sec">Resumen</h2><button type="button" class="btn primary" data-act="copy" data-target="sum">Copiar resumen</button></div>' +
      '<div class="copybox"><pre id="sum">' + esc(text) + '</pre></div>' +
      '<p class="counter">' + text.length + '/' + SUMMARY_MAX + ' caracteres' + (text.length > SUMMARY_MAX ? ' · supera el límite del mensaje: acorta la descripción.' : '') + '</p>' +
      '<p class="status" id="copyStatus" role="status"></p>' +
      '<div class="actions"><button type="button" class="btn secondary" data-act="print">Imprimir</button>' +
      '<a class="btn secondary" href="#/reportar/' + esc(draft.id) + '">Editar reporte</a><a class="btn secondary" href="#/" data-act="reset">Nueva consulta</a></div>';
    return { step: 3, eyebrow: 'Resumen', title: 'Tu resumen está listo', intro: 'Revisa los datos y envíalo a soporte por el canal indicado.', html: html };
  }

  // ---------- acciones ----------
  function copyFrom(id) {
    var el = document.getElementById(id);
    var status = $('#copyStatus');
    var text = el ? el.textContent : '';
    function ok() { if (status) status.textContent = id === 'subj' ? 'Asunto copiado.' : 'Resumen copiado.'; }
    function fallback() {
      try {
        var r = document.createRange();
        r.selectNodeContents(el);
        var sel = window.getSelection();
        sel.removeAllRanges();
        sel.addRange(r);
        if (document.execCommand('copy')) { ok(); return; }
      } catch (e) { /* sin portapapeles */ }
      if (status) status.textContent = 'Selecciona el texto y cópialo manualmente.';
    }
    if (navigator.clipboard && window.isSecureContext) navigator.clipboard.writeText(text).then(ok, fallback);
    else fallback();
  }
  content.addEventListener('click', function (e) {
    // Evita que el segundo clic de un doble clic active el elemento que aparece en la misma posición.
    if (e.detail > 1 && Date.now() - renderedAt < 600) { e.preventDefault(); e.stopPropagation(); return; }
    var b = e.target.closest('[data-act]');
    if (!b) return;
    var act = b.getAttribute('data-act');
    if (act === 'print') window.print();
    else if (act === 'copy') copyFrom(b.getAttribute('data-target'));
    else if (act === 'reset') { draft = null; saveDraft(); }
    else if (act === 'to-soporte') { setLevel('Soporte'); render(true); }
  }, true);

  // ---------- enrutador ----------
  function go(hash) {
    if (location.hash === hash) render(true);
    else location.hash = hash;
  }
  function parse() {
    var h = location.hash.replace(/^#\/?/, '');
    var i = h.indexOf('/');
    var r = i === -1 ? h : h.slice(0, i);
    var arg = i === -1 ? '' : h.slice(i + 1);
    try { arg = decodeURIComponent(arg); } catch (e) { arg = ''; }
    return { r: r, arg: arg };
  }
  function setStep(n, done) {
    [1, 2, 3].forEach(function (i) {
      var li = document.getElementById('s' + i);
      var isActive = i === n && !done;
      li.className = isActive ? 'active' : (i < n || (done && i <= done) ? 'done' : '');
      if (isActive) li.setAttribute('aria-current', 'step'); else li.removeAttribute('aria-current');
    });
  }
  function render(moveFocus) {
    var p = parse(), v = null;
    // La búsqueda se conserva al abrir un artículo (para volver a resultados y precargar el reporte).
    if (p.r === '' || p.r === 'categoria' || p.r === 'resuelto') lastQuery = '';
    // El inicio se muestra con la dirección limpia, sin #/.
    if (p.r === '' && location.hash) history.replaceState(null, '', location.pathname + location.search);
    if (p.r === '') v = viewHome();
    else if (p.r === 'categoria') v = viewCategory(p.arg);
    else if (p.r === 'articulo') v = viewArticle(p.arg);
    else if (p.r === 'buscar') { var q = p.arg.trim().slice(0, 120); if (q) { lastQuery = q; v = viewSearch(q); } }
    else if (p.r === 'resuelto') v = viewResolved(p.arg);
    else if (p.r === 'reportar') v = viewReport(p.arg);
    else if (p.r === 'resumen') v = viewSummary();
    if (!v) {
      v = viewHome();
      var msg = p.r === 'resumen'
        ? 'Ese resumen ya no está disponible. Abre el artículo y vuelve a preparar el reporte.'
        : 'No encontramos esa página. Te mostramos el inicio del centro de ayuda.';
      if (p.r) v.html = bot('<p>' + msg + '</p>') + v.html;
    }
    if (moveFocus && p.r !== 'buscar') { input.value = ''; openList(false); }
    eyebrow.textContent = v.eyebrow;
    title.textContent = v.title;
    intro.textContent = v.intro;
    content.innerHTML = v.html;
    setStep(v.step, v.done);
    document.title = (p.r === '' ? 'Ayuda y Soporte' : v.title) + ' | e Viajes';
    if (v.after) v.after();
    renderedAt = Date.now();
    if (moveFocus) {
      title.focus({ preventScroll: true });
      var reduce = window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches;
      var head = $('.panel-head');
      if (head.getBoundingClientRect().top < 0) head.scrollIntoView({ block: 'start', behavior: reduce ? 'auto' : 'smooth' });
      live.textContent = v.title;
    }
  }
  window.addEventListener('hashchange', function () { render(true); });
  render(false);
})();
