const ALLOWLIST = [
  'research/research-brief.md',
  'research/wiki/index.md',
  'research/wiki/log.md',
  'research/wiki/syntheses/q1-definitions-and-revenue.md',
  'research/wiki/syntheses/q2-reach-and-trust.md',
  'research/wiki/syntheses/q3-what-drives-popularity.md',
  'research/wiki/syntheses/q4-honest-practices.md',
  'research/wiki/syntheses/q5-documented-practices.md',
  'research/wiki/syntheses/q6-measured-effects.md',
  'research/wiki/syntheses/q7-ownership-and-coverage.md',
  'research/wiki/syntheses/q8-reader-rubric.md',
  'research/wiki/sources/aharoni-2026-news-definitions.md',
  'research/wiki/sources/bengani-2019-pink-slime.md',
  'research/wiki/sources/bengani-2021-metric-media.md',
  'research/wiki/sources/budget-1996-appendix-cpb.md',
  'research/wiki/sources/chopra-endorsement-guides-2020.md',
  'research/wiki/sources/clarke-v-united-states-1990.md',
  'research/wiki/sources/clinton-cpb-section-19-transmittal-1994.md',
  'research/wiki/sources/comscore-score-report-august-2026.md',
  'research/wiki/sources/cpb-annual-report-2001.md',
  'research/wiki/sources/cpb-annual-report-2002.md',
  'research/wiki/sources/cpb-authorization-hearing-1994.md',
  'research/wiki/sources/cpb-board-reference-book-2024.md',
  'research/wiki/sources/cpb-brand-guidelines-2023.md',
  'research/wiki/sources/cpb-dissolution-release-2026.md',
  'research/wiki/sources/cpb-fy2023-2025-budget-justification.md',
  'research/wiki/sources/cpb-fy2024-financial-statements.md',
  'research/wiki/sources/cpb-ottp-annual-report-2001.md',
  'research/wiki/sources/cpb-ottp-annual-report-2002.md',
  'research/wiki/sources/cpb-production-grant-terms-2002.md',
  'research/wiki/sources/cpb-production-grant-terms-2013.md',
  'research/wiki/sources/cpb-production-grant-terms-2015.md',
  'research/wiki/sources/cpb-production-grant-terms-2018.md',
  'research/wiki/sources/cpb-rescission-special-message-2025.md',
  'research/wiki/sources/cpb-revenue-report-2023.md',
  'research/wiki/sources/cpb-v-trump-dismissal-2026.md',
  'research/wiki/sources/cpb-v-trump-status-report-2026.md',
  'research/wiki/sources/cpb-wind-down-release-2025.md',
  'research/wiki/sources/cr-1992-06-02-amendment-1864.md',
  'research/wiki/sources/cr-1992-08-04-hr2977.md',
  'research/wiki/sources/crs-r48545-public-broadcasting.md',
  'research/wiki/sources/custom-communications-v-ftc-2025.md',
  'research/wiki/sources/dc-code-29-412-dissolution.md',
  'research/wiki/sources/dc-dnp-6-articles-of-dissolution.md',
  'research/wiki/sources/dlcp-corporate-registration-cpb.md',
  'research/wiki/sources/ecfr-16-cfr-part-425-2026.md',
  'research/wiki/sources/ecker-misleading-headlines.md',
  'research/wiki/sources/eo-14290-biased-media.md',
  'research/wiki/sources/facebook-closer-together-2018.md',
  'research/wiki/sources/frcp-rule-41.md',
  'research/wiki/sources/frcp-rule-54.md',
  'research/wiki/sources/ftc-age-of-learning-2020.md',
  'research/wiki/sources/ftc-consumer-reviews-rule-2024.md',
  'research/wiki/sources/ftc-dark-patterns-2022.md',
  'research/wiki/sources/ftc-deceptive-format-policy.md',
  'research/wiki/sources/ftc-devumi-complaint-2019.md',
  'research/wiki/sources/ftc-health-formulas-2014.md',
  'research/wiki/sources/ftc-lord-taylor-complaint.md',
  'research/wiki/sources/ftc-lord-taylor-order.md',
  'research/wiki/sources/ftc-native-advertising-guide.md',
  'research/wiki/sources/ftc-negative-option-deferral-release-2025.md',
  'research/wiki/sources/ftc-negative-option-deferral-statement-2025.md',
  'research/wiki/sources/ftc-negative-option-rule-2024.md',
  'research/wiki/sources/ftc-negative-option-rule-restoration-2026.md',
  'research/wiki/sources/ftc-sunday-riley-complaint.md',
  'research/wiki/sources/ftc-sunday-riley-order.md',
  'research/wiki/sources/gallup-media-trust-2026.md',
  'research/wiki/sources/guardian-readers-editor.md',
  'research/wiki/sources/house-roll-call-168-hr4.md',
  'research/wiki/sources/hres-590-hr4-concurrence.md',
  'research/wiki/sources/ifcn-code-of-principles.md',
  'research/wiki/sources/independence-and-integrity-1995.md',
  'research/wiki/sources/independence-and-integrity-ii.md',
  'research/wiki/sources/martin-mccrain-2019.md',
  'research/wiki/sources/nielsen-gauge-august-2026.md',
  'research/wiki/sources/npr-ethics-handbook-2012.md',
  'research/wiki/sources/npr-news-code-of-ethics-2004.md',
  'research/wiki/sources/npr-news-code-of-ethics-2009.md',
  'research/wiki/sources/npr-pi-sumf-57-2.md',
  'research/wiki/sources/npr-v-trump-counsel-withdrawal-2026.md',
  'research/wiki/sources/npr-v-trump-docket-orders-2025-2026.md',
  'research/wiki/sources/npr-v-trump-graham-declaration-2025.md',
  'research/wiki/sources/npr-v-trump-minute-orders-2025.md',
  'research/wiki/sources/npr-v-trump-opinion-2026.md',
  'research/wiki/sources/npr-v-trump-order-2026.md',
  'research/wiki/sources/npr-v-trump-partial-judgment-2026.md',
  'research/wiki/sources/npr-v-trump-proposed-judgment-2026.md',
  'research/wiki/sources/npr-v-trump-remaining-claims-2026.md',
  'research/wiki/sources/npr-v-trump-richardson-declaration-2025.md',
  'research/wiki/sources/npr-v-trump-slavitt-second-supplemental-2025.md',
  'research/wiki/sources/npr-v-trump-slavitt-supplemental-2025.md',
  'research/wiki/sources/npr-v-trump-stipulation-2025.md',
  'research/wiki/sources/npr-v-trump-supplemental-response-2025.md',
  'research/wiki/sources/npr-v-trump-vanderwilt-declaration-2025.md',
  'research/wiki/sources/ny-oag-clean-turf-2013.md',
  'research/wiki/sources/ny-oag-fake-comments.md',
  'research/wiki/sources/ny-oag-fluent-aod-2021.md',
  'research/wiki/sources/ny-oag-highline-mohrmann-2023.md',
  'research/wiki/sources/ny-oag-lifestyle-lift-2009.md',
  'research/wiki/sources/ny-oag-lifestyle-lift-aod-2009.md',
  'research/wiki/sources/ny-oag-opt-intelligence-aod-2021.md',
  'research/wiki/sources/ny-oag-react2media-aod-2021.md',
  'research/wiki/sources/pbs-funding-standards-2018.md',
  'research/wiki/sources/pbs-national-program-funding-standards.md',
  'research/wiki/sources/pbs-producers-handbook-2019.md',
  'research/wiki/sources/pbs-producers-handbook-2026.md',
  'research/wiki/sources/pbs-underwriting-revised-8-10.md',
  'research/wiki/sources/pew-audio-and-podcasting-fact-sheet-2023.md',
  'research/wiki/sources/pew-cable-news-fact-sheet-2023.md',
  'research/wiki/sources/pew-digital-news-fact-sheet-2023.md',
  'research/wiki/sources/pew-hispanic-and-black-news-media-fact-sheet-2023.md',
  'research/wiki/sources/pew-local-tv-news-fact-sheet-2023.md',
  'research/wiki/sources/pew-network-news-fact-sheet-2023.md',
  'research/wiki/sources/pew-news-platform-fact-sheet-2026.md',
  'research/wiki/sources/pew-newspapers-fact-sheet-2023.md',
  'research/wiki/sources/pew-public-broadcasting-fact-sheet-2023.md',
  'research/wiki/sources/pew-sotnm-methodology-2023.md',
  'research/wiki/sources/pew-trust-in-news-organizations-2026.md',
  'research/wiki/sources/pew-trust-specific-outlets-2025.md',
  'research/wiki/sources/pl-100-626-public-telecommunications-act.md',
  'research/wiki/sources/pl-102-356-public-telecommunications-act.md',
  'research/wiki/sources/pl-102-394-labor-hhs-appropriations.md',
  'research/wiki/sources/pl-103-112-labor-hhs-appropriations.md',
  'research/wiki/sources/pl-103-333-labor-hhs-appropriations.md',
  'research/wiki/sources/pl-104-134-omnibus-appropriations.md',
  'research/wiki/sources/pl-104-19-rescissions-act.md',
  'research/wiki/sources/pl-104-208-omnibus-appropriations.md',
  'research/wiki/sources/pl-107-20-supplemental-appropriations.md',
  'research/wiki/sources/pl-118-47-cpb-appropriation.md',
  'research/wiki/sources/pl-119-28-rescissions-act.md',
  'research/wiki/sources/pl-119-4-continuing-appropriations.md',
  'research/wiki/sources/pl-90-129-public-broadcasting-act.md',
  'research/wiki/sources/pl-97-35-section-399.md',
  'research/wiki/sources/propublica-code-of-ethics.md',
  'research/wiki/sources/rathje-2021-outgroup-animosity.md',
  'research/wiki/sources/reuters-dnr-2026-methodology.md',
  'research/wiki/sources/reuters-dnr-2026-questionnaire.md',
  'research/wiki/sources/reuters-institute-digital-news-report-2026.md',
  'research/wiki/sources/robertson-2023-negativity.md',
  'research/wiki/sources/rosca-public-law-111-345.md',
  'research/wiki/sources/senate-roll-call-411-hr4.md',
  'research/wiki/sources/spj-code-of-ethics-2014.md',
  'research/wiki/sources/us-v-ross-dismissal-2026.md',
  'research/wiki/sources/usc-47-396-corporation-for-public-broadcasting.md',
  'research/wiki/sources/usc-47-399-political-candidates.md',
  'research/wiki/sources/vosoughi-2018-true-and-false-news.md',
  'research/wiki/sources/ymtc-v-micron-2026.md',
  'research/wiki/sources/ymtc-v-micron-order-2026.md',
  'research/wiki/entities/age-of-learning.md',
  'research/wiki/entities/aspen-public-radio.md',
  'research/wiki/entities/audacy.md',
  'research/wiki/entities/colorado-public-radio.md',
  'research/wiki/entities/comscore.md',
  'research/wiki/entities/corporation-for-public-broadcasting.md',
  'research/wiki/entities/custom-communications.md',
  'research/wiki/entities/dci-group.md',
  'research/wiki/entities/federal-trade-commission.md',
  'research/wiki/entities/gallup.md',
  'research/wiki/entities/guardian-news-and-media.md',
  'research/wiki/entities/health-formulas.md',
  'research/wiki/entities/highline-orthopaedics.md',
  'research/wiki/entities/ksut-public-radio.md',
  'research/wiki/entities/lifestyle-lift.md',
  'research/wiki/entities/metric-media.md',
  'research/wiki/entities/michigan-press-association.md',
  'research/wiki/entities/micron-technology.md',
  'research/wiki/entities/national-public-radio.md',
  'research/wiki/entities/nielsen.md',
  'research/wiki/entities/pew-research-center.md',
  'research/wiki/entities/propublica.md',
  'research/wiki/entities/public-broadcasting-service.md',
  'research/wiki/entities/public-media-infrastructure.md',
  'research/wiki/entities/reuters-institute.md',
  'research/wiki/entities/sinclair-broadcast-group.md',
  'research/wiki/entities/society-of-professional-journalists.md',
  'research/wiki/entities/telemundo.md',
  'research/wiki/entities/televisaunivision.md',
  'research/wiki/entities/yangtze-memory-technologies.md',
  'research/wiki/concepts/audience-definitions-of-news.md',
  'research/wiki/concepts/negativity-and-sharing.md',
  'research/wiki/concepts/news-reach-and-trust.md',
  'research/wiki/concepts/news-revenue-models.md',
  'research/wiki/concepts/ownership-and-coverage.md',
  'research/wiki/concepts/pink-slime-sites.md'
];
"use strict";

