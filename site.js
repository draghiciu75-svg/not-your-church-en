const NYC_SCRIPT_BASE = document.currentScript?.src || document.baseURI;
const ALL_LANGS = ["en"];
  const STORAGE_KEY_LANG = "nyc_preferred_lang_v2";
  const STORAGE_KEY_POSTS = "nyc_pastor_custom_posts_v1";

  // ==================== CENTRAL SITE CONFIG ====================
  // Paste your external service URLs here whenever ready.
  // Empty URLs fall back cleanly to the working contact form (zero dead links).
  const SITE_CONFIG = {
    formspreeEndpoint: "https://formspree.io/f/mrpkerqd",   // Active Formspree endpoint (submissions saved in dashboard + email)
    bookingIntroUrl: "https://cal.com/constantin-draghiciu-wd5dew/15min",     // Cal.com link for Free Intro Call (15 min)
    bookingOneOnOneUrl: "https://cal.com/constantin-draghiciu-wd5dew/30min",  // Cal.com link for One-on-One Session (30 min)
    newsletterActionUrl: "", // Optional MailerLite / Formspree endpoint for newsletter signups
    substackUrl: "https://dandraghiciu.substack.com"          // Substack publication URL
  };
  const FORMSPREE_ENDPOINT = SITE_CONFIG.formspreeEndpoint;
  const CAL_BOOKING_URL = SITE_CONFIG.bookingIntroUrl;

  const TRANSLATIONS = {
    en: {
      pageTitle: "What Remains Sacred — Honest Conversations About Faith & Doubt",
      pageDesc: "Judgment-free space for seekers, doubters and the spiritually unaffiliated. Free intro calls, small circles and one-on-one talks with a theologian (M.A. Theology, 20+ years).",
      navHow: "How it works",
      navAbout: "About",
      navDaily: "Daily",
      navFaq: "FAQ",
      navContact: "Get in touch",
      heroEyebrow: "For seekers, doubters and the spiritually unaffiliated",
      heroTitle: "You outgrew the institution. <em>Not the questions.</em>",
      heroLead: "\"What Remains Sacred\" is a calm, judgment-free space to talk honestly about faith, doubt and meaning — in small online circles or one-on-one, with a theologian who has spent two decades listening to people.",
      heroCtaPrimary: "Book a free intro call",
      heroCtaSecondary: "Try Let’s Talk About the Soul ↗",
      trust1: "<b>20+ years</b>pastoral conversations",
      trust2: "<b>M.A. Theology</b>Friedensau, Germany",
      trust3: "<b>English</b>US &amp; European time zones",
      heroBadgeRole: "Founder · Theologian",
      howEyebrow: "How it works",
      howTitle: "Room to think out loud — without anyone telling you what to conclude.",
      howLead: "Whether you still believe, no longer believe, or aren't sure what you believe, you're welcome as you are.",
      how1Title: "Start with a conversation",
      how1Desc: "A free 15-minute intro call to hear what brought you here and see if this is a good fit. No pressure, no follow-up guilt.",
      how2Title: "Join a small circle",
      how2Desc: "Groups of 8–12 people meet weekly on Zoom, scheduled for US and European time zones. Honest questions, moderated with care.",
      how3Title: "Go deeper one-on-one",
      how3Desc: "Private sessions for questions you'd rather not bring to a group — deconstruction, grief, doubt, Scripture, or finding your footing again.",
      btnReadBlog: "Read on Substack / Blog ↗",
      nlEyebrow: "Newsletter",
      nlTitle: "Get the reflections by email.",
      nlLead: "One honest note per week — no spam, no preaching, unsubscribe in one click.",
      nlPlaceholder: "you@example.com",
      nlBtn: "Subscribe",
      nlSending: "Subscribing…",
      nlInvalid: "Please enter a valid email address.",
      nlSuccess: "You're on the list! Watch your inbox for the next reflection.",
      nlError: "Could not subscribe right now. Please try again.",
      nlPrivacy: "Zero ad trackers. See our <a href=\"privacy.html\">privacy notice</a>.",
      calBtnLabel: "Schedule free intro call (Cal.com) ↗",
      footTerms: "Terms & Refunds",
      aboutEyebrow: "About the founder",
      aboutCred1: "M.A. Theology, Friedensau",
      aboutCred2: "20+ years pastoral work",
      aboutP1: "In our increasingly secularized society, I have met and continue to meet people who haven't lost their need for meaning — only their patience with institutions that offer neither satisfactory answers nor solutions.",
      aboutP2: "\"What Remains Sacred\" is my answer to that: a place that takes people seriously with a smile on its face. You don't need to agree with me, believe what I believe, or stay any longer than is useful to you.",
      aboutQuote: "“If an institution can't survive a good joke about itself, it probably takes itself far too seriously. Here we laugh at rigidity — while taking people seriously.”",
      dailyEyebrow: "Daily Devotional",
      dailyTitle: "Daily reflections",
      dailyLead: "Short notes, honest observations, and coffee-break self-irony by Constantin Daniel Ziegler.",
      dailyBadgeToday: "Today's Note",
      dailyBadgeArchive: "Archive",
      postAuthor: "Constantin Daniel Ziegler",
      btnNewPost: "+ New post",
      composerHeading: "Publish a new reflection",
      composerHint: "Posts saved here appear immediately in this browser; export the JSON to add them permanently to the site.",
      lblPostDate: "Date",
      lblPostTitle: "Title",
      lblPostBody: "Reflection",
      btnPublishPost: "Publish post",
      btnExportSnippet: "Export JSON",
      btnDeletePost: "Delete",
      composerPublished: "Published locally!",
      shareHashtags: "#WhatRemainsSacred #HonestFaith #DailyReflection",
      footDaily: "Daily devotional",
      belEyebrow: "Where we stand",
      belTitle: "Our statement of faith is short.",
      belLead: "We have convictions. We just don't make them an entry requirement.",
      bel1: "<b>God</b><span>We believe. Please don't patronize us — we won't patronize you.</span>",
      bel2: "<b>Jesus</b><span>Our hero. Even if he's not yours.</span>",
      bel3: "<b>The Bible</b><span>Read in context, with honesty. It wasn't written <i>to</i> you — but it is still relevant.</span>",
      bel4: "<b>Doubt</b><span>Welcome here. Often it's where the real conversation starts.</span>",
      bel5: "<b>The Church</b><span>If you get involved, we might have one.</span>",
      faqEyebrow: "Questions",
      faqTitle: "Frequently asked",
      q1: "Do I have to be religious to join?",
      a1: "No. Circles include believers, former believers, agnostics and atheists. The only expectation is that you listen to others with the same respect you'd want.",
      q2: "Is this therapy?",
      a2: "No. These are spiritual and pastoral conversations, not psychotherapy or medical treatment. If you're dealing with a mental-health condition, please also work with a licensed professional. If you are in crisis in the US, call or text 988; in Europe, call 112.",
      q3: "Is this a church?",
      a3: "No. It doesn't belong to any religion, doesn't tell you how to live, and you can leave anytime without anyone trying to win you back.",
      q4: "Is this satire, or do you actually care?",
      a4: "Both. We poke fun at institutions that take themselves too seriously, and we are completely serious about listening to people well.",
      q5: "How do the circles work across time zones?",
      a5: "Circles are grouped by region (US Eastern, Central, Mountain, Pacific and Europe). After you sign up, you'll be matched to a group and receive the Zoom link by email.",
      q6: "How can I help?",
      a6: "The biggest help is sharing this space with someone who could use an honest, judgment-free conversation, joining the discussions, or reaching out through the form below if you'd like to get involved, support the project, or collaborate.",
      contactEyebrow: "Get in touch",
      contactTitle: "Start with a free conversation.",
      contactLead: "Tell me a little about yourself and what you're interested in. I'll reply personally within two working days.",
      cp1: "<b>Free intro call</b>15 minutes, no commitment",
      cp2: "<b>Language</b>English",
      cp3: "<b>Time zones</b>US Eastern to Pacific, and Europe",
      lblName: "Full name",
      lblEmail: "Email",
      lblZone: "Time zone",
      zones: {
        cet: "Central Europe (CET)",
        eet: "Eastern Europe (EET)",
        other: "Other"
      },
      defaultZone: "US Eastern (ET)",
      lblInterest: "I'm interested in",
      interests: {
        intro: "Free intro call",
        circle: "Small Circle",
        oneonone: "One-on-One session",
        curious: "Just curious"
      },
      lblMessage: "Anything you'd like me to know? <span style=\"font-weight:400;color:var(--muted)\">(optional)</span>",
      lblConsent: "I explicitly consent to Constantin Daniel Ziegler processing my inquiry — including any personal religious or spiritual beliefs I choose to share — under Art. 6(1)(a) &amp; Art. 9(2)(a) GDPR via Formspree so he can reply. I can withdraw consent anytime at <a href=\"mailto:draghiciu75@gmail.com\">draghiciu75@gmail.com</a>.",
      btnSubmit: "Send message",
      btnSending: "Sending…",
      formInvalid: "Please enter your name and a valid email address.",
      formConsentRequired: "Please tick the privacy consent box before sending your message.",
      formSuccess: "Thank you — your message is on its way. I'll reply within two working days.",
      formError: "Something went wrong. Please try again, or email draghiciu75@gmail.com.",
      formPrivacy: "Your details are used only to reply to you. See the <a href=\"privacy.html\">privacy notice</a>.",
      footTagline: "Honest conversations about faith and doubt.<br />Founded by Constantin Daniel Ziegler.",
      footFaq: "FAQ",
      footPrivacy: "Privacy",
      footDisclaimer: "\"What Remains Sacred\" offers spiritual and pastoral conversation. It is not a licensed counseling, psychotherapy or medical service and does not diagnose or treat any condition. If you are in crisis, call or text 988 (US) or 112 (EU). © {year} Constantin Daniel Ziegler."
    },
  };

  let currentLang = "en";
  let userPickedZone = false;
  const currentYear = new Date().getFullYear();

  const LEGACY_LANG_KEY = "nyc_lang";
  function saveLanguage(lang) {
    try {
      localStorage.setItem(STORAGE_KEY_LANG, lang);
      localStorage.setItem(LEGACY_LANG_KEY, lang);
    } catch (_) {}
  }
  function getPageLang() {
    const attr = (document.documentElement.dataset.pageLang || "").toLowerCase();
    if (ALL_LANGS.includes(attr)) return attr;
    const p = location.pathname || "";
    if (/\/ro(\/|$)/.test(p)) return "ro";
    if (/\/de(\/|$)/.test(p)) return "de";
    return null;
  }

  function localizedUrlFor(targetLang) {
    if (location.protocol !== "http:" && location.protocol !== "https:") return null;
    const baseHref = new URL("./", NYC_SCRIPT_BASE).pathname; // e.g. "/not-your-church/" or "/"
    const curPath = location.pathname;
    if (!curPath.startsWith(baseHref)) return null;
    let rel = curPath.slice(baseHref.length).replace(/^(?:ro|de)\//, "");
    if (rel === "index.html") rel = "";
    const prefix = targetLang === "en" ? "" : `${targetLang}/`;
    return `${baseHref}${prefix}${rel}${location.hash || ""}`;
  }

  function detectInitialLanguage() {
    return "en";
  }

  let siteTextOverrides = {};
  const STORAGE_KEY_TEXTS = "nyc_en_site_text_preview_v1";
  const STORAGE_KEY_GH_TOKEN = "nyc_en_gh_token_v1";
  const GH_REPO = "draghiciu75-svg/not-your-church-en";
  const GH_POSTS_PATH = "content/daily-posts.json";
  const GH_TEXTS_PATH = "content/site-text.json";

  function loadLocalTextOverrides() {
    try {
      const raw = localStorage.getItem(STORAGE_KEY_TEXTS);
      const parsed = raw ? JSON.parse(raw) : {};
      return parsed && typeof parsed === "object" && !Array.isArray(parsed) ? parsed : {};
    } catch (_) {
      return {};
    }
  }

  function getMergedEnDict() {
    return { ...TRANSLATIONS.en, ...siteTextOverrides, ...loadLocalTextOverrides() };
  }

  function applyLanguage() {
    currentLang = "en";
    const t = getMergedEnDict();

    document.documentElement.lang = currentLang;
    const isSubpage = /\/(how|about|daily|faq|contact)(\/|$)/.test(location.pathname || "");
    if (!isSubpage) {
      document.title = t.pageTitle;
      const metaDesc = document.querySelector('meta[name="description"]');
      if (metaDesc) metaDesc.setAttribute("content", t.pageDesc);
    }

    document.querySelectorAll(".lang-btn").forEach((btn) => {
      const isActive = btn.dataset.lang === currentLang;
      btn.classList.toggle("active", isActive);
      btn.setAttribute("aria-pressed", String(isActive));
    });

    document.querySelectorAll("[data-i18n]").forEach((el) => {
      const key = el.dataset.i18n;
      if (t[key] !== undefined) el.textContent = t[key];
    });

    const inSubdir = /\/(about|how|daily|faq|contact)(\/|$)/.test(location.pathname || "");
    document.querySelectorAll("[data-i18n-html]").forEach((el) => {
      const key = el.dataset.i18nHtml;
      if (t[key] !== undefined) {
        let htmlVal = t[key];
        if (inSubdir) {
          htmlVal = htmlVal.replace(/href="(privacy\.html|terms\.html)"/g, 'href="../$1"');
        }
        el.innerHTML = htmlVal;
      }
    });

    document.querySelectorAll("[data-i18n-list]").forEach((ul) => {
      const items = t[ul.dataset.i18nList];
      if (!Array.isArray(items)) return;
      ul.innerHTML = "";
      items.forEach((text) => {
        const li = document.createElement("li");
        li.textContent = text;
        ul.appendChild(li);
      });
    });

    const zoneSelect = document.getElementById("connectZone");
    if (zoneSelect) {
      zoneSelect.querySelectorAll("option[data-zone-key]").forEach((opt) => {
        const k = opt.dataset.zoneKey;
        if (t.zones[k]) opt.textContent = t.zones[k];
      });
      if (!userPickedZone) {
        zoneSelect.value = t.defaultZone;
      }
    }

    const interestSelect = document.getElementById("connectInterest");
    if (interestSelect) {
      Array.from(interestSelect.options).forEach((opt) => {
        if (t.interests[opt.value]) opt.textContent = t.interests[opt.value];
      });
    }

    const disclaimerEl = document.getElementById("footDisclaimer");
    if (disclaimerEl) {
      disclaimerEl.textContent = t.footDisclaimer.replace("{year}", String(currentYear));
    }

    const nlEmail = document.getElementById("newsletterEmail");
    if (nlEmail && t.nlPlaceholder) nlEmail.placeholder = t.nlPlaceholder;
    const calLink = document.getElementById("calBookingLink");
    if (calLink && t.calBtnLabel) calLink.textContent = t.calBtnLabel;

    renderDailyPosts();
  }

  // Daily posts live in content/daily-posts.json and optional page text overrides in content/site-text.json.
  let sharedFilePosts = [];
  async function loadSharedPostsFile() {
    if (!document.getElementById("dailyPostsList")) return;
    try {
      const res = await fetch(new URL("content/daily-posts.json?v=" + Date.now(), NYC_SCRIPT_BASE), { cache: "no-store" });
      if (!res.ok) throw new Error("HTTP " + res.status);
      const data = await res.json();
      sharedFilePosts = Array.isArray(data.posts) ? data.posts : [];
    } catch (err) {
      console.warn("[What Remains Sacred] Could not load content/daily-posts.json", err);
      sharedFilePosts = [];
    }
    renderDailyPosts();
  }

  async function loadSiteTextOverrides() {
    try {
      const res = await fetch(new URL("content/site-text.json?v=" + Date.now(), NYC_SCRIPT_BASE), { cache: "no-store" });
      if (res.ok) {
        const data = await res.json();
        if (data && typeof data === "object" && !Array.isArray(data)) {
          siteTextOverrides = data;
          if (Object.keys(siteTextOverrides).length) applyLanguage("en");
        }
      }
    } catch (_) {}
    populateSiteTextEditor();
  }

  // Optional photo for a post: "image" in content/daily-posts.json is the name of a file in img/editorial/ (without .webp).
  const POST_IMAGES = ["bible", "books", "coffee", "community", "field", "forest", "friends", "healing", "journal", "library", "morning", "mountain", "ocean", "podcast", "rain", "stars", "study", "sunrise", "talk"];
  function postImageHtml(key) {
    if (!POST_IMAGES.includes(key)) return "";
    const src = new URL(`img/editorial/${key}.webp`, NYC_SCRIPT_BASE).href;
    return `<div class="daily-thumb"><img src="${escapeHtml(src)}" alt="" loading="lazy" decoding="async" /></div>`;
  }

  // A post body can be a plain string or a list of paragraphs (each list item = one paragraph).
  function joinParagraphs(v) {
    return Array.isArray(v) ? v.join("\n\n") : String(v || "");
  }

  function escapeHtml(str) {
    return String(str)
      .replace(/&/g, "&amp;")
      .replace(/</g, "&lt;")
      .replace(/>/g, "&gt;")
      .replace(/"/g, "&quot;")
      .replace(/'/g, "&#39;");
  }

  function loadJsonList(key) {
    try {
      const raw = localStorage.getItem(key);
      const parsed = raw ? JSON.parse(raw) : [];
      return Array.isArray(parsed) ? parsed : [];
    } catch (_) {
      return [];
    }
  }

  function saveJsonList(key, arr) {
    try { localStorage.setItem(key, JSON.stringify(arr)); } catch (_) {}
  }

  async function copyToClipboardSafe(text) {
    try {
      await navigator.clipboard.writeText(text);
    } catch (_) {
      const ta = document.createElement("textarea");
      ta.value = text;
      document.body.appendChild(ta);
      ta.select();
      document.execCommand("copy");
      ta.remove();
    }
  }

  function toBase64Utf8(str) {
    return btoa(unescape(encodeURIComponent(str)));
  }

  function fromBase64Utf8(b64) {
    return decodeURIComponent(escape(atob(b64.replace(/\n/g, ""))));
  }

  let ghToken = "";
  let ghUnlocked = false;
  try {
    ghToken = sessionStorage.getItem(STORAGE_KEY_GH_TOKEN) || "";
    localStorage.removeItem(STORAGE_KEY_GH_TOKEN);
  } catch (_) {}

  async function verifyGitHubToken(token, silent = false) {
    const statusEl = document.getElementById("ghAuthStatus");
    if (!token) return false;
    try {
      const res = await fetch(`https://api.github.com/repos/${GH_REPO}`, {
        headers: { Authorization: `Bearer ${token}`, Accept: "application/vnd.github+json" }
      });
      if (res.ok) {
        const repo = await res.json();
        if (repo?.permissions?.push || repo?.permissions?.admin) {
          ghToken = token;
          ghUnlocked = true;
          try { sessionStorage.setItem(STORAGE_KEY_GH_TOKEN, token); localStorage.removeItem(STORAGE_KEY_GH_TOKEN); } catch (_) {}
          updateGhAuthUI();
          if (!silent && statusEl) {
            statusEl.className = "form-status success";
            statusEl.textContent = "☁️ GitHub Admin connected — every save commits live to not-your-church-en!";
          }
          return true;
        }
        if (!silent && statusEl) {
          statusEl.className = "form-status error";
          statusEl.textContent = "GitHub Token lacks write permission — set Permissions → Contents: Read and write for not-your-church-en.";
        }
        return false;
      }
    } catch (_) {}
    ghUnlocked = false;
    updateGhAuthUI();
    if (!silent && statusEl) {
      statusEl.className = "form-status error";
      statusEl.textContent = "Invalid GitHub Token — paste a token starting with github_pat_ or ghp_ with Contents: Read and write.";
    }
    return false;
  }

  function updateGhAuthUI() {
    const stateEl = document.getElementById("ghStateText");
    const loginRow = document.getElementById("ghLoginRow");
    const logoutBtn = document.getElementById("btnGhLogout");
    if (stateEl) {
      stateEl.textContent = ghUnlocked
        ? "☁️ Connected to GitHub (draghiciu75-svg/not-your-church-en) — edits commit live (~1 min to deploy)."
        : "Paste your GitHub Token (Contents: Read & Write for not-your-church-en) to publish live, or edit locally and download the JSON file.";
    }
    if (loginRow) loginRow.style.display = ghUnlocked ? "none" : "flex";
    if (logoutBtn) logoutBtn.style.display = ghUnlocked ? "inline-flex" : "none";
  }

  async function githubCommitJson(filePath, message, mutator, fallbackDoc) {
    const apiUrl = `https://api.github.com/repos/${GH_REPO}/contents/${filePath}`;
    const headers = {
      Authorization: `Bearer ${ghToken}`,
      Accept: "application/vnd.github+json",
      "Content-Type": "application/json"
    };
    let sha = undefined;
    let doc = fallbackDoc;
    const getRes = await fetch(apiUrl, { headers, cache: "no-store" });
    if (getRes.ok) {
      const fileData = await getRes.json();
      sha = fileData.sha;
      try { doc = JSON.parse(fromBase64Utf8(fileData.content || "")); } catch (_) {}
    }
    const nextDoc = mutator(doc);
    const putRes = await fetch(apiUrl, {
      method: "PUT",
      headers,
      body: JSON.stringify({
        message,
        content: toBase64Utf8(JSON.stringify(nextDoc, null, 2) + "\n"),
        ...(sha ? { sha } : {})
      })
    });
    if (!putRes.ok) {
      const err = await putRes.json().catch(() => ({}));
      throw new Error(err.message || "GitHub commit failed");
    }
    return nextDoc;
  }

  function downloadJsonFile(filename, obj) {
    const blob = new Blob([JSON.stringify(obj, null, 2) + "\n"], { type: "application/json;charset=utf-8" });
    const url = URL.createObjectURL(blob);
    const a = Object.assign(document.createElement("a"), { href: url, download: filename });
    document.body.appendChild(a);
    a.click();
    a.remove();
    URL.revokeObjectURL(url);
  }

  function normalizePostEntry(p) {
    const date = p.date && typeof p.date === "object" ? (p.date.en || "") : (p.date || "");
    const title = p.title && typeof p.title === "object" ? (p.title.en || "") : (p.title || "");
    const rawBody = p.body && typeof p.body === "object" && !Array.isArray(p.body) ? (p.body.en || "") : (p.body || "");
    const paras = Array.isArray(rawBody) ? rawBody : String(rawBody).split(/\n\s*\n/).map((s) => s.trim()).filter(Boolean);
    return {
      date,
      title,
      ...(typeof p.image === "string" && p.image ? { image: p.image } : {}),
      body: paras
    };
  }

  function getMergedPostsArray() {
    const custom = loadJsonList(STORAGE_KEY_POSTS);
    if (custom.length) return custom.map(normalizePostEntry);
    return sharedFilePosts.map(normalizePostEntry);
  }

  function renderDailyPosts() {
    const t = getMergedEnDict();
    const list = document.getElementById("dailyPostsList");
    if (!list) return;
    list.innerHTML = "";

    const posts = getMergedPostsArray();
    posts.forEach((post, i) => {
      const art = document.createElement("article");
      const thumb = postImageHtml(post.image || "");
      const bodyStr = joinParagraphs(post.body);
      art.className = "daily-card" + (i === 0 ? " featured-post" : "") + (thumb ? " has-thumb" : "");
      const badge = i === 0 ? t.dailyBadgeToday : t.dailyBadgeArchive;
      const low = `${post.title} ${bodyStr}`.toLowerCase();
      const chatTopic = /hurt|church|waiter|trauma/.test(low) ? "church_hurt" : /peace|anxiet|war|weapon|calm/.test(low) ? "anxiety" : /doubt|ego|atheist|fanatic/.test(low) ? "doubt" : "reflection";
      const chatUrl = `https://not-your-church-org.github.io/not-your-bible-chat/?topic=${chatTopic}&lang=en`;
      art.innerHTML = `
        ${thumb}
        <div class="daily-meta">
          <span class="daily-badge">${escapeHtml(badge)}</span>
          <span>${escapeHtml(post.date)}</span>
        </div>
        <h3>${escapeHtml(post.title)}</h3>
        <p class="daily-body">${escapeHtml(bodyStr)}</p>
        <div class="daily-foot">
          <span>${escapeHtml(t.postAuthor)}</span>
          <div class="daily-share">
            <a class="pill-btn" href="${chatUrl}" target="_blank" rel="noopener">Bible Chat ↗</a>
            <button type="button" class="pill-btn" data-share="Instagram">Instagram</button>
            <button type="button" class="pill-btn" data-share="TikTok">TikTok</button>
            <button type="button" class="pill-btn admin-only" data-edit="${i}">Edit</button>
            <button type="button" class="pill-btn danger admin-only" data-del="${i}">${escapeHtml(t.btnDeletePost)}</button>
          </div>
        </div>
      `;
      art.querySelectorAll("[data-share]").forEach((btn) => {
        btn.addEventListener("click", () => {
          const payload = `${post.title}\n\n${bodyStr}\n\nhttps://not-your-church-org.github.io/not-your-church-en/\n${t.shareHashtags}`;
          copyToClipboardSafe(payload);
          const orig = btn.dataset.share;
          btn.textContent = "✓";
          setTimeout(() => { btn.textContent = orig; }, 1400);
        });
      });
      const editBtn = art.querySelector("[data-edit]");
      if (editBtn) {
        editBtn.addEventListener("click", () => {
          const panel = document.getElementById("postComposer");
          if (panel) panel.classList.add("open");
          const tabPosts = document.getElementById("tabAdminPosts");
          if (tabPosts) tabPosts.click();
          const idxEl = document.getElementById("postEditIndex");
          if (idxEl) idxEl.value = String(i);
          document.getElementById("postDateInput").value = post.date || "";
          document.getElementById("postTitleInput").value = post.title || "";
          const imgSel = document.getElementById("postImageInput");
          if (imgSel) imgSel.value = post.image || "";
          document.getElementById("postBodyInput").value = bodyStr;
          document.getElementById("btnPublishPost").textContent = "Update post";
          const cancelBtn = document.getElementById("btnCancelPostEdit");
          if (cancelBtn) cancelBtn.style.display = "inline-flex";
          panel?.scrollIntoView({ behavior: "smooth" });
        });
      }
      const delBtn = art.querySelector("[data-del]");
      if (delBtn) {
        delBtn.addEventListener("click", async () => {
          if (!confirm(`Delete "${post.title}"?`)) return;
          const idx = Number(delBtn.dataset.del);
          const st = document.getElementById("composerStatus");
          if (ghUnlocked && ghToken) {
            try {
              const nextDoc = await githubCommitJson(
                GH_POSTS_PATH,
                `Admin Studio: delete daily post`,
                (doc) => {
                  const arr = Array.isArray(doc?.posts) ? doc.posts.map(normalizePostEntry) : getMergedPostsArray();
                  arr.splice(idx, 1);
                  return { _readme: doc?._readme || "Daily reflections for What Remains Sacred (English edition).", posts: arr };
                },
                { _readme: "Daily reflections for What Remains Sacred (English edition).", posts: getMergedPostsArray() }
              );
              sharedFilePosts = nextDoc.posts || [];
              saveJsonList(STORAGE_KEY_POSTS, []);
              if (st) { st.className = "form-status success"; st.textContent = "☁️ Deleted live from GitHub!"; }
              renderDailyPosts();
            } catch (err) {
              if (st) { st.className = "form-status error"; st.textContent = err.message; }
            }
            return;
          }
          const arr = getMergedPostsArray();
          arr.splice(idx, 1);
          saveJsonList(STORAGE_KEY_POSTS, arr);
          if (st) { st.className = "form-status success"; st.textContent = "Deleted locally for preview. Unlock GitHub or click Download daily-posts.json."; }
          renderDailyPosts();
        });
      }
      list.appendChild(art);
    });
  }

  const EDITABLE_TEXT_KEYS = [
    ["heroEyebrow", "Hero — Eyebrow"],
    ["heroTitle", "Hero — Main Headline (HTML)"],
    ["heroLead", "Hero — Intro Paragraph"],
    ["heroCtaPrimary", "Hero — Primary Button"],
    ["heroCtaSecondary", "Hero — Secondary Button"],
    ["howTitle", "How it works — Heading"],
    ["howLead", "How it works — Intro"],
    ["how1Title", "How it works — Card 1 Title"],
    ["how1Desc", "How it works — Card 1 Description"],
    ["how2Title", "How it works — Card 2 Title"],
    ["how2Desc", "How it works — Card 2 Description"],
    ["how3Title", "How it works — Card 3 Title"],
    ["how3Desc", "How it works — Card 3 Description"],
    ["aboutEyebrow", "About — Eyebrow"],
    ["aboutP1", "About — Paragraph 1"],
    ["aboutP2", "About — Paragraph 2"],
    ["aboutQuote", "About — Quote"],
    ["dailyTitle", "Daily — Heading"],
    ["dailyLead", "Daily — Intro"],
    ["belTitle", "Beliefs — Heading"],
    ["belLead", "Beliefs — Intro"],
    ["bel1", "Beliefs — God (HTML)"],
    ["bel2", "Beliefs — Jesus (HTML)"],
    ["bel3", "Beliefs — The Bible (HTML)"],
    ["bel4", "Beliefs — Doubt (HTML)"],
    ["bel5", "Beliefs — The Church (HTML)"],
    ["q1", "FAQ 1 — Question"], ["a1", "FAQ 1 — Answer"],
    ["q2", "FAQ 2 — Question"], ["a2", "FAQ 2 — Answer"],
    ["q3", "FAQ 3 — Question"], ["a3", "FAQ 3 — Answer"],
    ["q4", "FAQ 4 — Question"], ["a4", "FAQ 4 — Answer"],
    ["q5", "FAQ 5 — Question"], ["a5", "FAQ 5 — Answer"],
    ["q6", "FAQ 6 — Question"], ["a6", "FAQ 6 — Answer"],
    ["contactTitle", "Contact — Heading"],
    ["contactLead", "Contact — Intro"],
    ["nlTitle", "Newsletter — Heading"],
    ["nlLead", "Newsletter — Intro"],
    ["footTagline", "Footer — Tagline (HTML)"]
  ];

  function populateSiteTextEditor() {
    const sel = document.getElementById("siteTextKeySelect");
    const valEl = document.getElementById("siteTextValueInput");
    if (!sel || !valEl) return;
    if (!sel.options.length) {
      EDITABLE_TEXT_KEYS.forEach(([key, label]) => {
        const opt = document.createElement("option");
        opt.value = key;
        opt.textContent = label;
        sel.appendChild(opt);
      });
    }
    const dict = getMergedEnDict();
    valEl.value = dict[sel.value] || "";
  }

  // Admin Mode (?admin=1)
  if (new URLSearchParams(window.location.search).get("admin") === "1") {
    document.body.classList.add("is-admin");
    const panel = document.getElementById("postComposer");
    if (panel) panel.classList.add("open");
    updateGhAuthUI();
    populateSiteTextEditor();
    if (ghToken) verifyGitHubToken(ghToken, true);
  }
  document.getElementById("btnToggleComposer")?.addEventListener("click", () => {
    document.getElementById("postComposer")?.classList.toggle("open");
  });
  document.getElementById("btnGhUnlock")?.addEventListener("click", async () => {
    const inp = document.getElementById("ghTokenInput");
    const tok = (inp?.value || "").trim();
    if (inp) inp.value = "";
    await verifyGitHubToken(tok, false);
  });
  document.getElementById("btnGhLogout")?.addEventListener("click", () => {
    ghToken = "";
    ghUnlocked = false;
    try { sessionStorage.removeItem(STORAGE_KEY_GH_TOKEN); localStorage.removeItem(STORAGE_KEY_GH_TOKEN); } catch (_) {}
    updateGhAuthUI();
    const st = document.getElementById("ghAuthStatus");
    if (st) { st.className = "form-status"; st.textContent = "Signed out of GitHub Admin."; }
  });
  document.querySelectorAll("[data-admin-tab]").forEach((btn) => {
    btn.addEventListener("click", () => {
      const target = btn.dataset.adminTab;
      document.querySelectorAll("[data-admin-tab]").forEach((b) => {
        b.className = b.dataset.adminTab === target ? "btn btn-primary" : "btn btn-ghost";
      });
      const pPosts = document.getElementById("adminTabPosts");
      const pTexts = document.getElementById("adminTabTexts");
      if (pPosts) pPosts.style.display = target === "posts" ? "block" : "none";
      if (pTexts) pTexts.style.display = target === "texts" ? "block" : "none";
      if (target === "texts") populateSiteTextEditor();
    });
  });
  document.getElementById("siteTextKeySelect")?.addEventListener("change", populateSiteTextEditor);

  document.getElementById("btnCancelPostEdit")?.addEventListener("click", () => {
    const idxEl = document.getElementById("postEditIndex");
    if (idxEl) idxEl.value = "";
    document.getElementById("postDateInput").value = "";
    document.getElementById("postTitleInput").value = "";
    const imgSel = document.getElementById("postImageInput");
    if (imgSel) imgSel.value = "";
    document.getElementById("postBodyInput").value = "";
    document.getElementById("btnPublishPost").textContent = "Publish post";
    document.getElementById("btnCancelPostEdit").style.display = "none";
  });

  document.getElementById("btnPublishPost")?.addEventListener("click", async () => {
    const dateRaw = (document.getElementById("postDateInput").value || "").trim();
    const date = dateRaw || new Date().toLocaleDateString("en-US", { month: "long", day: "numeric", year: "numeric" });
    const title = document.getElementById("postTitleInput").value.trim();
    const image = (document.getElementById("postImageInput")?.value || "").trim();
    const bodyText = document.getElementById("postBodyInput").value.trim();
    const editIdxStr = (document.getElementById("postEditIndex")?.value || "").trim();
    const st = document.getElementById("composerStatus");
    if (!title || !bodyText) return;

    const entry = {
      date,
      title,
      ...(image ? { image } : {}),
      body: bodyText.split(/\n\s*\n/).map((s) => s.trim()).filter(Boolean)
    };
    const isEdit = editIdxStr !== "";
    const editIdx = isEdit ? Number(editIdxStr) : -1;

    if (ghUnlocked && ghToken) {
      try {
        const nextDoc = await githubCommitJson(
          GH_POSTS_PATH,
          `Admin Studio: ${isEdit ? "edit" : "add"} daily post`,
          (doc) => {
            const arr = Array.isArray(doc?.posts) ? doc.posts.map(normalizePostEntry) : getMergedPostsArray();
            if (isEdit && editIdx >= 0 && editIdx < arr.length) arr[editIdx] = entry;
            else arr.unshift(entry);
            return { _readme: doc?._readme || "Daily reflections for What Remains Sacred (English edition).", posts: arr };
          },
          { _readme: "Daily reflections for What Remains Sacred (English edition).", posts: getMergedPostsArray() }
        );
        sharedFilePosts = nextDoc.posts || [];
        saveJsonList(STORAGE_KEY_POSTS, []);
        document.getElementById("btnCancelPostEdit")?.click();
        if (st) { st.className = "form-status success"; st.textContent = isEdit ? "☁️ Post updated live on GitHub!" : "☁️ Post published live on GitHub!"; }
        renderDailyPosts();
      } catch (err) {
        if (st) { st.className = "form-status error"; st.textContent = err.message; }
      }
      return;
    }

    const arr = getMergedPostsArray();
    if (isEdit && editIdx >= 0 && editIdx < arr.length) arr[editIdx] = entry;
    else arr.unshift(entry);
    saveJsonList(STORAGE_KEY_POSTS, arr);
    document.getElementById("btnCancelPostEdit")?.click();
    if (st) { st.className = "form-status success"; st.textContent = "Saved locally for preview. Unlock GitHub above or click Download daily-posts.json to publish."; }
    renderDailyPosts();
  });

  document.getElementById("btnDownloadPostsJson")?.addEventListener("click", () => {
    downloadJsonFile("daily-posts.json", {
      _readme: "Daily reflections for What Remains Sacred (English edition). First item = Today's Note, rest = Archive.",
      posts: getMergedPostsArray()
    });
  });

  document.getElementById("btnExportSnippet")?.addEventListener("click", () => {
    const box = document.getElementById("postSnippetBox");
    box.value = JSON.stringify({ posts: getMergedPostsArray() }, null, 2);
    box.classList.toggle("open");
  });

  document.getElementById("btnSaveSiteText")?.addEventListener("click", async () => {
    const key = document.getElementById("siteTextKeySelect")?.value;
    const val = document.getElementById("siteTextValueInput")?.value;
    const st = document.getElementById("siteTextStatus");
    if (!key) return;
    if (ghUnlocked && ghToken) {
      try {
        const nextDoc = await githubCommitJson(
          GH_TEXTS_PATH,
          `Admin Studio: update text ${key}`,
          (doc) => ({ ...(doc && typeof doc === "object" ? doc : {}), [key]: val }),
          {}
        );
        siteTextOverrides = nextDoc;
        try { localStorage.removeItem(STORAGE_KEY_TEXTS); } catch (_) {}
        applyLanguage("en");
        if (st) { st.className = "form-status success"; st.textContent = `☁️ Saved "${key}" live to GitHub!`; }
      } catch (err) {
        if (st) { st.className = "form-status error"; st.textContent = err.message; }
      }
      return;
    }
    const local = { ...siteTextOverrides, ...loadLocalTextOverrides(), [key]: val };
    try { localStorage.setItem(STORAGE_KEY_TEXTS, JSON.stringify(local)); } catch (_) {}
    applyLanguage("en");
    if (st) { st.className = "form-status success"; st.textContent = `Saved "${key}" locally for preview. Unlock GitHub or click Download site-text.json.`; }
  });

  document.getElementById("btnResetSiteText")?.addEventListener("click", async () => {
    const key = document.getElementById("siteTextKeySelect")?.value;
    const st = document.getElementById("siteTextStatus");
    if (!key) return;
    if (ghUnlocked && ghToken) {
      try {
        const nextDoc = await githubCommitJson(
          GH_TEXTS_PATH,
          `Admin Studio: reset text ${key}`,
          (doc) => { const c = { ...(doc && typeof doc === "object" ? doc : {}) }; delete c[key]; return c; },
          {}
        );
        siteTextOverrides = nextDoc;
        try { localStorage.removeItem(STORAGE_KEY_TEXTS); } catch (_) {}
        applyLanguage("en");
        populateSiteTextEditor();
        if (st) { st.className = "form-status success"; st.textContent = `☁️ Reset "${key}" to original text on GitHub!`; }
      } catch (err) {
        if (st) { st.className = "form-status error"; st.textContent = err.message; }
      }
      return;
    }
    const local = loadLocalTextOverrides();
    delete local[key];
    try { localStorage.setItem(STORAGE_KEY_TEXTS, JSON.stringify(local)); } catch (_) {}
    applyLanguage("en");
    populateSiteTextEditor();
    if (st) { st.className = "form-status success"; st.textContent = `Reset "${key}" locally.`; }
  });

  document.getElementById("btnDownloadSiteText")?.addEventListener("click", () => {
    downloadJsonFile("site-text.json", { ...siteTextOverrides, ...loadLocalTextOverrides() });
  });

  document.getElementById("connectZone")?.addEventListener("change", () => {
    userPickedZone = true;
  });

  document.querySelectorAll(".lang-btn").forEach((btn) => {
    btn.addEventListener("click", () => {
      const lang = btn.dataset.lang;
      if (!ALL_LANGS.includes(lang)) return;
      saveLanguage(lang);
      const nextUrl = localizedUrlFor(lang);
      if (nextUrl && nextUrl !== `${location.pathname}${location.hash || ""}`) {
        location.href = nextUrl;
        return;
      }
      applyLanguage(lang);
      const cs = document.getElementById("connectStatus"); if (cs) cs.textContent = "";
    });
  });

  document.querySelectorAll("[data-select-interest]").forEach((link) => {
    const val = link.dataset.selectInterest;
    if (val && link.tagName === "A") {
      const href = link.getAttribute("href") || "";
      if (/contact\/?(index\.html)?$/i.test(href) && !href.includes("interest=")) {
        link.setAttribute("href", `${href}?interest=${encodeURIComponent(val)}#contact`);
      }
    }
    link.addEventListener("click", () => {
      const sel = document.getElementById("connectInterest");
      if (sel && val) sel.value = val;
    });
  });

  // Pre-select #connectInterest automatically when arriving via ?interest=circle|oneonone|intro
  try {
    const preInterest = new URLSearchParams(window.location.search).get("interest");
    const sel = document.getElementById("connectInterest");
    if (preInterest && sel && [...sel.options].some((o) => o.value === preInterest)) {
      sel.value = preInterest;
    }
  } catch (_) {}

  applyLanguage(detectInitialLanguage());

  // Wire external Booking (Cal.com) and Substack links from SITE_CONFIG
  function bindExternalLink(elId, url) {
    if (!url) return;
    const el = document.getElementById(elId);
    if (!el) return;
    el.href = url;
    el.target = "_blank";
    el.rel = "noopener noreferrer";
    el.removeAttribute("data-select-interest");
    if (el.style.display === "none") el.style.display = "inline-flex";
  }
  bindExternalLink("heroIntroCta", SITE_CONFIG.bookingIntroUrl);
  bindExternalLink("btnBlogExternal", SITE_CONFIG.substackUrl);

  if (CAL_BOOKING_URL) {
    const calWrap = document.getElementById("calBookingWrap");
    const calLink = document.getElementById("calBookingLink");
    if (calWrap && calLink) {
      calLink.href = CAL_BOOKING_URL;
      calWrap.style.display = "block";
    }
  }

  // Newsletter signup handler (Substack / MailerLite / Formspree)
  const nlForm = document.getElementById("newsletterForm");
  if (nlForm) {
    nlForm.addEventListener("submit", async (e) => {
      e.preventDefault();
      const t = TRANSLATIONS[currentLang];
      const emailInput = document.getElementById("newsletterEmail");
      const email = (emailInput?.value || "").trim();
      const status = document.getElementById("newsletterStatus");
      const btn = document.getElementById("btnNewsletterSubmit");
      const botcheck = document.getElementById("newsletterBotcheck");

      status.className = "form-status";
      if (botcheck && botcheck.checked) {
        nlForm.reset();
        status.classList.add("success");
        status.textContent = t.nlSuccess;
        return;
      }
      if (!email || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
        status.classList.add("error");
        status.textContent = t.nlInvalid;
        return;
      }

      if (SITE_CONFIG.substackUrl && !SITE_CONFIG.newsletterActionUrl) {
        const subUrl = SITE_CONFIG.substackUrl.replace(/\/+$/, "") + "/subscribe?email=" + encodeURIComponent(email);
        window.open(subUrl, "_blank", "noopener,noreferrer");
        nlForm.reset();
        status.classList.add("success");
        status.textContent = t.nlSuccess;
        return;
      }

      btn.disabled = true;
      btn.textContent = t.nlSending;
      status.textContent = "";
      try {
        const endpoint = SITE_CONFIG.newsletterActionUrl || FORMSPREE_ENDPOINT;
        if (!endpoint) throw new Error("Newsletter endpoint not configured");
        const res = await fetch(endpoint, {
          method: "POST",
          headers: { "Content-Type": "application/json", "Accept": "application/json" },
          body: JSON.stringify({
            _subject: `"What Remains Sacred" — Newsletter signup (${currentLang.toUpperCase()})`,
            email,
            language: currentLang.toUpperCase(),
            source: "Newsletter box",
            page_url: location.href
          })
        });
        const data = await res.json().catch(() => ({}));
        if (!res.ok) throw new Error(data.error || "Newsletter signup failed");
        nlForm.reset();
        status.classList.add("success");
        status.textContent = t.nlSuccess;
      } catch (err) {
        console.error("[What Remains Sacred newsletter]", err);
        status.classList.add("error");
        status.textContent = t.nlError;
      } finally {
        btn.disabled = false;
        btn.textContent = TRANSLATIONS[currentLang].nlBtn;
      }
    });
  }

  loadSharedPostsFile();
  loadSiteTextOverrides();

  const form = document.getElementById("connectForm");
  if (form) form.addEventListener("submit", async (e) => {
    e.preventDefault();
    const $ = (id) => document.getElementById(id);
    const t = TRANSLATIONS[currentLang];
    const name = $("connectName").value.trim();
    const email = $("connectEmail").value.trim();
    const status = $("connectStatus");
    const btn = $("btnConnectSubmit");
    const botcheck = $("connectBotcheck");

    status.className = "form-status";

    if (botcheck && botcheck.checked) {
      form.reset();
      status.classList.add("success");
      status.textContent = t.formSuccess;
      return;
    }

    if (!name || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
      status.classList.add("error");
      status.textContent = t.formInvalid;
      return;
    }
    const consentBox = $("connectConsent");
    if (consentBox && !consentBox.checked) {
      status.classList.add("error");
      status.textContent = t.formConsentRequired;
      return;
    }
    btn.disabled = true;
    btn.textContent = t.btnSending;
    status.textContent = "";
    try {
      const interestKey = $("connectInterest").value;
      const interestLabel = TRANSLATIONS.en.interests[interestKey] || interestKey;
      const timezone = $("connectZone").value;
      const message = $("connectMessage").value.trim();
      const subject = `"What Remains Sacred" — New inquiry (${timezone} · ${currentLang.toUpperCase()})`;

      if (!FORMSPREE_ENDPOINT) throw new Error("Formspree endpoint not configured");
      const res = await fetch(FORMSPREE_ENDPOINT, {
        method: "POST",
        headers: { "Content-Type": "application/json", "Accept": "application/json" },
        body: JSON.stringify({
          _subject: subject,
          _replyto: email,
          name,
          email,
          language: currentLang.toUpperCase(),
          timezone,
          interest: interestLabel,
          message,
          gdpr_art9_consent: "explicit_yes",
          page_url: location.href
        })
      });
      const data = await res.json().catch(() => ({}));
      if (!res.ok) throw new Error(data.error || "Formspree request failed");

      form.reset();
      userPickedZone = false;
      $("connectZone").value = t.defaultZone;
      status.classList.add("success");
      status.textContent = t.formSuccess;
    } catch (err) {
      console.error("[What Remains Sacred contact form]", err);
      status.classList.add("error");
      status.textContent = t.formError;
    } finally {
      btn.disabled = false;
      btn.textContent = TRANSLATIONS[currentLang].btnSubmit;
    }
  });

  // Mobile navigation drawer (visual/UI interaction only)
  (() => {
    const toggle = document.getElementById("navToggle");
    const drawer = document.getElementById("mobileNavDrawer");
    const backdrop = document.getElementById("mobileNavBackdrop");
    const closeBtn = document.getElementById("mobileNavClose");
    if (!toggle || !drawer) return;

    const setOpen = (open) => {
      if (open) {
        drawer.hidden = false;
        if (backdrop) backdrop.hidden = false;
        void drawer.offsetWidth;
        drawer.classList.add("open");
        if (backdrop) backdrop.classList.add("open");
      } else {
        drawer.classList.remove("open");
        if (backdrop) backdrop.classList.remove("open");
      }
      toggle.setAttribute("aria-expanded", String(open));
      document.body.style.overflow = open ? "hidden" : "";
      if (open) {
        closeBtn?.focus();
      } else {
        setTimeout(() => {
          if (!drawer.classList.contains("open")) {
            drawer.hidden = true;
            if (backdrop) backdrop.hidden = true;
          }
        }, 240);
      }
    };

    toggle.addEventListener("click", () => {
      const isOpen = toggle.getAttribute("aria-expanded") === "true";
      setOpen(!isOpen);
    });
    closeBtn?.addEventListener("click", () => {
      setOpen(false);
      toggle.focus();
    });
    backdrop?.addEventListener("click", () => setOpen(false));
    drawer.querySelectorAll("a").forEach((a) => {
      a.addEventListener("click", () => setOpen(false));
    });
    document.addEventListener("keydown", (e) => {
      if (e.key === "Escape" && toggle.getAttribute("aria-expanded") === "true") {
        setOpen(false);
        toggle.focus();
      }
    });
  })();
