/* ==========================================================================
   Solo Desk Kit — storefront app (vanilla JS, no dependencies)

   - Reads products.json and links.json when served over http(s), so the owner
     can edit either file without touching code.
   - Falls back to copies embedded below (between the fallback markers) when
     the page is opened straight from disk via file://, where browsers block
     fetch(). Run "node build-embed.mjs" after editing the JSON while using
     file://, or use verify.mjs to check that the copies still match.
   - Checkout: links.json holds { links: { "<slug>": { "checkoutUrl": "" } } }.
     An empty checkoutUrl never renders a Buy button. Instead the detail view
     shows a "Checkout link not configured yet" state (see checkoutStateFor).
   ========================================================================== */
(function () {
  'use strict';

  /* fallback:start — generated from products.json + links.json by build-embed.mjs */
  const FALLBACK_PRODUCTS = {
    "store": {
      "name": "Vault Works",
      "tagline": "Plugin-free Obsidian vaults for life, writing and study",
      "currency": "USD",
      "currencySymbol": "$",
      "priceNote": "One-time payment · USD"
    },
    "categories": [
      {
        "id": "obsidian",
        "label": "Obsidian"
      }
    ],
    "products": [
      {
        "slug": "obsidian-life-os",
        "title": "Obsidian Life OS Vault",
        "subtitle": "A plain-Markdown vault for daily notes, projects, goals and reviews — no plugins required.",
        "price": 15,
        "category": "obsidian",
        "format": "Obsidian vault",
        "formatLong": "Obsidian vault (.zip) — 32 Markdown notes, 6 templates",
        "bytes": 49024,
        "cover": "covers/obsidian-life-os.svg",
        "coverAlt": "Obsidian Life OS Vault cover — Obsidian vault, $15",
        "accent": "#5b21b6",
        "accentSoft": "#eee7fb",
        "facts": [
          "32 notes",
          "6 templates",
          "8 folders",
          "No community plugins"
        ],
        "description": [
          "Life OS is a ready-to-use Obsidian vault that connects your days, projects, goals and reviews in one place. Unzip it, open the folder as a vault in Obsidian, and start with the Start Here note: a five-minute setup points Templates and Daily notes at the right folders. Both are built-in Obsidian features, so there is nothing to install and no subscription.",
          "Inside are 26 worked example notes and 6 templates covering daily notes, a projects board, areas of life, goals, weekly, monthly and yearly reviews, meeting notes, a reading list and a decision log. Every note is plain Markdown that stays readable in any text editor, and every internal link already resolves — all 295 of them."
        ],
        "bestFor": "Obsidian users — or anyone curious about it — who want a thought-through structure instead of a blank vault and a folder full of half-finished notes.",
        "includes": [
          "Start Here guide with a five-minute setup and a short maintenance routine",
          "8 numbered folders: Inbox, Daily, Projects, Areas, Goals, Templates, Reviews and Resources",
          "6 templates: Daily Note, Weekly Review, Project, Goal, Meeting Notes and Area",
          "26 example notes, including 4 projects, 5 areas, a worked goal, and weekly, monthly and yearly reviews",
          "Built-in Obsidian features only — Templates, Daily notes, links, tags and properties; no community plugins",
          "A zip that extracts to one Life OS folder"
        ],
        "deliverables": [
          "../catalog/obsidian-life-os.zip"
        ],
        "contentsLabel": "The folders",
        "contents": [
          {
            "name": "Start Here",
            "detail": "Setup in five minutes, a map of the vault and a short maintenance routine."
          },
          {
            "name": "00 Inbox",
            "detail": "A capture point for notes that do not have a home yet."
          },
          {
            "name": "01 Daily",
            "detail": "A daily notes index plus two filled-in example days."
          },
          {
            "name": "02 Projects",
            "detail": "A projects board and four worked projects, from a personal website to a first 10K."
          },
          {
            "name": "03 Areas",
            "detail": "Five ongoing areas: Career & Work, Finances, Health & Fitness, Home & Environment, Relationships."
          },
          {
            "name": "04 Goals",
            "detail": "A yearly goals note and one fully worked goal with milestones and linked notes."
          },
          {
            "name": "05 Templates",
            "detail": "Daily Note, Weekly Review, Project, Goal, Meeting Notes and Area templates."
          },
          {
            "name": "06 Reviews",
            "detail": "A review index plus example weekly, monthly and yearly reviews."
          },
          {
            "name": "07 Resources",
            "detail": "Reading list, book notes, decision log, a sample meeting note and the maintenance guide."
          }
        ],
        "fileSize": "48 KB"
      },
      {
        "slug": "writer-studio-vault",
        "title": "Writer Studio Vault",
        "subtitle": "A plugin-free Obsidian workspace for planning, drafting and revising a novel — 49 notes, 10 templates.",
        "price": 12,
        "category": "obsidian",
        "format": "Obsidian vault",
        "formatLong": "Obsidian vault (.zip) — 49 Markdown notes, 10 templates",
        "bytes": 118039,
        "cover": "covers/writer-studio-vault.svg",
        "coverAlt": "Writer Studio Vault cover — Obsidian vault, $12",
        "accent": "#0f4c5c",
        "accentSoft": "#dbeef2",
        "facts": [
          "49 notes",
          "10 templates",
          "519 wikilinks resolve",
          "No community plugins"
        ],
        "description": [
          "A novel is too many moving parts for one folder of loose notes: premise, cast, world rules, scene order, continuity, revision passes and query letters. Writer Studio Vault gives each part a clear home in plain Markdown and links them together, so you can move from a scene card to its chapter, from the chapter to the characters in it, and from a rejection to the next submission.",
          "It runs on stock Obsidian only — no community plugins, no Dataview, no queries to maintain. The vault arrives with a fully linked speculative-fantasy sample project, The Salt Cartographer, so every system is shown working: act and chapter notes, three written characters, worldbuilding, scene cards, a continuity log, beta feedback, query drafts and a synopsis. All 519 wikilinks were checked and resolve."
        ],
        "bestFor": "Novelists and fiction writers who outline, draft and revise long-form stories in Obsidian and want a workspace that works in a fresh install with zero plugins.",
        "includes": [
          "49 Markdown notes in 10 organised folders: Start Here, Ideas & Inbox, Manuscript, Characters, Worldbuilding, Plot, Editing, Publishing, Templates and Daily",
          "10 fill-in templates: Act, Chapter, Character Sheet, Scene Card, Location, Faction, Rules System, Timeline Entry, Idea Capture and Daily Note",
          "A Manuscript Board in plain Markdown — each act and active chapter's status, word count, target and next action in one table",
          "Plot tools: story-structure beats, scene cards, a subplot tracker and character arcs",
          "Editing and publishing kit: revision checklist, continuity log, beta reader feedback tracker, query letter tracker, submissions log, blurb drafts and synopsis",
          "A fully linked fictional sample project, The Salt Cartographer, woven through the vault",
          "Plain UTF-8 Markdown that works on desktop and mobile with no third-party account"
        ],
        "deliverables": [
          "../products-v2/writer-studio-vault/writer-studio-vault.zip"
        ],
        "contentsLabel": "Inside the vault",
        "contents": [
          {
            "name": "00 Start Here",
            "detail": "A 5-minute setup, a map of the vault and how the sample project is organised."
          },
          {
            "name": "01 Ideas & Inbox",
            "detail": "A capture point for premises, images and snippets before they have a home."
          },
          {
            "name": "02 Manuscript",
            "detail": "Act and chapter notes, example chapters and the Manuscript Board."
          },
          {
            "name": "03 Characters",
            "detail": "Character sheets plus three fully written fictional characters."
          },
          {
            "name": "04 Worldbuilding",
            "detail": "Locations, the rules system, factions and a timeline."
          },
          {
            "name": "05 Plot",
            "detail": "Premise, story-structure beats, scene cards and the subplot tracker."
          },
          {
            "name": "06 Editing",
            "detail": "Revision checklist, continuity log and beta reader feedback tracker."
          },
          {
            "name": "07 Publishing",
            "detail": "Query letter tracker, submissions log, blurb drafts and a synopsis."
          },
          {
            "name": "08 Templates",
            "detail": "The ten fill-in templates: Act, Chapter, Character Sheet, Scene Card, Location, Faction, Rules System, Timeline Entry, Idea Capture and Daily Note."
          },
          {
            "name": "09 Daily",
            "detail": "Daily note template and example writing-session logs."
          }
        ],
        "fileSize": "115 KB"
      },
      {
        "slug": "student-life-os-vault",
        "title": "Student Life OS Vault",
        "subtitle": "A plugin-free Obsidian vault for running a semester — courses, assignments, exams, lecture notes, habits and reviews.",
        "price": 12,
        "category": "obsidian",
        "format": "Obsidian vault",
        "formatLong": "Obsidian vault (.zip) — 43 Markdown notes, 10 templates",
        "bytes": 105562,
        "cover": "covers/student-life-os-vault.svg",
        "coverAlt": "Student Life OS Vault cover — Obsidian vault, $12",
        "accent": "#065f46",
        "accentSoft": "#d9f5e8",
        "facts": [
          "43 notes",
          "10 templates",
          "614 wikilinks resolve",
          "No community plugins"
        ],
        "description": [
          "Student Life OS Vault is a complete semester operating system made of plain Markdown notes — built-in callouts, ordinary tables, task lists and wikilinks that work in a fresh Obsidian install. No Dataview queries to debug, no community plugins to maintain, and nothing that breaks the week before midterms.",
          "The vault arrives fully populated with a coherent fictional Fall 2026 term so you can see how every piece connects, then rename the term and swap in your own courses. An assignment board, exam calendar, grade tracker that explains weighted marks, Cornell lecture notes, a weekly and monthly review rhythm, and habits tied to semester goals are all laid out and linked. All 614 wikilinks were checked and resolve."
        ],
        "bestFor": "Students who want one calm place for courses, deadlines, exams and notes in Obsidian — without plugins, subscriptions or a dashboard to maintain.",
        "includes": [
          "43 Markdown notes in 10 organised folders: Start Here, Inbox, Courses, Assignments, Exams, Lecture Notes, Goals & Habits, Reviews, Resources and Templates",
          "10 fill-in templates: Course, Assignment, Exam Prep, Cornell Lecture Notes, Goal Plan, Habit Tracker, Weekly Review, Monthly Review, Resource Note and Daily Note",
          "A filled Semester Dashboard with the week's deadlines, course status, priorities and quick links to every hub",
          "Three complete fictional courses (PSY 101, MATH 151, CS 110) with assessment weights, key dates and weekly plans",
          "An Assignment Board in plain Markdown, a grade tracker with weighted maths explained, and an exam calendar",
          "Weekly Friday reviews and a month-end review that turn scattered notes into next week's top three priorities",
          "Plain UTF-8 Markdown that works on desktop and mobile with no third-party account"
        ],
        "deliverables": [
          "../products-v2/student-life-os-vault/student-life-os-vault.zip"
        ],
        "contentsLabel": "Inside the vault",
        "contents": [
          {
            "name": "00 Start Here",
            "detail": "A 5-minute setup, a map of the vault and a walkthrough of a Week 6 snapshot."
          },
          {
            "name": "01 Inbox",
            "detail": "A capture point for notes and tasks that do not have a home yet."
          },
          {
            "name": "02 Courses",
            "detail": "Course template and three worked fictional courses: PSY 101, MATH 151 and CS 110."
          },
          {
            "name": "03 Assignments",
            "detail": "Assignment Board, assignment template and four worked assignment notes."
          },
          {
            "name": "04 Exams",
            "detail": "Exam prep template, study session log and prep notes for the sample term."
          },
          {
            "name": "05 Lecture Notes",
            "detail": "Cornell lecture notes template plus worked samples."
          },
          {
            "name": "06 Goals & Habits",
            "detail": "Goal plan template, habit tracker template and sample semester goals and habits."
          },
          {
            "name": "07 Reviews",
            "detail": "Weekly and monthly review templates with worked examples."
          },
          {
            "name": "08 Resources",
            "detail": "Resource note template and a sample resource library."
          },
          {
            "name": "09 Templates",
            "detail": "The daily note template to round out the ten fill-in templates."
          }
        ],
        "fileSize": "103 KB"
      }
    ]
  };
  const FALLBACK_LINKS = {
    "note": "Each product's checkout URL (Stripe-hosted payment link). Checkout is live: after payment Stripe shows the download link and ZIP password on its confirmation page and in the receipt email. Opened over http(s), the site reads this file directly; build-embed.mjs copies it into app.js for file:// use.",
    "links": {
      "obsidian-life-os": {
        "checkoutUrl": "https://buy.stripe.com/eVqfZibjzfvL4de0Ny3ZK05"
      },
      "writer-studio-vault": {
        "checkoutUrl": "https://buy.stripe.com/00wfZi3R7fvL4de9k43ZK0Y"
      },
      "student-life-os-vault": {
        "checkoutUrl": "https://buy.stripe.com/3cI4gAevLerHdNO8g03ZK0Z"
      }
    }
  };
  /* fallback:end */

  var EMBEDDED_FALLBACK = true;

  var ICON = {
    arrowRight: '<svg viewBox="0 0 20 20" width="16" height="16" aria-hidden="true" focusable="false"><path d="M3.5 10h12m0 0-4.6-4.6M15.5 10l-4.6 4.6" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round"/></svg>',
    arrowLeft: '<svg viewBox="0 0 20 20" width="16" height="16" aria-hidden="true" focusable="false"><path d="M16.5 10h-12m0 0 4.6-4.6M4.5 10l4.6 4.6" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round"/></svg>',
    check: '<svg viewBox="0 0 16 16" width="14" height="14" aria-hidden="true" focusable="false"><path d="M3 8.4 6.4 11.6 13 4.8" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round"/></svg>',
    close: '<svg viewBox="0 0 16 16" width="14" height="14" aria-hidden="true" focusable="false"><path d="M3.5 3.5l9 9m0-9-9 9" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round"/></svg>',
    warn: '<svg viewBox="0 0 16 16" width="15" height="15" aria-hidden="true" focusable="false"><path d="M8 2.1 14.4 13.2H1.6L8 2.1Z" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linejoin="round"/><path d="M8 6.3v3.3" stroke="currentColor" stroke-width="1.8" stroke-linecap="round"/><circle cx="8" cy="11.2" r=".95" fill="currentColor"/></svg>',
    lock: '<svg viewBox="0 0 16 16" width="12" height="12" aria-hidden="true" focusable="false"><rect x="3" y="7" width="10" height="7" rx="2" fill="none" stroke="currentColor" stroke-width="1.6"/><path d="M5.4 7V5.2a2.6 2.6 0 0 1 5.2 0V7" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linecap="round"/></svg>'
  };

  var state = {
    store: { name: 'Solo Desk Kit', currency: 'USD', currencySymbol: '$' },
    categories: [],
    products: [],
    bySlug: {},
    linksDoc: null,
    filter: 'all',
    sources: { products: 'embedded', links: 'embedded' },
    activeSlug: null
  };

  var els = {};

  /* ------------------------------ Small helpers ----------------------------- */

  function escapeHTML(value) {
    return String(value == null ? '' : value)
      .replace(/&/g, '&amp;')
      .replace(/</g, '&lt;')
      .replace(/>/g, '&gt;')
      .replace(/"/g, '&quot;')
      .replace(/'/g, '&#39;');
  }

  function safeColor(value, fallback) {
    return (typeof value === 'string' && /^#[0-9a-fA-F]{3,8}$/.test(value.trim())) ? value.trim() : fallback;
  }

  function price(amount) {
    var symbol = (state.store && state.store.currencySymbol) || '$';
    var n = Number(amount);
    if (!isFinite(n)) return symbol + '0';
    var text = Math.abs(n % 1) < 0.005 ? n.toFixed(0) : n.toFixed(2);
    return (n < 0 ? '-' : '') + symbol + text;
  }

  function isObject(value) {
    return value !== null && typeof value === 'object' && !Array.isArray(value);
  }

  function isValidProductsDoc(doc) {
    if (!isObject(doc) || !Array.isArray(doc.products) || doc.products.length === 0) return false;
    if (!isObject(doc.store) || !Array.isArray(doc.categories)) return false;
    return doc.products.every(function (p) {
      return isObject(p) && typeof p.slug === 'string' && p.slug.length > 0 && typeof p.title === 'string' &&
        typeof p.price === 'number' && Array.isArray(p.includes) && Array.isArray(p.deliverables);
    });
  }

  function isValidLinksDoc(doc) {
    return isObject(doc) && isObject(doc.links);
  }

  function categoryLabel(id) {
    for (var i = 0; i < state.categories.length; i++) {
      if (state.categories[i].id === id) return state.categories[i].label;
    }
    return id;
  }

  /* ------------------------------- Data loading ----------------------------- */

  async function loadData() {
    var productsDoc = FALLBACK_PRODUCTS;
    var linksDoc = FALLBACK_LINKS;
    var sources = { products: 'embedded copy', links: 'embedded copy' };

    // Over http(s) the JSON files are the source of truth, so edits go live on reload.
    // Over file:// browsers refuse fetch() for local files, so the embedded copies are used.
    if (location.protocol === 'http:' || location.protocol === 'https:') {
      try {
        var pRes = await fetch('products.json', { cache: 'no-store' });
        if (pRes.ok) {
          var pJson = await pRes.json();
          if (isValidProductsDoc(pJson)) { productsDoc = pJson; sources.products = 'products.json'; }
          else console.warn('[storefront] products.json has an unexpected shape — using the embedded copy.');
        }
      } catch (err) {
        console.warn('[storefront] Could not read products.json — using the embedded copy.', err);
      }
      try {
        var lRes = await fetch('links.json', { cache: 'no-store' });
        if (lRes.ok) {
          var lJson = await lRes.json();
          if (isValidLinksDoc(lJson)) { linksDoc = lJson; sources.links = 'links.json'; }
          else console.warn('[storefront] links.json has an unexpected shape — using the embedded copy.');
        }
      } catch (err) {
        console.warn('[storefront] Could not read links.json — using the embedded copy.', err);
      }
    }
    return { productsDoc: productsDoc, linksDoc: linksDoc, sources: sources };
  }

  function applyData(data) {
    var doc = data.productsDoc;
    state.store = Object.assign({ name: 'Solo Desk Kit', currency: 'USD', currencySymbol: '$' }, doc.store);
    state.categories = Array.isArray(doc.categories) ? doc.categories : [];
    state.products = doc.products.slice();
    state.bySlug = {};
    state.products.forEach(function (p) { state.bySlug[p.slug] = p; });
    state.linksDoc = data.linksDoc;
    state.sources = data.sources;
  }

  /* -------------------------------- Checkout -------------------------------- */

  // Returns { configured, href, reason }. Only absolute http(s) URLs are ever used as an href.
  function checkoutStateFor(slug) {
    var doc = state.linksDoc;
    var links = (doc && doc.links) || {};
    var entry = links[slug];
    var raw = '';
    if (isObject(entry) && typeof entry.checkoutUrl === 'string') raw = entry.checkoutUrl.trim();
    else if (typeof entry === 'string') raw = entry.trim();

    if (!raw) return { configured: false, href: '', reason: 'empty' };

    var href = '';
    if (/^https?:\/\//i.test(raw)) {
      try {
        var parsed = new URL(raw);
        if (parsed.protocol === 'https:' || parsed.protocol === 'http:') href = parsed.href;
      } catch (err) { href = ''; }
    }
    if (!href) {
      console.warn('[storefront] checkoutUrl for "' + slug + '" is not an http(s) URL — showing the not-configured state instead.');
      return { configured: false, href: '', reason: 'invalid' };
    }
    return { configured: true, href: href, reason: 'ok' };
  }

  /* --------------------------------- Render --------------------------------- */

  function renderFilters() {
    var singles = state.products.filter(function (p) { return !p.isBundle; });
    var chips = [{ id: 'all', label: 'All products', count: singles.length }];
    state.categories.forEach(function (cat) {
      if (cat.id === 'bundle') return;
      var count = singles.filter(function (p) { return p.category === cat.id; }).length;
      if (count > 0) chips.push({ id: cat.id, label: cat.label, count: count });
    });
    els.filters.innerHTML = chips.map(function (chip) {
      return '<button type="button" class="chip" data-filter="' + escapeHTML(chip.id) + '" aria-pressed="' + (chip.id === state.filter ? 'true' : 'false') + '">' +
        escapeHTML(chip.label) + ' <span class="chip__count" aria-hidden="true">' + chip.count + '</span></button>';
    }).join('');
  }

  function cardHTML(p) {
    var accent = safeColor(p.accent, '#141714');
    var soft = safeColor(p.accentSoft, '#ece8de');
    var href = '#product/' + encodeURIComponent(p.slug);
    return '<article class="card" data-slug="' + escapeHTML(p.slug) + '" data-category="' + escapeHTML(p.category) + '" style="--accent:' + accent + ';--accent-soft:' + soft + '">' +
      '<div class="card__media" data-fallback="' + escapeHTML(p.title) + '">' +
        '<img src="' + escapeHTML(p.cover) + '" alt="' + escapeHTML(p.coverAlt || (p.title + ' cover')) + '" width="1280" height="720" loading="lazy" decoding="async">' +
        '<span class="card__tag">' + escapeHTML(categoryLabel(p.category)) + '</span>' +
      '</div>' +
      '<div class="card__body">' +
        '<h3 class="card__title">' + escapeHTML(p.title) + '</h3>' +
        '<p class="card__sub">' + escapeHTML(p.subtitle) + '</p>' +
        '<div class="card__foot">' +
          '<div>' +
            '<p class="card__price">' + escapeHTML(price(p.price)) + ' <small>' + escapeHTML(state.store.currency) + '</small></p>' +
            '<span class="card__format">' + escapeHTML(p.format) + '</span>' +
          '</div>' +
          '<span class="card__go" aria-hidden="true">View ' + ICON.arrowRight + '</span>' +
        '</div>' +
      '</div>' +
      '<a class="card__hit" href="' + href + '" aria-label="View details for ' + escapeHTML(p.title) + ', ' + escapeHTML(price(p.price)) + '"></a>' +
    '</article>';
  }

  function renderGrid() {
    var singles = state.products.filter(function (p) { return !p.isBundle; });
    if (singles.length === 0) {
      els.grid.innerHTML = '';
      els['grid-fallback'].hidden = false;
      els['grid-fallback'].textContent = 'No products found. Add products to products.json to see them here.';
      return;
    }
    els['grid-fallback'].hidden = true;
    els.grid.innerHTML = singles.map(cardHTML).join('');
  }

  function applyFilter(filterId, announce) {
    var singles = state.products.filter(function (p) { return !p.isBundle; });
    var known = filterId === 'all' || singles.some(function (p) { return p.category === filterId; });
    state.filter = known ? filterId : 'all';

    Array.prototype.forEach.call(els.filters.querySelectorAll('.chip'), function (chip) {
      chip.setAttribute('aria-pressed', chip.getAttribute('data-filter') === state.filter ? 'true' : 'false');
    });

    var shown = 0;
    Array.prototype.forEach.call(els.grid.querySelectorAll('.card'), function (card) {
      var match = state.filter === 'all' || card.getAttribute('data-category') === state.filter;
      card.hidden = !match;
      if (match) shown++;
    });

    var text;
    if (state.filter === 'all') text = 'Showing all ' + shown + ' products';
    else text = 'Showing ' + shown + ' of ' + singles.length + ' products in ' + categoryLabel(state.filter);
    els.results.innerHTML = '<strong>' + escapeHTML(text) + '</strong>';
    if (announce) els.results.setAttribute('data-announce', String(Date.now()));
  }

  function renderBundle() {
    var bundle = state.products.filter(function (p) { return p.isBundle; })[0];
    if (!bundle || !Array.isArray(bundle.includesSlugs)) { els['bundle-list'].innerHTML = ''; return; }
    els['bundle-list'].innerHTML = bundle.includesSlugs.map(function (slug) {
      var p = state.bySlug[slug];
      if (!p) return '';
      return '<li class="bundle__item"><a href="#product/' + encodeURIComponent(p.slug) + '">' + ICON.check +
        '<span class="bundle__item-name">' + escapeHTML(p.title) + '</span>' +
        '<span class="bundle__item-price">' + escapeHTML(price(p.price)) + '</span></a></li>';
    }).join('');
  }

  function renderFooter() {
    var list = els['footer-products'] && els['footer-products'].querySelector('ul');
    if (!list) return;
    list.innerHTML = state.products.map(function (p) {
      return '<li><a href="#product/' + encodeURIComponent(p.slug) + '">' + escapeHTML(p.title) +
        ' <span class="footer__price">' + escapeHTML(price(p.price)) + '</span></a></li>';
    }).join('');
  }

  function pendingStateHTML() {
    return '<div class="checkout-pending" role="status" data-checkout-state="pending">' +
      '<span class="checkout-pending__icon" aria-hidden="true">' + ICON.warn + '</span>' +
      '<div><strong>Checkout link not configured yet</strong>' +
      '<span>This product is not available to purchase yet, so no payment can be taken. Please check back soon.</span></div>' +
    '</div>';
  }

  function buyAreaHTML(p, checkout) {
    if (checkout.configured) {
      return '<a class="btn btn--dark btn--lg btn--block" data-buy data-slug="' + escapeHTML(p.slug) + '" href="' + escapeHTML(checkout.href) + '" target="_blank" rel="noopener noreferrer">Buy now — ' + escapeHTML(price(p.price)) + ' ' + ICON.arrowRight + '</a>';
    }
    return pendingStateHTML();
  }

  function modalHTML(p) {
    var isBundle = !!p.isBundle;
    var checkout = checkoutStateFor(p.slug);
    var accent = safeColor(p.accent, '#141714');
    var soft = safeColor(p.accentSoft, '#ece8de');
    var wasPrice = (typeof p.compareAt === 'number' && p.compareAt > p.price) ? p.compareAt : null;
    var save = wasPrice ? wasPrice - p.price : 0;
    var savePct = wasPrice ? Math.round((save / wasPrice) * 100) : 0;
    var bundle = state.products.filter(function (x) { return x.isBundle; })[0];

    var html = '';

    html += '<div class="modal__bar">' +
      '<p class="modal__crumb">Solo Desk Kit <span aria-hidden="true">/</span> <span>' + escapeHTML(isBundle ? 'Bundle' : categoryLabel(p.category)) + '</span></p>' +
      '<button type="button" class="modal__close" data-close aria-label="Close product details">' + ICON.close + '<span>Close</span><kbd>Esc</kbd></button>' +
    '</div>';

    html += '<div class="modal__grid">';

    /* ---------- Left column: cover, file facts, deliverables, contents ---------- */
    html += '<div class="modal__aside">';
    html += '<figure class="modal__cover" data-fallback="' + escapeHTML(p.title) + '"><img src="' + escapeHTML(p.cover) + '" alt="' + escapeHTML(p.coverAlt || (p.title + ' cover')) + '" width="1280" height="720" decoding="async"></figure>';

    html += '<section aria-labelledby="modal-files-title">' +
      '<h3 class="modal__block-title" id="modal-files-title">File details</h3>' +
      '<dl class="filefacts">' +
        '<div><dt>Format</dt><dd>' + escapeHTML(p.formatLong || p.format) + '</dd></div>' +
        '<div><dt>File size</dt><dd>' + escapeHTML(p.fileSize || '') + '</dd></div>' +
        '<div><dt>' + (isBundle ? 'Files in bundle' : 'Deliverable') + '</dt><dd>' + p.deliverables.length + (p.deliverables.length === 1 ? ' file' : ' files') + '</dd></div>' +
        '<div><dt>Delivery</dt><dd>Digital download</dd></div>' +
      '</dl>' +
    '</section>';

    html += '<section aria-labelledby="modal-paths-title">' +
      '<h3 class="modal__block-title" id="modal-paths-title">' + (isBundle ? 'Deliverable paths (all 7 files)' : 'Deliverable path') + '</h3>' +
      '<ul class="pathlist">' + p.deliverables.map(function (path, index) {
        var badge = p.deliverables.length > 1 ? '<span class="pathlist__badge" aria-hidden="true">' + (index + 1) + '</span>' : '';
        return '<li>' + badge + '<code>' + escapeHTML(path) + '</code></li>';
      }).join('') + '</ul>' +
      '<p class="pathnote">File location relative to the storefront folder (' + escapeHTML(state.store.name) + '/).</p>' +
    '</section>';

    if (p.contentsLabel && Array.isArray(p.contents) && p.contents.length > 0) {
      html += '<section aria-labelledby="modal-contents-title">' +
        '<h3 class="modal__block-title" id="modal-contents-title">' + escapeHTML(p.contentsLabel) + '</h3>' +
        '<ul class="contentslist">' + p.contents.map(function (item) {
          return '<li><strong>' + escapeHTML(item.name) + '</strong><span>' + escapeHTML(item.detail) + '</span></li>';
        }).join('') + '</ul>' +
      '</section>';
    }
    html += '</div>';

    /* ---------- Right column: title, description, included, buy box ---------- */
    html += '<div class="modal__main">';

    html += '<div class="modal__kicker">' +
      (p.badge ? '<span class="pill pill--amber">' + escapeHTML(p.badge) + '</span>' : '') +
      '<span class="pill pill--accent">' + escapeHTML(isBundle ? 'All 7 products' : categoryLabel(p.category)) + '</span>' +
      '<span class="pill">' + escapeHTML(p.format) + '</span>' +
    '</div>';

    html += '<h2 class="modal__title" id="modal-title">' + escapeHTML(p.title) + '</h2>';
    html += '<p class="modal__lede">' + escapeHTML(p.subtitle) + '</p>';

    html += '<div class="modal__desc">' + (p.description || []).map(function (para) { return '<p>' + escapeHTML(para) + '</p>'; }).join('') + '</div>';

    if (Array.isArray(p.facts) && p.facts.length > 0) {
      html += '<ul class="factrow" aria-label="At a glance">' + p.facts.map(function (fact) { return '<li class="fact">' + escapeHTML(fact) + '</li>'; }).join('') + '</ul>';
    }

    if (p.bestFor) {
      html += '<p class="bestfor"><strong>Who it is for</strong>' + escapeHTML(p.bestFor) + '</p>';
    }

    html += '<section class="modal__section" aria-labelledby="modal-includes-title">' +
      '<h3 class="modal__h3" id="modal-includes-title">What is included</h3>' +
      '<ul class="checklist">' + (p.includes || []).map(function (item) { return '<li>' + escapeHTML(item) + '</li>'; }).join('') + '</ul>' +
    '</section>';

    if (isBundle && Array.isArray(p.includesSlugs) && p.includesSlugs.length > 0) {
      html += '<section class="modal__section" aria-labelledby="modal-routine-title">' +
        '<h3 class="modal__h3" id="modal-routine-title">Open any product in the bundle</h3>' +
        '<div class="routine">' + p.includesSlugs.map(function (slug) {
          var item = state.bySlug[slug];
          if (!item) return '';
          return '<a href="#product/' + encodeURIComponent(item.slug) + '" data-switch-product="' + escapeHTML(item.slug) + '">' +
            '<img src="' + escapeHTML(item.cover) + '" alt="" width="1280" height="720" loading="lazy" decoding="async">' +
            '<span><b>' + escapeHTML(item.title) + '</b><small>' + escapeHTML(item.format) + ' · ' + escapeHTML(price(item.price)) + '</small></span></a>';
        }).join('') + '</div>' +
      '</section>';
    }

    if (p.licenseNote) {
      html += '<p class="bestfor"><strong>Licence</strong>' + escapeHTML(p.licenseNote.replace(/^Licence:\s*/i, '')) + '</p>';
    }

    /* Buy box */
    html += '<div class="buybox" data-buybox data-slug="' + escapeHTML(p.slug) + '">';
    html += '<div class="buybox__row">' +
      '<p class="buybox__price"><strong>' + escapeHTML(price(p.price)) + '</strong>' +
        (wasPrice ? '<span class="was">Separately <s>' + escapeHTML(price(wasPrice)) + '</s></span>' : '') +
      '</p>' +
      (wasPrice ? '<span class="buybox__save">Save ' + escapeHTML(price(save)) + ' · ' + savePct + '%</span>' : '') +
    '</div>';
    html += '<div data-buy-area>' + buyAreaHTML(p, checkout) + '</div>';
    if (checkout.configured) {
      html += '<p class="buybox__note">Checkout opens in a new tab and is handled by the payment provider. One-time payment in ' + escapeHTML(state.store.currency) + '.</p>' +
        '<ul class="buybox__trust" role="list"><li>Instant digital download</li><li>One-time payment</li><li>No subscription</li></ul>';
    } else {
      html += '<p class="buybox__note">One-time payment in ' + escapeHTML(state.store.currency) + ' when available. No subscription.</p>';
    }
    if (!isBundle && bundle) {
      html += '<p class="buybox__link" style="margin-top:14px">Or get this and the other six products in the ' +
        '<button type="button" class="buybox__inline-link" data-open-bundle="' + escapeHTML(bundle.slug) + '">Everything Bundle — ' + escapeHTML(price(bundle.price)) + '</button>.</p>';
    }
    html += '</div>';

    html += '</div>'; /* /modal__main */
    html += '</div>'; /* /modal__grid */
    return html;
  }

  function renderModal(slug) {
    var p = state.bySlug[slug];
    if (!p) return false;
    state.activeSlug = slug;
    els['modal-panel'].innerHTML = modalHTML(p);
    els['modal-panel'].setAttribute('style', '--accent:' + safeColor(p.accent, '#141714') + ';--accent-soft:' + safeColor(p.accentSoft, '#ece8de'));
    els.dialog.setAttribute('aria-label', p.title + ' — product details');
    return true;
  }

  /* --------------------------- Modal open / close --------------------------- */

  function slugFromHash(hash) {
    var match = /^#product\/([^/?#]+)\/?$/.exec(hash || '');
    if (!match) return null;
    var slug = match[1];
    try { slug = decodeURIComponent(slug); } catch (err) { /* keep raw */ }
    return Object.prototype.hasOwnProperty.call(state.bySlug, slug) ? slug : null;
  }

  function writeHash(hash) {
    try {
      history.pushState(null, '', hash);
    } catch (err) {
      location.hash = hash; /* older file:// environments */
    }
  }

  function clearHash() {
    try {
      history.replaceState(null, '', location.pathname + location.search);
    } catch (err) {
      location.hash = '';
    }
  }

  function openProduct(slug, options) {
    options = options || {};
    var p = state.bySlug[slug];
    if (!p || !els.dialog) return;

    var wasOpen = els.dialog.open;
    if (!renderModal(slug)) return;

    if (!els.dialog.open) {
      if (typeof els.dialog.showModal === 'function') els.dialog.showModal();
      else els.dialog.setAttribute('open', '');
      document.documentElement.classList.add('modal-open');
    }
    if (options.pushHistory !== false) writeHash('#product/' + encodeURIComponent(slug));

    if (wasOpen) {
      var closeBtn = els.dialog.querySelector('[data-close]');
      if (closeBtn) closeBtn.focus({ preventScroll: true });
    }
    els.dialog.scrollTop = 0;
  }

  function closeModal() {
    if (!els.dialog.open) return;
    if (typeof els.dialog.close === 'function') els.dialog.close();
    else { els.dialog.removeAttribute('open'); onDialogClosed(); }
  }

  function onDialogClosed() {
    state.activeSlug = null;
    document.documentElement.classList.remove('modal-open');
    if (slugFromHash(location.hash) !== null) clearHash();
  }

  function routeFromHash() {
    var slug = slugFromHash(location.hash);
    if (slug) {
      if (!els.dialog.open || state.activeSlug !== slug) openProduct(slug, { pushHistory: false });
    } else if (els.dialog.open) {
      closeModal();
    }
  }

  /* ------------------------------ Event wiring ------------------------------ */

  /* ---------- Cover image fallback: keeps cards tidy if a cover file fails to load ---------- */
  function markCoverMissing(img) {
    if (!img || img.tagName !== 'IMG' || img.getAttribute('data-missing') === 'true') return;
    if (!img.closest('.card__media, .modal__cover, .bundle__cover, .hero__shot')) return;
    img.setAttribute('data-missing', 'true');
    img.style.display = 'none';
    var holder = img.parentElement;
    if (holder && holder.matches('.card__media, .modal__cover, .bundle__cover')) {
      holder.classList.add('is-missing');
      if (!holder.getAttribute('data-fallback')) holder.setAttribute('data-fallback', img.getAttribute('alt') || 'Cover image');
    }
  }

  function scanBrokenCovers() {
    Array.prototype.forEach.call(document.images, function (img) {
      if (img.getAttribute('loading') === 'lazy') return;
      if (img.complete && img.naturalWidth === 0 && (img.getAttribute('src') || '').length > 0) markCoverMissing(img);
    });
  }

  document.addEventListener('error', function (ev) { markCoverMissing(ev.target); }, true);

  function wireEvents() {
    // Category filter chips (rendered by renderFilters, so delegate on the container).
    els.filters.addEventListener('click', function (event) {
      var chip = event.target.closest ? event.target.closest('.chip') : null;
      if (!chip) return;
      applyFilter(chip.getAttribute('data-filter'), true);
    });

    // Header shadow once the page scrolls.
    var onScroll = function () {
      els.header.classList.toggle('is-stuck', window.scrollY > 8);
    };
    window.addEventListener('scroll', onScroll, { passive: true });
    onScroll();

    // Modal: close button, bundle shortcut, clicking the backdrop, native cancel (Esc).
    els.dialog.addEventListener('click', function (event) {
      var target = event.target;
      if (target.closest && target.closest('[data-close]')) { closeModal(); return; }
      var bundleBtn = target.closest ? target.closest('[data-open-bundle]') : null;
      if (bundleBtn) { openProduct(bundleBtn.getAttribute('data-open-bundle')); return; }
      if (target === els.dialog) closeModal(); // backdrop click (content sits inside .modal__panel)
    });
    els.dialog.addEventListener('close', onDialogClosed);
    els.dialog.addEventListener('cancel', function () {
      // Native Esc handling closes the dialog; the 'close' event then clears the hash.
    });

    // Back / forward buttons and in-page #product/<slug> links.
    window.addEventListener('hashchange', routeFromHash);
    window.addEventListener('popstate', routeFromHash);
  }

  /* ---------------------------------- Boot ---------------------------------- */

  async function init() {
    els.header = document.getElementById('site-header');
    els.filters = document.getElementById('filters');
    els.results = document.getElementById('results');
    els.grid = document.getElementById('product-grid');
    els['grid-fallback'] = document.getElementById('grid-fallback');
    els['bundle-list'] = document.getElementById('bundle-list');
    els['footer-products'] = document.getElementById('footer-products');
    els.dialog = document.getElementById('product-dialog');
    els['modal-panel'] = document.getElementById('modal-panel');

    if (!els.grid || !els.filters || !els.results || !els.dialog) return;

    wireEvents();
    scanBrokenCovers();

    var data = await loadData();
    applyData(data);
    EMBEDDED_FALLBACK = data.sources.products === 'embedded copy' && data.sources.links === 'embedded copy';

    renderFilters();
    renderGrid();
    applyFilter('all', false);
    renderBundle();
    renderFooter();
    routeFromHash();

    document.documentElement.setAttribute('data-store-ready', 'true');
    document.documentElement.setAttribute('data-products-source', data.sources.products);
    document.documentElement.setAttribute('data-links-source', data.sources.links);

    // Small read-only handle for debugging and automated checks.
    window.__storefront = {
      get sources() { return Object.assign({}, state.sources); },
      get products() { return state.products; },
      get filter() { return state.filter; },
      get activeSlug() { return state.activeSlug; },
      checkoutStateFor: checkoutStateFor,
      openProduct: openProduct,
      closeModal: closeModal
    };
  }

  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', init);
  else init();
})();