const fs = require("fs");
const path = require("path");

const ROOT = path.resolve(__dirname, "..");
const OUT = path.join(ROOT, "_site");
const EXPECTED = {
  syntheses: 8,
  sources: 137,
  entities: 30,
  concepts: 6,
  total: 184
};

function fail(message) {
  console.error("build failed: " + message);
  process.exit(1);
}

function typeFor(rel) {
  if (rel === "research/research-brief.md") return "brief";
  if (rel === "research/wiki/index.md") return "index";
  if (rel === "research/wiki/log.md") return "log";
  if (rel.startsWith("research/wiki/syntheses/")) return "synthesis";
  if (rel.startsWith("research/wiki/sources/")) return "source";
  if (rel.startsWith("research/wiki/entities/")) return "entity";
  if (rel.startsWith("research/wiki/concepts/")) return "concept";
  fail("allowlist path has no type: " + rel);
}

function slugFor(rel, type) {
  if (type === "brief") return "research-brief";
  return path.basename(rel, ".md");
}

function escapeHtml(s) {
  return String(s)
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;");
}

function headingId(text) {
  return (
    "h-" +
    text
      .toLowerCase()
      .replace(/<[^>]+>/g, "")
      .replace(/[^a-z0-9]+/g, "-")
      .replace(/^-|-$/g, "")
  );
}

function renderInline(text, ctx) {
  const slots = [];
  function stash(html) {
    const key = "\u0000" + slots.length + "\u0000";
    slots.push(html);
    return key;
  }

  let s = escapeHtml(text);

  s = s.replace(/`([^`]+)`/g, function (_, code) {
    return stash("<code>" + code + "</code>");
  });

  s = s.replace(/\[\[([^\]]+)\]\]/g, function (_, slug) {
    const page = ctx.bySlug[slug];
    if (!page) {
      ctx.unresolved.push(slug);
      return stash('<span class="missing-link">[[' + escapeHtml(slug) + "]]</span>");
    }
    return stash(
      '<a class="wiki-link" href="#/page/' +
        encodeURIComponent(slug) +
        '" title="' +
        escapeHtml(slug) +
        '">' +
        escapeHtml(page.title) +
        "</a>"
    );
  });

  s = s.replace(/\[([^\]]+)\]\(([^)\s]+)\)/g, function (_, label, href) {
    const safe = href.replace(/&amp;/g, "&");
    if (!/^https?:\/\//i.test(safe) && !/^mailto:/i.test(safe)) {
      return stash(label);
    }
    return stash(
      '<a href="' +
        escapeHtml(safe) +
        '" rel="noopener noreferrer" target="_blank">' +
        label +
        "</a>"
    );
  });

  s = s.replace(/\*\*([^*]+)\*\*/g, "<strong>$1</strong>");
  s = s.replace(/(^|[^\*])\*([^*\n]+)\*(?!\*)/g, "$1<em>$2</em>");

  s = s.replace(/\b(KEEP|CONTESTED|DROP|SUPERSEDED)\b/g, function (token) {
    return '<span class="status-token status-' + token.toLowerCase() + '">' + token + "</span>";
  });

  s = s.replace(/\u0000(\d+)\u0000/g, function (_, i) {
    return slots[Number(i)];
  });
  return s;
}

function isTableSep(line) {
  return /^\s*\|?[\s:|-]+\|[\s:|-]*\|?\s*$/.test(line) && /---/.test(line);
}

function splitRow(line) {
  let s = line.trim();
  if (s.startsWith("|")) s = s.slice(1);
  if (s.endsWith("|")) s = s.slice(0, -1);
  return s.split("|").map(function (c) {
    return c.trim();
  });
}

function renderMarkdown(md, ctx) {
  const lines = md.replace(/\r\n/g, "\n").split("\n");
  const out = [];
  let i = 0;
  let para = [];

  function flushPara() {
    if (!para.length) return;
    out.push("<p>" + renderInline(para.join(" "), ctx) + "</p>");
    para = [];
  }

  while (i < lines.length) {
    const line = lines[i];

    if (/^```/.test(line)) {
      flushPara();
      const fence = [];
      i++;
      while (i < lines.length && !/^```/.test(lines[i])) {
        fence.push(lines[i]);
        i++;
      }
      out.push("<pre><code>" + escapeHtml(fence.join("\n")) + "</code></pre>");
      i++;
      continue;
    }

    if (/^\s*$/.test(line)) {
      flushPara();
      i++;
      continue;
    }

    const heading = /^(#{1,6})\s+(.+)$/.exec(line);
    if (heading) {
      flushPara();
      const level = heading[1].length;
      const inner = renderInline(heading[2].trim(), ctx);
      const id = headingId(heading[2].trim());
      out.push("<h" + level + ' id="' + id + '">' + inner + "</h" + level + ">");
      i++;
      continue;
    }

    if (/^---+$/.test(line.trim()) || /^\*\*\*+$/.test(line.trim())) {
      flushPara();
      out.push("<hr>");
      i++;
      continue;
    }

    if (/^>\s?/.test(line)) {
      flushPara();
      const quote = [];
      while (i < lines.length && /^>\s?/.test(lines[i])) {
        quote.push(lines[i].replace(/^>\s?/, ""));
        i++;
      }
      out.push("<blockquote>" + renderMarkdown(quote.join("\n"), ctx) + "</blockquote>");
      continue;
    }

    if (line.indexOf("|") !== -1 && i + 1 < lines.length && isTableSep(lines[i + 1])) {
      flushPara();
      const header = splitRow(line);
      i += 2;
      const rows = [];
      while (i < lines.length && lines[i].indexOf("|") !== -1 && !/^\s*$/.test(lines[i])) {
        rows.push(splitRow(lines[i]));
        i++;
      }
      let table = "<table><thead><tr>";
      header.forEach(function (cell) {
        table += "<th>" + renderInline(cell, ctx) + "</th>";
      });
      table += "</tr></thead><tbody>";
      rows.forEach(function (row) {
        table += "<tr>";
        header.forEach(function (_, idx) {
          table += "<td>" + renderInline(row[idx] || "", ctx) + "</td>";
        });
        table += "</tr>";
      });
      table += "</tbody></table>";
      out.push(table);
      continue;
    }

    const ul = /^\s*[-*]\s+(.+)$/.exec(line);
    const ol = /^\s*\d+\.\s+(.+)$/.exec(line);
    if (ul || ol) {
      flushPara();
      const ordered = Boolean(ol);
      const tag = ordered ? "ol" : "ul";
      const items = [];
      while (i < lines.length) {
        const m = ordered ? /^\s*\d+\.\s+(.+)$/.exec(lines[i]) : /^\s*[-*]\s+(.+)$/.exec(lines[i]);
        if (!m) break;
        items.push("<li>" + renderInline(m[1], ctx) + "</li>");
        i++;
      }
      out.push("<" + tag + ">" + items.join("") + "</" + tag + ">");
      continue;
    }

    para.push(line.trim());
    i++;
  }
  flushPara();
  return out.join("\n");
}

function plainText(md) {
  return md
    .replace(/\[\[([^\]]+)\]\]/g, "$1")
    .replace(/\[([^\]]+)\]\([^)]+\)/g, "$1")
    .replace(/[`*_#>-]/g, " ")
    .replace(/\s+/g, " ")
    .trim();
}

function firstTitle(md, fallback) {
  const m = /^#\s+(.+)$/m.exec(md);
  return m ? m[1].trim() : fallback;
}

function wikiStatus(md) {
  const m = /^Wiki status:\s*(.+)$/m.exec(md);
  return m ? m[1].trim() : "";
}

function parseIndexSummaries(md) {
  const map = {};
  const re = /^- \[\[([^\]]+)\]\] — (.+)$/gm;
  let m;
  while ((m = re.exec(md))) {
    map[m[1]] = m[2].trim();
  }
  return map;
}

function parseQuestions(briefMd, syntheses) {
  const questions = [];
  const re = /^(\d+)\.\s+(.+)$/gm;
  let m;
  while ((m = re.exec(briefMd))) {
    questions.push({ n: Number(m[1]), question: m[2].trim() });
  }
  if (questions.length !== 8) fail("research brief does not list 8 questions");
  const byN = {};
  syntheses.forEach(function (p) {
    const n = /^q(\d+)-/.exec(p.slug);
    if (n) byN[Number(n[1])] = p;
  });
  return questions.map(function (q) {
    const page = byN[q.n];
    if (!page) fail("missing synthesis for question " + q.n);
    return {
      n: q.n,
      slug: page.slug,
      title: page.title,
      question: q.question
    };
  });
}

function briefNotesHtml(briefMd, ctx) {
  const lines = briefMd.replace(/\r\n/g, "\n").split("\n");
  const notes = [];
  for (let i = 0; i < lines.length; i++) {
    const line = lines[i].trim();
    if (!line || line.startsWith("#") || line.startsWith("Topic:")) continue;
    if (/^\d+\.\s+/.test(line)) break;
    notes.push(renderInline(line, ctx));
  }
  return notes;
}

function rmrf(dir) {
  fs.rmSync(dir, { recursive: true, force: true });
}

function writeFile(file, contents) {
  fs.mkdirSync(path.dirname(file), { recursive: true });
  fs.writeFileSync(file, contents);
}

function assertAllowlist() {
  if (ALLOWLIST.length !== EXPECTED.total) {
    fail("allowlist length " + ALLOWLIST.length + " != " + EXPECTED.total);
  }
  const seen = new Set();
  ALLOWLIST.forEach(function (rel) {
    if (seen.has(rel)) fail("duplicate allowlist path " + rel);
    seen.add(rel);
    if (rel.indexOf("..") !== -1 || path.isAbsolute(rel)) fail("unsafe allowlist path " + rel);
    const abs = path.join(ROOT, rel);
    if (!abs.startsWith(ROOT + path.sep)) fail("allowlist escaped repo: " + rel);
    if (!fs.existsSync(abs)) fail("missing allowlisted file " + rel);
    if (!rel.endsWith(".md")) fail("allowlist entry is not markdown: " + rel);
  });

  const counts = { syntheses: 0, sources: 0, entities: 0, concepts: 0 };
  ALLOWLIST.forEach(function (rel) {
    const t = typeFor(rel);
    if (t === "synthesis") counts.syntheses++;
    if (t === "source") counts.sources++;
    if (t === "entity") counts.entities++;
    if (t === "concept") counts.concepts++;
  });
  Object.keys(counts).forEach(function (k) {
    if (counts[k] !== EXPECTED[k]) fail(k + " count " + counts[k] + " != " + EXPECTED[k]);
  });
}

function buildIndexHtml() {
  return `<!DOCTYPE html>
<html lang="en">
<head>
  <meta charset="utf-8">
  <meta name="viewport" content="width=device-width, initial-scale=1">
  <title>What Media Is and What Makes News Popular</title>
  <meta name="description" content="Compiled wiki for the research brief: What Media Is and What Makes News Popular.">
  <link rel="icon" href="data:image/svg+xml,<svg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 32 32'><rect width='32' height='32' fill='%231a1714'/><text x='16' y='22' text-anchor='middle' font-size='16' fill='%23f3efe4' font-family='Georgia,serif'>N</text></svg>">
  <link rel="stylesheet" href="./assets/site.css">
</head>
<body>
  <a class="skip" href="#/" id="skip-link">Skip to content</a>
  <header class="masthead">
    <div class="masthead-inner">
      <div class="kicker-row">
        <span>Research wiki</span>
        <span>Compiled from opened documents</span>
      </div>
      <a class="brand" href="#/">
        <p class="brand-title">What Media Is and What Makes News Popular</p>
        <span class="deck">Research brief and compiled wiki</span>
      </a>
      <div class="toolbar">
        <button class="nav-toggle" id="nav-toggle" type="button" aria-expanded="false" aria-controls="site-nav">Menu</button>
        <nav class="site-nav" id="site-nav" aria-label="Primary">
          <a data-nav="home" href="#/">Home</a>
          <a data-nav="browse" href="#/browse">Catalog</a>
          <a data-nav="brief" href="#/brief">Brief</a>
          <a data-nav="index" href="#/index">Index</a>
          <a data-nav="search" href="#/search">Search</a>
        </nav>
        <form class="search-form" id="search-form" role="search">
          <input id="search-input" type="search" name="q" placeholder="Search the wiki" aria-label="Search the wiki">
          <button class="search-go" type="submit">Search</button>
        </form>
        <button class="theme-toggle" id="theme-toggle" type="button" aria-pressed="false">Dark mode</button>
      </div>
    </div>
  </header>
  <main class="shell" id="app" tabindex="-1"></main>
  <footer class="footer">
    Pages are compiled from <code>research/</code>. Hash routes keep this site working under a project path.
  </footer>
  <script src="./assets/corpus.js"></script>
  <script src="./assets/app.js"></script>
</body>
</html>
`;
}

function main() {
  assertAllowlist();

  const rawPages = ALLOWLIST.map(function (rel) {
    const type = typeFor(rel);
    const md = fs.readFileSync(path.join(ROOT, rel), "utf8");
    const slug = slugFor(rel, type);
    return {
      rel: rel,
      type: type,
      slug: slug,
      md: md,
      title: firstTitle(md, slug),
      status: wikiStatus(md)
    };
  });

  const slugs = new Set();
  rawPages.forEach(function (p) {
    if (slugs.has(p.slug)) fail("duplicate slug " + p.slug);
    slugs.add(p.slug);
  });

  const bySlugMeta = {};
  rawPages.forEach(function (p) {
    bySlugMeta[p.slug] = { title: p.title, slug: p.slug };
  });

  const indexMd = rawPages.find(function (p) {
    return p.slug === "index";
  }).md;
  const summaries = parseIndexSummaries(indexMd);

  const ctx = { bySlug: bySlugMeta, unresolved: [] };
  const pages = rawPages.map(function (p) {
    const bodyMd = p.md.replace(/^#\s+.+\n/, "");
    const html = renderMarkdown(bodyMd, ctx);
    const summary =
      summaries[p.slug] ||
      plainText(bodyMd)
        .split(/(?<=\.)\s/)[0]
        .slice(0, 280);
    return {
      slug: p.slug,
      type: p.type,
      title: p.title,
      status: p.status,
      summary: summary,
      html: html,
      text: plainText(p.md),
      source: p.rel
    };
  });

  if (ctx.unresolved.length) {
    fail("unresolved wiki links: " + Array.from(new Set(ctx.unresolved)).join(", "));
  }

  const syntheses = pages.filter(function (p) {
    return p.type === "synthesis";
  });
  const brief = pages.find(function (p) {
    return p.slug === "research-brief";
  });
  const briefMd = rawPages.find(function (p) {
    return p.slug === "research-brief";
  }).md;
  const topicMatch = /^Topic:\s*(.+)$/m.exec(briefMd);
  if (!topicMatch) fail("research brief has no Topic line");

  const corpus = {
    title: "What Media Is and What Makes News Popular",
    topic: topicMatch[1].trim(),
    briefNotes: briefNotesHtml(briefMd, ctx),
    counts: {
      syntheses: EXPECTED.syntheses,
      sources: EXPECTED.sources,
      entities: EXPECTED.entities,
      concepts: EXPECTED.concepts
    },
    questions: parseQuestions(briefMd, syntheses),
    pages: pages,
    bySlug: {}
  };
  pages.forEach(function (p) {
    corpus.bySlug[p.slug] = p;
  });

  rmrf(OUT);
  fs.mkdirSync(OUT, { recursive: true });
  writeFile(path.join(OUT, ".nojekyll"), "");
  writeFile(path.join(OUT, "index.html"), buildIndexHtml());
  writeFile(path.join(OUT, "assets", "site.css"), fs.readFileSync(path.join(__dirname, "site.css"), "utf8"));
  writeFile(path.join(OUT, "assets", "app.js"), fs.readFileSync(path.join(__dirname, "app.js"), "utf8"));
  writeFile(path.join(OUT, "assets", "corpus.js"), "window.CORPUS = " + JSON.stringify(corpus) + ";\n");

  const indexHtml = fs.readFileSync(path.join(OUT, "index.html"), "utf8");
  if (!fs.existsSync(path.join(OUT, ".nojekyll"))) fail(".nojekyll missing");
  if (indexHtml.indexOf('href="./assets/site.css"') === -1) fail("stylesheet path is not relative");
  if (indexHtml.indexOf('src="./assets/app.js"') === -1) fail("script path is not relative");
  if (/href="\/(?!\/)/.test(indexHtml) || /src="\/(?!\/)/.test(indexHtml)) fail("absolute asset path in index.html");
  if (pages.length !== EXPECTED.total) fail("compiled page count mismatch");
  if (!brief) fail("brief missing from corpus");

  console.log(
    "built _site with " +
      pages.length +
      " pages (" +
      EXPECTED.syntheses +
      " syntheses, " +
      EXPECTED.sources +
      " sources, " +
      EXPECTED.entities +
      " entities, " +
      EXPECTED.concepts +
      " concepts)"
  );
}

main();
