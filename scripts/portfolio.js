(function () {
  'use strict';

  var prefersReducedMotion =
    window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  var hasFinePointer =
    window.matchMedia && window.matchMedia('(hover: hover) and (pointer: fine)').matches;

  function escapeHtml(str) {
    return String(str)
      .replace(/&/g, '&amp;')
      .replace(/</g, '&lt;')
      .replace(/>/g, '&gt;')
      .replace(/"/g, '&quot;');
  }

  /* -------------------------------------------------------------------------
     1. DATA MODELS: ARCHITECTURE LAB SYSTEMS, CASES, RESUME TRACKS
     ------------------------------------------------------------------------- */

  function buildEdge(from, to, d) {
    return (
      '<g class="arch-edge" data-from="' +
      from +
      '" data-to="' +
      to +
      '">' +
      '<path class="arch-edge__base" d="' +
      d +
      '"/>' +
      '<path class="arch-edge__pulse" d="' +
      d +
      '"/>' +
      '</g>'
    );
  }

  function buildStandardNode(id, x, y, w, h, idx, title, sub1, sub2) {
    return (
      '<g class="arch-node" data-node-id="' +
      id +
      '" tabindex="0" role="button" aria-pressed="false" aria-label="' +
      escapeHtml(idx + ' ' + title + ': ' + sub1) +
      '">' +
      '<rect class="arch-node__box" x="' +
      x +
      '" y="' +
      y +
      '" width="' +
      w +
      '" height="' +
      h +
      '" rx="10"/>' +
      '<text class="arch-node__index" x="' +
      (x + 12) +
      '" y="' +
      (y + 24) +
      '">' +
      escapeHtml(idx) +
      '</text>' +
      '<text class="arch-node__title" x="' +
      (x + 12) +
      '" y="' +
      (y + 52) +
      '">' +
      escapeHtml(title) +
      '</text>' +
      '<text class="arch-node__sub" x="' +
      (x + 12) +
      '" y="' +
      (y + 82) +
      '">' +
      escapeHtml(sub1) +
      '</text>' +
      (sub2
        ? '<text class="arch-node__sub" x="' +
          (x + 12) +
          '" y="' +
          (y + 102) +
          '">' +
          escapeHtml(sub2) +
          '</text>'
        : '') +
      '</g>'
    );
  }

  var SYSTEMS = {
    'sys-multi-agent': {
      org: 'Fatjo Ventures · Independent AI Build · 2025–Present',
      title: 'Custom Multi-Agent Orchestration & Eval Harness',
      summary:
        'I designed and built a custom multi-agent AI harness from scratch, encoding domain-expert judgment into a staged, file-backed blackboard architecture that preserves context cohesion across long runs, enforces automated quality and citation gates, recovers cleanly from contradictions or drift, and lets non-technical operators steer deep workflows in plain English.',
      caseId: 'case-multi-agent',
      kpis: [
        { val: '60h → 10h', label: 'SME task cycle' },
        { val: 'V1 → V4', label: 'Custom harness build' },
        { val: '150 lbs/$1', label: 'Food rescued · 2-person' }
      ],
      nodes: [
        {
          id: 'n1',
          chip: '01 · Intent & Spec',
          pill: '01 Intent',
          text: 'Encodes domain-expert tacit judgment in YAML/Markdown specs and collects scope, depth, and source rules in plain English with a spartan confirmation gate, built so non-technical operators control the what and why while the orchestrator runs execution.',
          metric: 'Plain-English control'
        },
        {
          id: 'n2',
          chip: '02 · Parallel Batches',
          pill: '02 Batches',
          text: 'Decomposes complex questions into simultaneous specialist subagent batches (Exploration, gap-directed Deep Dive, and Validation), dynamically spawning task-fit agents and matching simpler subtasks to lighter models while reusing unchanged context.',
          metric: '3-batch parallel'
        },
        {
          id: 'n3',
          chip: '03 · Shared Blackboard',
          pill: '03 Blackboard',
          text: 'Preserves system cohesion across extended thinking runs via a file-backed blackboard (research_context, priority_queue, validation_queue) with atomic writes and hierarchical context layers so subagents can reason deeply without losing global alignment.',
          metric: 'Long-run cohesion'
        },
        {
          id: 'n4',
          chip: '04 · Eval & Recovery',
          pill: '04 Eval Gate',
          text: 'Enforces automated quality rubrics (source diversity, confidence calibration, contradiction risk), independent validation and mandatory citation subagents, and a circuit-breaker recovery decision tree routing contradictions, gaps, or timeouts to targeted specialist fixes.',
          metric: 'Citation & drift gated'
        },
        {
          id: 'n5',
          chip: '05 · Live Deployments',
          pill: '05 Deployed',
          text: 'Custom-implemented across commercial market intelligence (compressing ~60-hour SME analyses to ~10 hours and helping an events client grow sales 5× in six months), a daily-use Gemini Live API technical mentor, and Second Chance Harvest nonprofit logistics.',
          metric: '60h → 10h · 150 lbs/$1'
        }
      ],
      renderSvg: function () {
        return (
          '<svg class="arch-svg" viewBox="0 0 880 280" role="img" aria-label="Interactive custom multi-agent orchestration and evaluation harness topology with file-backed blackboard and failure recovery loop">' +
          '<line x1="92" y1="24" x2="614" y2="24" stroke="var(--border-hairline-strong)" stroke-dasharray="3 5"/>' +
          '<rect x="170" y="13" width="470" height="20" rx="5" fill="var(--surface-code)" stroke="var(--border-hairline)"/>' +
          '<text x="405" y="26" text-anchor="middle" font-family="var(--font-mono)" font-size="8.5" letter-spacing="0.08em" fill="var(--text-muted)">FILE-BACKED BLACKBOARD · CONTEXT · PRIORITY QUEUE · VALIDATION QUEUE</text>' +
          buildEdge('n1', 'n2', 'M168 114 H190') +
          buildEdge('n2', 'n3', 'M342 114 H364') +
          buildEdge('n3', 'n4', 'M516 114 H538') +
          buildEdge('n4', 'n5', 'M690 114 H712') +
          buildEdge('n4', 'n1', 'M614 182 V238 H92 V182') +
          '<rect x="165" y="227" width="380" height="22" rx="6" fill="var(--surface-code)" stroke="var(--border-active)"/>' +
          '<text x="355" y="241" text-anchor="middle" font-family="var(--font-mono)" font-size="8.5" letter-spacing="0.08em" fill="var(--c-teal-light)">FAILURE RECOVERY TREE · CONTRADICTION &amp; DRIFT RETRY</text>' +
          buildStandardNode('n1', 16, 46, 152, 136, '01 · INTENT', 'NL Intake', 'Plain-English spec', 'Tacit rules · Confirm') +
          buildStandardNode('n2', 190, 46, 152, 136, '02 · ORCHESTRATE', 'Parallel Batches', 'Explore → Deep dive', 'Dynamic subagents') +
          buildStandardNode('n3', 364, 46, 152, 136, '03 · BLACKBOARD', 'Shared Context', 'Hierarchical state', 'Atomic · Priority Q') +
          buildStandardNode('n4', 538, 46, 152, 136, '04 · EVAL & GATE', 'Quality & Recovery', 'Rubric · Citation', 'Failure-type tree') +
          buildStandardNode('n5', 712, 46, 152, 136, '05 · DEPLOYED', 'Live Workflows', '60h → 10h SME', 'Commercial & SCH') +
          '</svg>'
        );
      }
    },

    'sys-doc-ai': {
      org: 'Amazon Web Services · Federal Financial & Fannie Mae · 2022–24',
      title: 'Fannie Mae AI Document Automation & Amazon Textract',
      summary:
        'I turned the Fannie Mae loan-packaging pilot into a federal Intelligent Document Processing product line ($1B TAM), lifted competitive bake-off accuracy from below 85% to >85%, scaled to ~250K loan packages per day, and upstreamed native support into Amazon Textract.',
      caseId: 'case-doc-ai',
      kpis: [
        { val: '>85% bar', label: 'Bake-off cleared' },
        { val: '~250K/day', label: 'Loan packages' },
        { val: '$1B TAM', label: 'DWA · Native Textract' }
      ],
      nodes: [
        {
          id: 'n1',
          chip: '01 · Pilot & Reg Need',
          pill: '01 Pilot & Need',
          text: 'Started with the Fannie Mae single-family loan-packaging pilot to build reusable document automation for federal financial regulators and housing finance across 300 to 400 heterogeneous docs per package.',
          metric: '300–400 docs/pkg'
        },
        {
          id: 'n2',
          chip: '02 · Mission Solution',
          pill: '02 Mission Solution',
          text: 'Productized the pilot into the Document Workflow Automation Mission Solution ($1B TAM, $15M ARR lighthouse) using Step Functions, Lambda, selective packet splitting, Textract, and Comprehend annotation pipelines.',
          metric: '$1B TAM · $15M ARR'
        },
        {
          id: 'n3',
          chip: '03 · >85% Bake-Off',
          pill: '03 >85% Bake-Off',
          text: 'Entered a competitive cloud IDP bake-off requiring an 85% accuracy bar; both AWS and the competing solution began below 85%, and iterative OCR, NLP, confidence thresholds, and HITL feedback pushed accuracy past 85%.',
          metric: '<85% → >85% bar'
        },
        {
          id: 'n4',
          chip: '04 · Fannie Mae Scale',
          pill: '04 Fannie Mae Scale',
          text: 'Expanded from pilot and bake-off into cross-enterprise production at Fannie Mae, processing ~250K loan packages per day on AWS (AIM103).',
          metric: '~250K pkgs/day'
        },
        {
          id: 'n5',
          chip: '05 · Native Textract',
          pill: '05 Native Textract',
          text: 'Partnered with the Amazon Textract service team to upstream native mortgage and loan-document support into Amazon Textract (AIM202), evolving into Enhanced Document Understanding (EDU) and AWS IDP guidance.',
          metric: 'Native Textract feature'
        }
      ],
      renderSvg: function () {
        return (
          '<svg class="arch-svg" viewBox="0 0 880 280" role="img" aria-label="Interactive Fannie Mae Document Workflow Automation progression from pilot and Mission Solution through the 85 percent bake-off to production and native Textract">' +
          '<line x1="92" y1="24" x2="788" y2="24" stroke="var(--border-hairline-strong)" stroke-dasharray="3 5"/>' +
          '<rect x="175" y="13" width="530" height="20" rx="5" fill="var(--surface-code)" stroke="var(--border-hairline)"/>' +
          '<text x="440" y="26" text-anchor="middle" font-family="var(--font-mono)" font-size="8.5" letter-spacing="0.08em" fill="var(--text-muted)">DWA PROGRESSION · PILOT → MISSION SOLUTION → &gt;85% BAKE-OFF → PROD → NATIVE TEXTRACT</text>' +
          buildEdge('n1', 'n2', 'M168 114 H190') +
          buildEdge('n2', 'n3', 'M342 114 H364') +
          buildEdge('n3', 'n4', 'M516 114 H538') +
          buildEdge('n4', 'n5', 'M690 114 H712') +
          buildEdge('n3', 'n2', 'M440 182 V238 H266 V182') +
          '<rect x="260" y="227" width="360" height="22" rx="6" fill="var(--surface-code)" stroke="var(--border-active)"/>' +
          '<text x="440" y="241" text-anchor="middle" font-family="var(--font-mono)" font-size="8.5" letter-spacing="0.08em" fill="var(--c-teal-light)">SELECTIVE SPLIT · COMPREHEND · CONFIDENCE GATE · HITL</text>' +
          buildStandardNode('n1', 16, 46, 152, 136, '01 · PILOT', 'Pilot & Reg Need', 'Fannie Mae pilot', 'Federal financial') +
          buildStandardNode('n2', 190, 46, 152, 136, '02 · SOLUTION', 'Mission Solution', 'IDP · DWA', '$1B TAM · $15M ARR') +
          buildStandardNode('n3', 364, 46, 152, 136, '03 · BAKE-OFF', '>85% Bake-Off', 'Both started <85%', 'Lifted to >85%') +
          buildStandardNode('n4', 538, 46, 152, 136, '04 · PROD', 'Fannie Mae Scale', 'Cross-enterprise', '~250K pkgs/day') +
          buildStandardNode('n5', 712, 46, 152, 136, '05 · UPSTREAM', 'Native Textract', 'Loan doc feature', 'EDU & IDP lineage') +
          '</svg>'
        );
      }
    },

    'sys-mission-solutions': {
      org: 'Amazon Web Services · 2022–24',
      title: 'AWS Mission Solutions ($132.98M Y1 ARR)',
      summary:
        'I originated AWS Mission Solutions around repeatable, composable AI and cloud products, scaled a permanent 59-role Senior and Principal program to $132.98M in Year-1 ARR, and launched scarce-label financial ML.',
      caseId: 'case-mission-solutions',
      kpis: [
        { val: '$132.98M', label: 'Y1 ARR · 137%' },
        { val: '59 roles', label: 'Senior & Principal' },
        { val: '7 / 8', label: 'Hit target · $3B+ TAM' }
      ],
      nodes: [
        {
          id: 'n1',
          chip: '01 · Product Wedge',
          pill: '01 Product Wedge',
          text: 'After interviewing ten public-sector CTOs, I rejected bespoke consulting tails, prototyped the first two modular solutions hands-on, and closed a $15M ARR lighthouse deal announced at re:Invent.',
          metric: '$15M ARR lighthouse'
        },
        {
          id: 'n2',
          chip: '02 · Surveillance ML',
          pill: '02 Surveillance ML',
          text: 'For SEC, FINRA, and CFTC financial regulation, I designed unsupervised, supervised, and graph-based anomaly detection handling scarce labeled misconduct with good-vs-bad example labeling, human-in-the-loop investigator corrections, and SageMaker Clarify SHAP.',
          metric: 'SEC · FINRA · CFTC'
        },
        {
          id: 'n3',
          chip: '03 · Payments Integrity',
          pill: '03 Payments ML',
          text: 'I defined and launched modular fraud and anomaly detection using SageMaker and Amazon Neptune GNN with investigator review loops, later adopted by CMS.',
          metric: 'CMS adopted'
        },
        {
          id: 'n4',
          chip: '04 · 59-Role Program',
          pill: '04 59-Role Program',
          text: 'I authored the CEO-approved six-pager securing 59 of 60 requested Senior and Principal roles, scaling to $132.98M in Year-1 ARR across a $3.4B vertical and $1B+ SCA portfolio.',
          metric: '$132.98M (137%)'
        },
        {
          id: 'n5',
          chip: '05 · Edge & IPv6',
          pill: '05 Edge & IPv6',
          text: 'I led a five-partner Zero Trust at the Edge launch at AWS DC Summit and authored an OMB M-21-07 IPv6 escalation adopted as two Amazon S-team Kingpin goals.',
          metric: '2 S-team Kingpins'
        }
      ],
      renderSvg: function () {
        return (
          '<svg class="arch-svg" viewBox="0 0 880 280" role="img" aria-label="Interactive AWS Mission Solutions modular outcome chain across five selectable nodes">' +
          buildEdge('n1', 'n2', 'M168 118 H190') +
          buildEdge('n2', 'n3', 'M342 118 H364') +
          buildEdge('n3', 'n4', 'M516 118 H538') +
          buildEdge('n4', 'n5', 'M690 118 H712') +
          '<path d="M92 192 V234 H788 V192 M266 192 V234 M440 192 V234 M614 192 V234" fill="none" stroke="var(--border-hairline-strong)" stroke-dasharray="3 4"/>' +
          '<rect x="230" y="222" width="420" height="22" rx="6" fill="var(--surface-code)" stroke="var(--border-active)"/>' +
          '<text x="440" y="236" text-anchor="middle" font-family="var(--font-mono)" font-size="9" letter-spacing="0.08em" fill="var(--c-teal-light)">MODULAR OUTCOME COMPOSITION · 7 / 8 HIT TARGET · $3B+ TAM</text>' +
          buildStandardNode('n1', 16, 44, 152, 148, '01 · 0→1 ENGINE', 'Product Wedge', '10 CTO interviews', '$15M lighthouse') +
          buildStandardNode('n2', 190, 44, 152, 148, '02 · SURVEILLANCE', 'Surveillance ML', 'SEC · FINRA · CFTC', 'Good/bad HITL · SHAP') +
          buildStandardNode('n3', 364, 44, 152, 148, '03 · RISK & GNN', 'Payments ML', 'SageMaker · GNN', 'CMS adopted') +
          buildStandardNode('n4', 538, 44, 152, 148, '04 · ORG SCALE', '59-Role Program', 'Senior & Principal', '$132.98M (137%)') +
          buildStandardNode('n5', 712, 44, 152, 148, '05 · EDGE & IPV6', 'Edge & IPv6', 'Zero Trust Edge', '2 S-team Kingpins') +
          '</svg>'
        );
      }
    },

    'sys-gdit-marketplace': {
      org: 'Amazon Web Services × GDIT · 2022',
      title: 'GDIT Federal AWS Private Marketplace',
      summary:
        'I stepped into a year-old CEO-to-CEO launch commitment stalled on federal procurement and authorization blockers, realigned delivery via a working-backwards PRFAQ, and shipped three weeks early.',
      caseId: 'case-gdit-marketplace',
      kpis: [
        { val: '~5 mo', label: 'vs 8-mo floor' },
        { val: '3 wks early', label: 'Before re:Invent 2022' },
        { val: '$2.3B TAM', label: '#1 Marketplace talk' }
      ],
      nodes: [
        {
          id: 'n1',
          chip: '01 · Stalled Commit',
          pill: '01 Stalled Commit',
          text: 'A year after AWS and General Dynamics leadership announced a re:Invent 2022 launch target, execution had not started and roughly five months remained.',
          metric: 'Year-old stall'
        },
        {
          id: 'n2',
          chip: '02 · Compliance Blockers',
          pill: '02 Blockers',
          text: 'Direct 1:1 discovery surfaced two structural blockers: AWS Marketplace was not on the GSA schedule, and workloads required GovCloud while Private Marketplace held FedRAMP Moderate.',
          metric: 'GSA · GovCloud'
        },
        {
          id: 'n3',
          chip: '03 · PRFAQ Realignment',
          pill: '03 PRFAQ Path',
          text: 'Facing an eight-month minimum engineering estimate, I aligned a specialist engineering team around the critical path and led a working-backwards PRFAQ review with General Dynamics’ CTO.',
          metric: '8-mo floor → ~5 mo'
        },
        {
          id: 'n4',
          chip: '04 · Early Delivery',
          pill: '04 Early Ship',
          text: 'AWS and GDIT teams cleared the procurement and authorization path and shipped production capability roughly three weeks ahead of the re:Invent deadline.',
          metric: 'Shipped 3 wks early'
        },
        {
          id: 'n5',
          chip: '05 · MKT203 Launch',
          pill: '05 MKT203 Launch',
          text: 'The launch headlined MKT203, the #1 attended AWS Marketplace breakout at re:Invent 2022, addressing a $2.3B TAM with a stage deck, speeches, and launch article I authored. Shipping this win opened the door for AWS Marketplace leadership to bring me in to lead Project ARGUS (Tab 05).',
          metric: '$2.3B TAM · #1 talk'
        }
      ],
      renderSvg: function () {
        return (
          '<svg class="arch-svg" viewBox="0 0 880 280" role="img" aria-label="Interactive GDIT AWS Private Marketplace critical-path delivery sequence across five selectable nodes">' +
          '<line x1="92" y1="24" x2="788" y2="24" stroke="var(--border-hairline-strong)" stroke-dasharray="3 5"/>' +
          '<rect x="220" y="13" width="440" height="20" rx="5" fill="var(--surface-code)" stroke="var(--border-hairline)"/>' +
          '<text x="440" y="26" text-anchor="middle" font-family="var(--font-mono)" font-size="8.5" letter-spacing="0.08em" fill="var(--text-muted)">CEO-TO-CEO COMMITMENT · WORKING-BACKWARDS PRFAQ CRITICAL PATH</text>' +
          buildEdge('n1', 'n2', 'M168 120 H190') +
          buildEdge('n2', 'n3', 'M342 120 H364') +
          buildEdge('n3', 'n4', 'M516 120 H538') +
          buildEdge('n4', 'n5', 'M690 120 H712') +
          '<path d="M92 188 V238 H788 V188" fill="none" stroke="var(--border-hairline-strong)" stroke-dasharray="3 4"/>' +
          '<rect x="230" y="227" width="420" height="22" rx="6" fill="var(--surface-code)" stroke="var(--border-active)"/>' +
          '<text x="440" y="241" text-anchor="middle" font-family="var(--font-mono)" font-size="8.5" letter-spacing="0.08em" fill="var(--c-teal-light)">AWS PRIVATE MARKETPLACE × GDIT · MKT203 · RE:INVENT 2022</text>' +
          buildStandardNode('n1', 16, 52, 152, 136, '01 · STALLED', 'Stalled Commit', 'Year-old target', '~5 mo remaining') +
          buildStandardNode('n2', 190, 52, 152, 136, '02 · BLOCKERS', 'Compliance', 'GSA schedule', 'GovCloud · FedRAMP') +
          buildStandardNode('n3', 364, 52, 152, 136, '03 · REALIGN', 'PRFAQ Path', 'GD CTO review', '8-mo → ~5 mo') +
          buildStandardNode('n4', 538, 52, 152, 136, '04 · DELIVER', 'Early Ship', 'AWS × GDIT teams', '3 weeks early') +
          buildStandardNode('n5', 712, 52, 152, 136, '05 · LAUNCH', 'MKT203 Stage', '$2.3B TAM', '#1 re:Invent talk') +
          '</svg>'
        );
      }
    },

    'sys-data-argus': {
      org: 'Data Platforms & Exchange · AWS (2020–24) & Early Engineering',
      title: 'AI Data Platforms & Project ARGUS',
      summary:
        'From AI-powered AWS-wide search on Project CLUE and federated data exchange on Project ARGUS to regulated financial ML pipelines and RDS/Redshift warehouses, my product work has been rooted in data and AI systems.',
      caseId: 'case-data-argus',
      kpis: [
        { val: 'ARGUS · AER207', label: 'Federated data exchange' },
        { val: 'CLUE + SMGS', label: 'AWS-wide data & ML' },
        { val: '2,000+ users', label: 'RDS · Redshift · APIs' }
      ],
      nodes: [
        {
          id: 'n1',
          chip: '01 · AWS · Project ARGUS',
          pill: '01 Project ARGUS',
          text: 'Following GDIT Private Marketplace, AWS Marketplace leadership brought me in to lead Project ARGUS: determining whether a federated land, sea, and space data platform would work, how to build it on AWS Data Exchange and Marketplace, who to partner with, and how to monetize it.',
          metric: 're:Invent AER207'
        },
        {
          id: 'n2',
          chip: '02 · AWS · Project CLUE',
          pill: '02 Project CLUE',
          text: 'Co-conceived and product-owned an internal AI/ML predictive search platform ingesting AWS-wide data, moving from discovery, story mapping, and POC delivery through headcount approval and cross-AWS rollout with CEO-level adoption.',
          metric: 'Cross-AWS rollout'
        },
        {
          id: 'n3',
          chip: '03 · AWS · SMGS ML',
          pill: '03 SMGS Complexity',
          text: 'Ideated and developed a predictive analysis model segmenting customer service complexity across AWS Sales, Marketing, and Global Services (SMGS).',
          metric: 'SMGS adopted'
        },
        {
          id: 'n4',
          chip: '04 · AWS · Regulatory ML',
          pill: '04 Regulatory Data',
          text: 'Connected document ingestion, DWA extraction, and scarce-label anomaly scoring (SEC, FINRA, CFTC, and CMS) into modular regulatory reporting and analytics pipelines.',
          metric: 'Federal reg pipelines'
        },
        {
          id: 'n5',
          chip: '05 · 2020 · RDBMS & ETL',
          pill: '05 RDBMS & ETL',
          text: 'Early production engineering foundation at Infinite Options: architected and helped deploy a production e-commerce data and REST API system (Python, Flask, AWS Lambda, MySQL, Amazon RDS, Redshift, React) for 2,000+ users.',
          metric: '2,000+ users'
        }
      ],
      renderSvg: function () {
        return (
          '<svg class="arch-svg" viewBox="0 0 880 280" role="img" aria-label="Interactive portfolio of federated data exchange, AWS-wide predictive search, regulatory data pipelines, and early RDBMS and ETL systems">' +
          '<rect x="135" y="10" width="610" height="20" rx="5" fill="var(--surface-code)" stroke="var(--border-hairline)"/>' +
          '<text x="440" y="23" text-anchor="middle" font-family="var(--font-mono)" font-size="8.5" letter-spacing="0.08em" fill="var(--text-muted)">DATA PLATFORMS, EXCHANGE &amp; PIPELINES · AWS (2020–24) &amp; EARLY ENGINEERING</text>' +
          '<line x1="92" y1="38" x2="788" y2="38" stroke="var(--border-hairline-strong)" stroke-dasharray="3 4"/>' +
          buildEdge('bus', 'n1', 'M92 38 V52') +
          buildEdge('bus', 'n2', 'M266 38 V52') +
          buildEdge('bus', 'n3', 'M440 38 V52') +
          buildEdge('bus', 'n4', 'M614 38 V52') +
          buildEdge('bus', 'n5', 'M788 38 V52') +
          buildEdge('n1', 'foot', 'M92 190 V222') +
          buildEdge('n2', 'foot', 'M266 190 V222') +
          buildEdge('n3', 'foot', 'M440 190 V222') +
          buildEdge('n4', 'foot', 'M614 190 V222') +
          buildEdge('n5', 'foot', 'M788 190 V222') +
          '<line x1="92" y1="222" x2="788" y2="222" stroke="var(--border-hairline-strong)" stroke-dasharray="3 4"/>' +
          '<rect x="165" y="230" width="550" height="22" rx="6" fill="var(--surface-code)" stroke="var(--border-active)"/>' +
          '<text x="440" y="244" text-anchor="middle" font-family="var(--font-mono)" font-size="8.5" letter-spacing="0.08em" fill="var(--c-teal-light)">SEPARATE EMPLOYER WORK: WORKDAY CO-INNOVATION &amp; DATA → TAB 06</text>' +
          buildStandardNode('n1', 16, 52, 152, 138, '01 · AWS · ARGUS', 'Project ARGUS', 'AWS Data Exchange', 'AER207 · re:Invent') +
          buildStandardNode('n2', 190, 52, 152, 138, '02 · AWS · CLUE', 'Project CLUE', 'AWS-wide ingest', 'Predictive search') +
          buildStandardNode('n3', 364, 52, 152, 138, '03 · AWS · SMGS', 'SMGS Complexity', 'Predictive model', 'Global Services') +
          buildStandardNode('n4', 538, 52, 152, 138, '04 · AWS · REG ML', 'Regulatory Data', 'DWA → Anomaly ML', 'SEC · FINRA · CFTC') +
          buildStandardNode('n5', 712, 52, 152, 138, '05 · 2020 · ETL', 'RDBMS & ETL', 'Infinite Options', 'RDS · Redshift') +
          '</svg>'
        );
      }
    },

    'sys-workday': {
      org: 'Workday · 2024–25',
      title: 'Workday AI Co-Innovation (AWS & GCP)',
      summary:
        'At Workday, I built global AWS and Google Cloud Generative AI co-innovation from zero in a ~90% direct business, launched Buy with AWS, and championed governed zero-copy, bi-directional data access so developers and AI could build on trusted HR and finance data.',
      caseId: 'case-workday',
      kpis: [
        { val: 'AWS + GCP', label: 'Global cloud scope' },
        { val: '~90% direct', label: 'Built from zero' },
        { val: 'Jun 2026', label: 'Data Cloud AWS launch' }
      ],
      nodes: [
        {
          id: 'n1',
          chip: '01 · 0→1 Cloud Function',
          pill: '01 Cloud Function',
          text: 'Recruited by a newly appointed GVP, I stood up Workday’s global AWS and Google Cloud Platform partnership and Generative AI co-innovation function from scratch.',
          metric: '~90% direct org'
        },
        {
          id: 'n2',
          chip: '02 · Incubation & GTM',
          pill: '02 Incubation & GTM',
          text: 'I ran pilots across manufacturing and financial services and codified a company-wide incubation mechanism covering PRFAQs, legal structure, pricing, net-margin analysis, and three-way GTM.',
          metric: '1st joint ship'
        },
        {
          id: 'n3',
          chip: '03 · Nine-Figure+ SCA',
          pill: '03 Nine-Figure+ SCA',
          text: 'I owned technical investment scoping for a nine-figure+ AWS Strategic Collaboration Agreement tied to a CEO-level commitment and launched Workday as a Buy with AWS partner.',
          metric: 'Buy with AWS'
        },
        {
          id: 'n4',
          chip: '04 · Governed Data Bet',
          pill: '04 Governed Data',
          text: 'To avoid brittle custom ETL around Workday’s immutable core, I championed exposing Workday’s governed data layer to AWS with role permissions and business logic intact.',
          metric: 'Zero-copy access'
        },
        {
          id: 'n5',
          chip: '05 · Bi-Directional Write',
          pill: '05 Bi-Dir Write',
          text: 'During my 2024–2025 tenure at Workday, I fought bi-directional data write into the AWS SCA ahead of Workday’s September 2025 Rising preview and June 2026 Workday Data Cloud launch with AWS.',
          metric: '2024–25 SCA scope'
        }
      ],
      renderSvg: function () {
        return (
          '<svg class="arch-svg" viewBox="0 0 880 280" role="img" aria-label="Interactive Workday public cloud co-innovation and governed zero-copy bi-directional data topology across five selectable nodes">' +
          '<line x1="92" y1="24" x2="788" y2="24" stroke="var(--border-hairline-strong)" stroke-dasharray="3 5"/>' +
          '<rect x="220" y="13" width="440" height="20" rx="5" fill="var(--surface-code)" stroke="var(--border-hairline)"/>' +
          '<text x="440" y="26" text-anchor="middle" font-family="var(--font-mono)" font-size="8.5" letter-spacing="0.08em" fill="var(--text-muted)">WORKDAY · 2024–2025 · GLOBAL AWS &amp; GOOGLE CLOUD CO-INNOVATION</text>' +
          buildEdge('n1', 'n2', 'M168 114 H190') +
          buildEdge('n2', 'n3', 'M342 114 H364') +
          buildEdge('n3', 'n4', 'M516 114 H538') +
          buildEdge('n4', 'n5', 'M690 114 H712') +
          buildEdge('n5', 'n4', 'M788 182 V238 H614 V182') +
          '<rect x="466" y="227" width="380" height="22" rx="6" fill="var(--surface-code)" stroke="var(--border-active)"/>' +
          '<text x="656" y="241" text-anchor="middle" font-family="var(--font-mono)" font-size="8.5" letter-spacing="0.08em" fill="var(--c-teal-light)">GOVERNED ZERO-COPY READ &amp; BI-DIRECTIONAL WRITE</text>' +
          buildStandardNode('n1', 16, 46, 152, 136, '01 · 0→1 ORG', 'Cloud Function', 'AWS + Google Cloud', '~90% direct org') +
          buildStandardNode('n2', 190, 46, 152, 136, '02 · MECHANISM', 'Incubation GTM', 'PRFAQ · Net margin', '3-way GTM · Pilots') +
          buildStandardNode('n3', 364, 46, 152, 136, '03 · COMMERCIAL', 'Nine-Figure+ SCA', 'CEO commitment', 'Buy with AWS') +
          buildStandardNode('n4', 538, 46, 152, 136, '04 · DATA LAYER', 'Governed Data', 'Zero-copy read', 'Permissions intact') +
          buildStandardNode('n5', 712, 46, 152, 136, '05 · WRITE BACK', 'Bi-Dir Write', 'AWS SCA (2024–25)', 'Data Cloud Jun 2026') +
          '</svg>'
        );
      }
    }
  };

  var CASE_ORDER = [
    'case-multi-agent',
    'case-doc-ai',
    'case-mission-solutions',
    'case-gdit-marketplace',
    'case-data-argus',
    'case-workday'
  ];

  var CASES = {
    'case-multi-agent': {
      breadcrumb: 'CHAPTER 01 / CUSTOM MULTI-AGENT AI SYSTEM · FATJO VENTURES · 2025–PRESENT',
      title: 'Designing and building a custom multi-agent orchestration and evaluation harness',
      role: 'Founder & Architect, Fatjo Ventures, LLC · Co-Founder & VP, Second Chance Harvest (501(c)(3))',
      metrics: [
        { value: '60h → 10h', label: 'SME task cycle (~83% cut)' },
        { value: 'V1 → V4', label: 'Staged to emergent harness' },
        { value: '150 lbs/$1', label: 'Food rescued (2-person team)' },
        { value: '10K+ meals', label: 'Y1 nonprofit goal hit early' }
      ],
      sections: [
        {
          id: 'ma-sec-1',
          nav: '01 Problem',
          index: '01 · PROBLEM',
          title: 'System cohesion, tacit judgment, and plain-English steerability',
          copy: 'Multi-agent LLM workflows break down in two predictable ways: agents lose system cohesion and drift off-objective across extended thinking sessions, and rigid prompt templates either over-constrain reasoning or require an engineer to babysit every run. Meanwhile, domain experts hold critical judgment in their heads (how to weigh sources, spot weak signals, and know when to dig deeper) that generic single-prompt tools miss. My goal was a harness that encodes that tacit judgment, holds context across long runs, and lets non-technical operators steer complex workflows in plain English.'
        },
        {
          id: 'ma-sec-2',
          nav: '02 Architecture',
          index: '02 · ARCHITECTURE',
          title: 'File-backed blackboard, parallel batches, quality gates, and failure-recovery trees',
          copy: 'I built the orchestration architecture from scratch across four iterations, evolving from a hand-authored 10-stage workflow (Understand, Confirm, Explore, Plan, Document, Validate, Parallel Batches, Synthesis, Gap Check, Final Report) into an emergent "stage, not a script" harness and a parallel Python API orchestrator. Parallel specialist batches coordinate through an atomic, file-backed blackboard (research_context, priority_queue, validation_queue) and hierarchical context layers so subagents can reason deeply without losing global alignment. Every batch passes through automated quality rubrics (source diversity, confidence calibration, evidence attribution, contradiction risk), independent validation and mandatory citation subagents, and a granular failure-recovery decision tree with circuit breakers that dispatches targeted recovery specialists instead of blind retries. Separately, qualitative cost hygiene matches simpler subtasks to lighter models and reuses unchanged context to avoid redundant processing.'
        },
        {
          id: 'ma-sec-3',
          nav: '03 Deployments',
          index: '03 · DEPLOYMENTS',
          title: 'Commercial intelligence, Gemini Live API mentor, and Second Chance Harvest',
          copy: 'Commercial Market Intelligence: Custom-implemented the harness behind a plain-English control surface for B2B and events clients, compressing a ~60-hour SME research workflow into ~10 hours (~83% task-time reduction) and helping an events client grow sales 5× in six months. Gemini Live API Mentor: Built and shipped a real-time multimodal technical interviewer and coding companion during Gemini Live beta with emergent multilingual behavior. Second Chance Harvest (501(c)(3)): Applied the same orchestration backbone to nonprofit food-rescue logistics across grocers, farms, and distributors, where the two-person co-founding team rescues ~150 lbs of food per $1 donated and hit its 10,000-meal Year-1 goal ~3 months early through partnerships including Costco.'
        }
      ],
      attribution:
        'Note on attribution · Robert Hull architected and built the custom multi-agent research/orchestration harness, parallel orchestrator prototype, evaluation rubrics, and Gemini Live API mentor (later integrating the methodology with open-source crew tooling such as Firstmate for specific workflows). Second Chance Harvest outcomes were delivered by the two-person co-founding team. Task-time compression (~60h → ~10h for a single SME workflow) is strictly scoped to human task time; model-tier routing and context reuse are architectural practices without a claimed inference-cost percentage.',
      links: []
    },

    'case-doc-ai': {
      breadcrumb: 'CHAPTER 02 / FANNIE MAE DWA, >85% BAKE-OFF & NATIVE TEXTRACT · 2022–2024',
      title: 'Scaling Fannie Mae AI document automation past 85% accuracy to ~250K loans/day and native Textract',
      role: 'Solution Team Lead · Amazon Web Services · Federal Financial & Fannie Mae',
      metrics: [
        { value: '>85% bar', label: 'Bake-off cleared (<85% start)' },
        { value: '~250K/day', label: 'Loan packages in prod' },
        { value: '$1B TAM', label: 'Federal DWA Mission Solution' },
        { value: 'Native Textract', label: 'Upstreamed core feature' }
      ],
      sections: [
        {
          id: 'doc-sec-1',
          nav: '01 Pilot → Solution',
          index: '01 · PILOT TO MISSION SOLUTION',
          title: 'Turning the Fannie Mae loan-packaging pilot into a federal financial Mission Solution',
          copy: 'Enterprise mortgage packets arrive with 300 to 400 heterogeneous, noisy documents per loan package and up to 1,000 pages per file. Using the Fannie Mae single-family loan-packaging workflow as our pilot, I built out Document Workflow Automation (DWA) for federal financial regulators and housing finance as a whole, productizing it into a reusable Mission Solution ($1B TAM, $15M ARR lighthouse) across S3, EventBridge, Step Functions, Lambda, Amazon Textract, Amazon Comprehend, DynamoDB, and AWS CDK.'
        },
        {
          id: 'doc-sec-2',
          nav: '02 >85% Bake-Off',
          index: '02 · >85% BAKE-OFF & HITL',
          title: 'Clearing an 85% accuracy bar when both cloud stacks started below target',
          copy: 'That Mission Solution enabled us to enter a competitive customer bake-off with an 85% accuracy threshold. Both AWS and the competing cloud IDP stack started below 85%. By tuning selective packet splitting, OCR and Comprehend annotation pipelines, confidence thresholds, and human-in-the-loop review, I lifted production accuracy past the 85% bar.'
        },
        {
          id: 'doc-sec-3',
          nav: '03 Scale & Textract',
          index: '03 · PRODUCTION SCALE & UPSTREAMING',
          title: 'Cross-enterprise Fannie Mae rollout and native Amazon Textract upstreaming',
          copy: 'Following the bake-off, the solution moved into cross-enterprise production at Fannie Mae processing ~250K loan packages per day (AIM103). Working alongside the Amazon Textract service team, my Mission Solutions team upstreamed the reusable mortgage-document capability into native Amazon Textract support for loan and compensation documents (AIM202), later evolving into Enhanced Document Understanding (EDU) and AWS Intelligent Document Processing guidance.'
        }
      ],
      attribution:
        'Note on attribution · AWS artifacts omit individual bylines by policy. Robert Hull designed DWA and led the Fannie Mae pilot-to-production engagement; an AWS Senior SA and Fannie Mae VP presented AIM103 in June 2024. Raw baseline and competitor accuracy percentages remain private beyond the >85% customer bar. Public AWS repositories corroborate the architecture pattern rather than sole code authorship, and post-June-2024 accelerator additions are not claimed.',
      links: [
        {
          label: 'AIM103 Deck (PDF) · Building an intelligent document processing hub at scale at Fannie Mae',
          meta: 'ENGAGEMENT LEAD',
          url: 'https://d1.awsstatic.com/events/Summits/dcsummit2024/AIM103_BuildingIntelligent_E1_20240614_KMEdited.pptx.pdf'
        },
        {
          label: 'AIM202 Session (re:Invent 2022) · Automate mortgage document processing with AWS AI/ML',
          meta: 'INCUBATED → NATIVE TEXTRACT',
          url: 'https://www.youtube.com/watch?v=4lzLaG9OLzw'
        },
        {
          label: 'AWS Solution Docs · Intelligent Document Processing & EDU Pattern Lineage',
          meta: 'DWA SYSTEM DESIGN',
          url: 'https://docs.aws.amazon.com/solutions/intelligent-document-processing-on-aws/'
        },
        {
          label: 'GitHub · aws-solutions/enhanced-document-understanding-on-aws (Archived EDU Repo)',
          meta: 'PATTERN LINEAGE',
          url: 'https://github.com/aws-solutions/enhanced-document-understanding-on-aws'
        },
        {
          label: 'GitHub · aws-solutions-library-samples/guidance-for-low-code-intelligent-document-processing-on-aws',
          meta: 'DESIGN LINEAGE',
          url: 'https://github.com/aws-solutions-library-samples/guidance-for-low-code-intelligent-document-processing-on-aws'
        }
      ]
    },

    'case-mission-solutions': {
      breadcrumb: 'CHAPTER 03 / AWS MISSION SOLUTIONS & MODULAR ML · 2022–2024',
      title: 'Building AWS Mission Solutions to $132.98M Year-1 ARR and 59 funded roles',
      role: 'Single-Threaded Owner · Head of Technical Product Strategy (TPM II) & Strategic Transformation Lead, Amazon Web Services',
      metrics: [
        { value: '$132.98M', label: 'Y1 ARR · 137% of $97M' },
        { value: '59 / 60', label: 'Senior & Principal roles' },
        { value: '7 / 8', label: 'Hit target · $3B+ TAM' },
        { value: '2 Kingpins', label: 'Amazon S-team IPv6 goals' }
      ],
      sections: [
        {
          id: 'ms-sec-1',
          nav: '01 Product Engine',
          index: '01 · PRODUCT ENGINE',
          title: 'Turning field prototypes into repeatable modular AI and cloud products',
          copy: 'After interviewing ten public-sector CTOs and engineering heads, I rejected bespoke services tails and standardized on pre-built AWS CDK outcome stacks a customer’s own architect could deploy. I prototyped the first two solutions hands-on, ran CDK and CloudFormation workshops, wrote the technical SOP and SMGS go-to-market mechanism, and closed a $15M ARR lighthouse deal announced on stage at re:Invent.'
        },
        {
          id: 'ms-sec-2',
          nav: '02 59-Role Scale',
          index: '02 · 59-ROLE SCALE',
          title: '59 Senior and Principal roles funded, $132.98M Y1 ARR, and $3B+ TAM',
          copy: 'I authored the formal six-pager advanced to SVP and CEO review, securing 59 of 60 requested Senior and Principal engineering, SA, and business-development roles to fund a permanent program. Mission Solutions scaled to $132.98M in Year-1 net-new ARR (137% of the $97M target), with 7 of 8 solutions hitting target across a $3B+ TAM while I owned five-year technical strategy for a $3.4B vertical and a $1B+ AWS SCA portfolio.'
        },
        {
          id: 'ms-sec-3',
          nav: '03 Scarce-Label ML',
          index: '03 · SCARCE-LABEL ML',
          title: 'SEC, FINRA, and CFTC anomaly detection and Payments Integrity adoption at CMS',
          copy: 'For SEC, FINRA, and CFTC financial regulation, I designed unsupervised, supervised, and graph-based anomaly-detection systems addressing scarce labeled misconduct. The workflows incorporated good-vs-bad example labeling from human-in-the-loop investigator corrections, label-accuracy validation, and SageMaker Clarify SHAP explainability. I also defined and launched modular Payments Integrity ML using SageMaker and Amazon Neptune GNN with investigator review loops; CMS adopted the solution roughly three years later, with public reporting citing a ~75% improper-payment rate reduction and $19B+ reduced where installed.'
        },
        {
          id: 'ms-sec-4',
          nav: '04 Edge & IPv6',
          index: '04 · EDGE & IPV6 KINGPINS',
          title: 'Zero Trust at the Edge and two Amazon S-team IPv6 Kingpin goals',
          copy: 'Beyond core Mission Solutions, I coordinated five partner ISVs to launch Zero Trust at the Edge live on Snowball Edge at AWS DC Summit. Separately, I authored a Cross-AWS-Ask escalating federal compliance risk from the OMB M-21-07 IPv6 mandate; leadership adopted it as two Amazon S-team Kingpin goals, and I worked with a VP and Distinguished Engineer to co-design the IPv6-only VPC subnet and EC2 workaround before handing implementation to the owning TPM.'
        }
      ],
      attribution:
        'Note on attribution · AWS Impact Award presented by Managing Director Renzo Rodriguez for top customer impact. Headcount reflects 59 funded program roles, not 59 direct reports. Financial-regulator anomaly work reflects human-in-the-loop review and good-vs-bad example labeling. Broader federal improper-payment savings are public reporting where the pattern was installed, not solely attributable to AWS or one individual.',
      links: [
        {
          label: 'AWS Public Sector Blog · How Public Sector Agencies Identify Improper Payments with ML',
          meta: 'ML PATTERN LINEAGE',
          url: 'https://aws.amazon.com/blogs/publicsector/how-public-sector-agencies-identify-improper-payments-machine-learning/'
        },
        {
          label: 'AWS Networking Blog · Introducing IPv6-Only Subnets and EC2 (OMB M-21-07 Kingpin)',
          meta: 'CO-DESIGNED',
          url: 'https://aws.amazon.com/blogs/networking-and-content-delivery/introducing-ipv6-only-subnets-and-ec2-instances/'
        },
        {
          label: 'AWS DC Summit Video · Zero Trust at the Edge on Snowball Edge',
          meta: 'STAGE LAUNCH LED',
          url: 'https://www.youtube.com/watch?v=MpB4b9wncfk'
        },
        {
          label: 'GitHub · aws-samples/wwps-payment-integrity-solutions',
          meta: 'REFERENCE CODE',
          url: 'https://github.com/aws-samples/wwps-payment-integrity-solutions'
        }
      ]
    },

    'case-gdit-marketplace': {
      breadcrumb: 'CHAPTER 04 / AWS PRIVATE MARKETPLACE × GDIT · 2022',
      title: 'Unblocking a stalled GDIT Private Marketplace launch three weeks early',
      role: 'Strategy & Execution Lead · AWS Public Sector & Marketplace Strategic Initiatives, Amazon Web Services',
      metrics: [
        { value: '~5 mo', label: 'Build vs 8-mo floor' },
        { value: '3 wks early', label: 'Ahead of re:Invent 2022' },
        { value: '$2.3B TAM', label: 'GDIT federal market' },
        { value: '#1 talk', label: 'MKT203 Marketplace session' }
      ],
      sections: [
        {
          id: 'gd-sec-1',
          nav: '01 Deadlock',
          index: '01 · THE DEADLOCK',
          title: 'Twelve months stalled on GSA procurement and GovCloud FedRAMP boundaries',
          copy: 'At re:Invent 2021, AWS and General Dynamics leadership shook hands on a public commitment to launch AWS Private Marketplace with GDIT as launch partner at re:Invent 2022. A year later, execution had not broken ground and two structural blockers stood in the way: AWS Marketplace was not on the GSA procurement schedule, and federal workloads required GovCloud while Private Marketplace held only FedRAMP Moderate authorization. Service teams estimated an eight-month minimum build with roughly five months left.'
        },
        {
          id: 'gd-sec-2',
          nav: '02 PRFAQ Realignment',
          index: '02 · PRFAQ REALIGNMENT',
          title: 'Direct discovery, critical-path engineering, and CTO PRFAQ review',
          copy: 'Stepping in during my first week in a new strategy seat, I ran direct 1:1 discovery with Marketplace and partner leads to surface the real compliance and architecture bottlenecks. I aligned a specialist engineering team around a re-scoped critical path and flipped the executive check-in with General Dynamics’ CTO into a working-backwards PRFAQ review rather than a delay escalation.'
        },
        {
          id: 'gd-sec-3',
          nav: '03 Delivery',
          index: '03 · DELIVERY & FOLLOW-ON',
          title: 'Shipped three weeks early to the #1 attended Marketplace breakout at re:Invent',
          copy: 'AWS and GDIT teams shipped production capability roughly three weeks ahead of deadline across a $2.3B federal addressable market, launching in MKT203, the #1 attended AWS Marketplace breakout at re:Invent 2022. I built the stage deck, wrote the executive speeches, and authored GDIT’s launch article. Delivering GDIT Private Marketplace opened separate follow-on work with AWS Marketplace leadership on federal and space marketplace initiatives, including Project ARGUS.'
        }
      ],
      attribution:
        'Note on attribution · Public-safe scope covers the compliance blockers, timeline, working-backwards PRFAQ alignment, and re:Invent 2022 launch. GDIT’s March 2026 VIA announcement reflects downstream corporate strategy following the AWS partnership.',
      links: [
        {
          label: 'MKT203 · Transform federal customer experiences with AWS Marketplace (re:Invent 2022)',
          meta: 'LAUNCH & SPEECHES',
          url: 'https://www.youtube.com/watch?v=-tJN9Oy3jfw'
        },
        {
          label: 'GDIT Perspectives · Accelerating the Digital Supply Chain With Innovative Procurement Models (Oct 2022)',
          meta: 'AUTHORED',
          url: 'https://www.gdit.com/perspectives/latest/accelerating-the-digital-supply-chain-with-innovative-procurement-models/'
        },
        {
          label: 'GDIT Press Release · VIA Strategy Announcement (Mar 2026)',
          meta: 'DOWNSTREAM LINEAGE',
          url: 'https://www.gdit.com/about-gdit/press-releases/gdit-announces-via-strategy-to-accelerate-technology-investments-and-deliver/'
        }
      ]
    },

    'case-data-argus': {
      breadcrumb: 'CHAPTER 05 / PROJECT ARGUS & DATA PLATFORMS · 2020–2024',
      title: 'Leading Project ARGUS and AWS-wide enterprise data platforms',
      role: 'Initiative Lead (Project ARGUS) · Product Owner (Project CLUE) · Technical Strategy & Early Data Engineering',
      metrics: [
        { value: 'ARGUS (AER207)', label: 'Feasibility to monetization' },
        { value: 'Project CLUE', label: 'Cross-AWS CEO adoption' },
        { value: 'SEC · FINRA · CFTC', label: 'Regulated ML pipelines' },
        { value: '2,000+ users', label: 'RDS & Redshift stack' }
      ],
      sections: [
        {
          id: 'da-sec-1',
          nav: '01 Project ARGUS',
          index: '01 · PROJECT ARGUS (AWS MARKETPLACE)',
          title: 'Leading feasibility, architecture, partners, and monetization for federated domain awareness',
          copy: 'Project ARGUS was a separate initiative from GDIT Private Marketplace. Delivering GDIT Private Marketplace opened the door for AWS Marketplace leadership to bring me in to lead Project ARGUS from scratch: determining whether a federated land, sea, and space data-exchange architecture would work, how we would build it over AWS Data Exchange and Marketplace, who we would partner with, and how we would monetize it (re:Invent 2022 AER207).'
        },
        {
          id: 'da-sec-2',
          nav: '02 AWS CLUE & SMGS',
          index: '02 · INTERNAL DATA & PREDICTIVE SYSTEMS (AWS)',
          title: 'Project CLUE AWS-wide search ingestion and SMGS customer-complexity modeling',
          copy: 'I co-conceived and product-owned Project CLUE, an internal AI/ML predictive search platform that ingested AWS-wide data to power persona-aware search across discovery, story mapping, narrative authorship, complex POC delivery, headcount approval, and cross-AWS rollout with AWS CEO-level adoption. Separately, I ideated and developed a predictive analysis model segmenting customer service complexity across AWS Sales, Marketing, and Global Services (SMGS).'
        },
        {
          id: 'da-sec-3',
          nav: '03 Reg & RDBMS',
          index: '03 · REGULATED PIPELINES & RDBMS FOUNDATION',
          title: 'Federal financial data chains and early Redshift, RDS, and REST ETL systems',
          copy: 'Across federal financial regulators, I connected document intake, DWA extraction, and scarce-label anomaly scoring (SEC, FINRA, CFTC, and CMS) into modular reporting and surveillance pipelines. Earlier in my career at Infinite Options (2020), I architected and helped deploy a production e-commerce data and REST API system built on Python, Flask, AWS Lambda, MySQL, Amazon RDS, Amazon Redshift, and React serving 2,000+ users. Later governed zero-copy work at Workday (2024–2025) is covered separately in Chapter 06.'
        }
      ],
      attribution:
        'Note on attribution · GDIT Private Marketplace (Chapter 04) and Project ARGUS (Chapter 05) are distinct AWS initiatives. Infinite Options (2020) represents early production engineering prior to AWS, and Workday Data Cloud (2024–2025, Chapter 06) took place at a separate employer.',
      links: [
        {
          label: 'AER207 · Project ARGUS: Land, Sea, and Space Domain Awareness (re:Invent 2022)',
          meta: 'INITIATIVE LEAD',
          url: 'https://www.youtube.com/watch?v=dJBordYhO6g'
        }
      ]
    },

    'case-workday': {
      breadcrumb: 'CHAPTER 06 / WORKDAY CLOUD CO-INNOVATION · 2024–2025',
      title: 'Building Workday’s 0→1 AWS and Google Cloud co-innovation function',
      role: 'Head of Global Public Cloud Strategy & Product Co-Innovation · Workday (June 2024 – March 2025)',
      metrics: [
        { value: 'AWS + GCP', label: 'Global cloud scope' },
        { value: '~90% direct', label: 'Partner org from zero' },
        { value: 'Buy with AWS', label: 'Launch partner · Dec 2024' },
        { value: 'Jun 2026', label: 'Data Cloud AWS launch' }
      ],
      sections: [
        {
          id: 'wd-sec-1',
          nav: '01 0→1 Cloud Org',
          index: '01 · 0→1 CLOUD CO-INNOVATION',
          title: 'Standing up global AWS and Google Cloud co-innovation inside a ~90% direct business',
          copy: 'Recruited by a newly appointed GVP, I built Workday’s global AWS and Google Cloud Platform partnership and Generative AI co-innovation function from zero inside a ~90% direct enterprise software business. I piloted joint AI workflows across manufacturing and financial services and codified a company-wide incubation mechanism spanning market segmentation, dual-side validation, PRDs and PRFAQs, legal structure, pricing, net-margin analysis, and three-way GTM.'
        },
        {
          id: 'wd-sec-2',
          nav: '02 Commercial Launch',
          index: '02 · COMMERCIAL LAUNCH',
          title: 'Nine-figure+ AWS SCA technical scoping and Buy with AWS launch partner',
          copy: 'I owned technical investment scoping for a nine-figure+ AWS Strategic Collaboration Agreement tied to a CEO-level commitment, proved the incubation engine end-to-end by shipping its first joint product, and launched Workday as a featured launch partner for Buy with AWS in December 2024.'
        },
        {
          id: 'wd-sec-3',
          nav: '03 Zero-Copy Data',
          index: '03 · GOVERNED ZERO-COPY DATA',
          title: 'Championing governed zero-copy access and bi-directional write ahead of Data Cloud',
          copy: 'Workday’s core platform was tightly governed and resisted bolt-on packaged solutions. Rather than building brittle custom ETL pipelines, I championed exposing Workday’s governed data layer to AWS with zero-copy access and intact permissions and business logic. During my 2024–2025 tenure at Workday, I fought bi-directional data write into the AWS SCA ahead of Workday’s September 2025 Rising preview and June 2026 Workday Data Cloud integration with AWS.'
        }
      ],
      attribution:
        'Note on attribution · Robert Hull championed governed zero-copy access and secured bi-directional data write in the AWS SCA during his 2024–2025 tenure at Workday; Workday and AWS engineering teams executed the June 2026 Workday Data Cloud launch roughly 15 months after his departure.',
      links: [
        {
          label: 'Amazon Press Release · AWS and Workday Expand Partnership for Generative AI (Jul 2024)',
          meta: 'SHAPED & AUTHORED',
          url: 'https://press.aboutamazon.com/2024/7/aws-and-workday-expand-partnership-to-help-organizations-drive-productivity-improve-decision-making-and-develop-generative-ai-solutions'
        },
        {
          label: 'CNBC · Workday Named Launch Partner for “Buy with AWS” (Dec 2024)',
          meta: 'STAGE & LAUNCH',
          url: 'https://www.cnbc.com/2024/12/04/amazon-will-sell-software-with-buy-with-aws-button-for-partner-sites.html'
        },
        {
          label: 'Workday Newsroom · Workday Data Cloud Integration with AWS (Jun 2026)',
          meta: 'EARLY CHAMPION',
          url: 'https://newsroom.workday.com/2026-06-02-Workday-Announces-Workday-Data-Cloud-Integration-with-AWS,-Giving-Developers-Direct-Access-to-Workdays-Governed-Data-Layer'
        }
      ]
    }
  };

  var RESUME_TRACKS = {
    'frontier-ai': {
      title: 'AI Product & Evals',
      summary:
        'Senior Product, Technical Leadership, and advisory track for AI systems, evaluation harnesses, high-volume Intelligent Document Processing, and scarce-label HITL pipelines.',
      highlights: [
        'Custom V1–V4 multi-agent AI & eval harness: file-backed blackboard, parallel specialist batches, automated quality rubrics, validation/citation gates, and failure-recovery trees (60h → 10h SME cycle).',
        'Turned the Fannie Mae pilot into a $1B TAM IDP product line, lifted bake-off accuracy from below 85% to >85%, scaled to ~250K pkgs/day, and upstreamed support into native Amazon Textract.',
        'Designed scarce-label financial-regulator anomaly ML (SEC, FINRA, CFTC) with good-vs-bad HITL labeling and SageMaker Clarify SHAP, plus modular Payments Integrity ML adopted by CMS.'
      ],
      subject: 'Resume Request: AI Product & Evals Leadership'
    },
    'cloud-data': {
      title: 'Cloud & Governed Data',
      summary:
        'Senior Product and Technical Leadership track for cloud platforms, data exchanges, governed enterprise data layers, and hyperscaler ecosystems.',
      highlights: [
        'Led Project ARGUS (AER207 federated data exchange) and Project CLUE (cross-AWS AI predictive search), following AWS-wide regulatory pipelines and early RDS/Redshift ETL engineering.',
        'Built Workday’s 0→1 global AWS and Google Cloud AI co-innovation function, scoped a nine-figure+ AWS SCA, and championed governed zero-copy, bi-directional data write ahead of Data Cloud.',
        'Owned 1–5 year technical strategy across a $3.4B AWS vertical and $1B+ AWS SCA partner portfolio, and co-designed IPv6-only VPC subnets and EC2 across two S-team Kingpin goals.'
      ],
      subject: 'Resume Request: Cloud & Governed Data Platforms'
    },
    'forward-deployed': {
      title: 'Forward-Deployed AI',
      summary:
        'Customer-facing 0→1 IC and technical leadership track turning ambiguous executive bets into working AI prototypes, production systems, and real adoption.',
      highlights: [
        'Scaled AWS Mission Solutions to $132.98M Y1 net-new ARR (137% of $97M target), 59 permanent Senior and Principal roles, 7 of 8 hitting target ($3B+ TAM), and a $15M ARR lighthouse deal.',
        'Unblocked the stalled GDIT AWS Private Marketplace commitment in ~5 mo vs an 8-mo floor (shipped 3 weeks early, $2.3B TAM, #1 re:Invent session MKT203).',
        'Co-founded Second Chance Harvest (501(c)(3)): two-person team rescues ~150 lbs/$1 and reached its 10,000-meal Year-1 goal ~3 months early.'
      ],
      subject: 'Resume Request: Forward-Deployed AI'
    }
  };

  /* -------------------------------------------------------------------------
     2. POINTER-REACTIVE AMBIENT TEAL FIELD (Smooth rAF Lerp, Zero Idle Burn)
     ------------------------------------------------------------------------- */
  var pointerGlow = document.querySelector('.canvas-pointer-glow');
  if (pointerGlow && hasFinePointer && !prefersReducedMotion) {
    var targetX = 50;
    var targetY = 26;
    var currentX = 50;
    var currentY = 26;
    var glowRaf = null;

    function tickGlow() {
      currentX += (targetX - currentX) * 0.12;
      currentY += (targetY - currentY) * 0.12;
      pointerGlow.style.setProperty('--px', currentX.toFixed(2) + '%');
      pointerGlow.style.setProperty('--py', currentY.toFixed(2) + '%');

      if (Math.abs(targetX - currentX) > 0.05 || Math.abs(targetY - currentY) > 0.05) {
        glowRaf = requestAnimationFrame(tickGlow);
      } else {
        glowRaf = null;
      }
    }

    window.addEventListener(
      'pointermove',
      function (e) {
        var w = window.innerWidth || 1440;
        var h = window.innerHeight || 900;
        targetX = Math.min(Math.max((e.clientX / w) * 100, 5), 95);
        targetY = Math.min(Math.max((e.clientY / h) * 100, 5), 95);
        if (!glowRaf) {
          glowRaf = requestAnimationFrame(tickGlow);
        }
      },
      { passive: true }
    );
  }

  /* -------------------------------------------------------------------------
     3. STICKY HEADER, HERO SCROLL-TO-FADE & HAMMER SCROLL-LINKED GLIDE
     ------------------------------------------------------------------------- */
  var header = document.querySelector('.site-header');
  var heroSection = document.querySelector('.hero-section');
  var heroStage = document.querySelector('[data-hero-fade]');
  var scrollCue = document.querySelector('[data-cue]');
  var hammerSection = document.getElementById('hammer');
  var hammerStage = document.querySelector('.hammer-stage');

  var scrollTicking = false;
  var vh = window.innerHeight || 900;
  var vw = window.innerWidth || 1440;
  var heroHeight = heroSection ? heroSection.offsetHeight : vh;

  function refreshMetrics() {
    vh = window.innerHeight || 900;
    vw = window.innerWidth || 1440;
    if (heroSection) heroHeight = heroSection.offsetHeight || vh;
    updateScrollEffects();
  }

  function smoothstep(t) {
    var c = Math.min(Math.max(t, 0), 1);
    return c * c * (3 - 2 * c);
  }

  function updateScrollEffects() {
    scrollTicking = false;
    var y = window.scrollY || window.pageYOffset;

    if (header) {
      header.classList.toggle('is-scrolled', y > 24);
    }

    if (heroStage && heroSection) {
      if (prefersReducedMotion || vw < 901) {
        heroStage.style.opacity = '1';
        heroStage.style.transform = 'none';
        heroStage.style.filter = 'none';
        if (scrollCue) scrollCue.style.opacity = '1';
      } else {
        var rawP = (y - vh * 0.06) / (vh * 0.40);
        var p = smoothstep(rawP);
        heroStage.style.opacity = String((1 - p).toFixed(4));
        heroStage.style.transform =
          'translate3d(0, ' + (-22 * p).toFixed(1) + 'px, 0) scale(' + (1 - 0.032 * p).toFixed(4) + ')';
        heroStage.style.filter = 'none';
        if (scrollCue) {
          var cueP = smoothstep(y / (vh * 0.22));
          scrollCue.style.opacity = String((1 - cueP).toFixed(4));
        }
      }
    }

    if (hammerSection) {
      if (prefersReducedMotion || vw < 901) {
        hammerSection.style.setProperty('--hammer-y', '0px');
        hammerSection.style.setProperty('--hammer-scale', '1');
        hammerSection.style.setProperty('--hammer-light', '0.85');
        hammerSection.style.setProperty('--hammer-card-opacity', '1');
        hammerSection.style.setProperty('--hammer-card-y', '0px');
        hammerSection.style.setProperty('--hammer-card-scale', '1');
        hammerSection.style.setProperty('--hammer-copy-opacity', '1');
        hammerSection.style.setProperty('--hammer-copy-y', '0px');
      } else {
        var rect = hammerSection.getBoundingClientRect();
        var cardT = smoothstep((vh * 0.96 - rect.top) / (vh * 0.62));
        var copyT = smoothstep((vh * 0.88 - rect.top) / (vh * 0.56));
        hammerSection.style.setProperty('--hammer-card-opacity', cardT.toFixed(4));
        hammerSection.style.setProperty('--hammer-card-y', ((1 - cardT) * 40).toFixed(1) + 'px');
        hammerSection.style.setProperty('--hammer-card-scale', (0.965 + 0.035 * cardT).toFixed(4));
        hammerSection.style.setProperty('--hammer-copy-opacity', copyT.toFixed(4));
        hammerSection.style.setProperty('--hammer-copy-y', ((1 - copyT) * 28).toFixed(1) + 'px');

        if (rect.bottom > -40 && rect.top < vh + 40) {
          var centerDelta = rect.top + rect.height * 0.5 - vh * 0.5;
          var travel = Math.max(-1, Math.min(1, centerDelta / (vh * 0.65)));
          var focus = 1 - Math.abs(travel);
          hammerSection.style.setProperty('--hammer-y', (travel * 8).toFixed(1) + 'px');
          hammerSection.style.setProperty('--hammer-scale', (1.024 - focus * 0.018).toFixed(4));
          hammerSection.style.setProperty('--hammer-light', (0.35 + focus * 0.65).toFixed(3));
        }
      }
    }
  }

  /* Pointer-reactive specular sheen & 2D multi-plane depth on #hammer stage */
  if (hammerStage && hasFinePointer && !prefersReducedMotion) {
    var hTargetX = 0;
    var hTargetY = 0;
    var hCurX = 0;
    var hCurY = 0;
    var hPctX = 68;
    var hPctY = 42;
    var hTargetPctX = 68;
    var hTargetPctY = 42;
    var hRaf = null;

    function tickHammerPointer() {
      hCurX += (hTargetX - hCurX) * 0.14;
      hCurY += (hTargetY - hCurY) * 0.14;
      hPctX += (hTargetPctX - hPctX) * 0.14;
      hPctY += (hTargetPctY - hPctY) * 0.14;

      hammerStage.style.setProperty('--hx-off', hCurX.toFixed(3) + 'px');
      hammerStage.style.setProperty('--hy-off', hCurY.toFixed(3) + 'px');
      hammerStage.style.setProperty('--hx', hPctX.toFixed(2) + '%');
      hammerStage.style.setProperty('--hy', hPctY.toFixed(2) + '%');

      if (
        Math.abs(hTargetX - hCurX) > 0.01 ||
        Math.abs(hTargetY - hCurY) > 0.01 ||
        Math.abs(hTargetPctX - hPctX) > 0.05 ||
        Math.abs(hTargetPctY - hPctY) > 0.05
      ) {
        hRaf = requestAnimationFrame(tickHammerPointer);
      } else {
        hRaf = null;
      }
    }

    hammerStage.addEventListener(
      'pointermove',
      function (e) {
        var r = hammerStage.getBoundingClientRect();
        if (!r.width || !r.height) return;
        var nx = Math.max(-1, Math.min(1, ((e.clientX - r.left) / r.width) * 2 - 1));
        var ny = Math.max(-1, Math.min(1, ((e.clientY - r.top) / r.height) * 2 - 1));
        hTargetX = nx;
        hTargetY = ny;
        hTargetPctX = ((e.clientX - r.left) / r.width) * 100;
        hTargetPctY = ((e.clientY - r.top) / r.height) * 100;
        if (!hRaf) hRaf = requestAnimationFrame(tickHammerPointer);
      },
      { passive: true }
    );

    hammerStage.addEventListener(
      'pointerleave',
      function () {
        hTargetX = 0;
        hTargetY = 0;
        hTargetPctX = 68;
        hTargetPctY = 42;
        if (!hRaf) hRaf = requestAnimationFrame(tickHammerPointer);
      },
      { passive: true }
    );
  }

  window.addEventListener(
    'scroll',
    function () {
      if (!scrollTicking) {
        scrollTicking = true;
        requestAnimationFrame(updateScrollEffects);
      }
    },
    { passive: true }
  );
  window.addEventListener('resize', refreshMetrics, { passive: true });
  updateScrollEffects();

  /* -------------------------------------------------------------------------
     4. SCROLL-SPY NAV & SMOOTH SCROLL TRIGGERS
     ------------------------------------------------------------------------- */
  var navLinks = Array.from(document.querySelectorAll('.nav-link[data-spy]'));
  var spySections = navLinks
    .map(function (link) {
      var id = link.getAttribute('data-spy');
      return { id: id, link: link, el: document.getElementById(id) };
    })
    .filter(function (item) {
      return Boolean(item.el);
    });

  function setActiveNav(id) {
    navLinks.forEach(function (link) {
      var match = link.getAttribute('data-spy') === id;
      link.classList.toggle('is-active', match);
      if (match) {
        link.setAttribute('aria-current', 'location');
      } else {
        link.removeAttribute('aria-current');
      }
    });
  }

  if ('IntersectionObserver' in window && spySections.length) {
    var spyObserver = new IntersectionObserver(
      function (entries) {
        entries.forEach(function (entry) {
          if (entry.isIntersecting) {
            setActiveNav(entry.target.id);
          }
        });
      },
      { rootMargin: '-28% 0px -58% 0px', threshold: 0 }
    );
    spySections.forEach(function (item) {
      spyObserver.observe(item.el);
    });
  }

  function scrollToTarget(targetId) {
    var behavior = prefersReducedMotion ? 'auto' : 'smooth';
    if (targetId === 'top') {
      window.scrollTo({ top: 0, behavior: behavior });
      return true;
    }
    var target = document.getElementById(targetId);
    if (!target) return false;
    var headerH = header ? header.getBoundingClientRect().height : 66;
    var top;
    if (targetId === 'hammer') {
      top = Math.max(0, target.getBoundingClientRect().top + window.scrollY - headerH - 8);
    } else {
      var anchorEl = target.querySelector('.section-index') || target;
      top = Math.max(0, anchorEl.getBoundingClientRect().top + window.scrollY - headerH - 18);
    }
    window.scrollTo({ top: top, behavior: behavior });
    return true;
  }

  Array.from(document.querySelectorAll('[data-scroll-to]')).forEach(function (el) {
    el.addEventListener('click', function (e) {
      var targetId = el.getAttribute('data-scroll-to');
      if (targetId && scrollToTarget(targetId)) {
        e.preventDefault();
      }
    });
  });

  /* -------------------------------------------------------------------------
     5. UTILITY: TABLIST KEYBOARD NAVIGATION (WAI-ARIA APG)
     ------------------------------------------------------------------------- */
  function wireTablistArrows(tabs, onSelect) {
    tabs.forEach(function (tab, index) {
      tab.addEventListener('keydown', function (e) {
        var nextIdx = -1;
        if (e.key === 'ArrowRight' || e.key === 'ArrowDown') {
          nextIdx = (index + 1) % tabs.length;
        } else if (e.key === 'ArrowLeft' || e.key === 'ArrowUp') {
          nextIdx = (index - 1 + tabs.length) % tabs.length;
        } else if (e.key === 'Home') {
          nextIdx = 0;
        } else if (e.key === 'End') {
          nextIdx = tabs.length - 1;
        }
        if (nextIdx !== -1) {
          e.preventDefault();
          tabs[nextIdx].focus();
          onSelect(tabs[nextIdx]);
        }
      });
    });
  }

  /* -------------------------------------------------------------------------
     6. INTERACTIVE 6-TAB ARCHITECTURE LAB (#systems)
     ------------------------------------------------------------------------- */
  var archTabs = Array.from(document.querySelectorAll('[data-arch-tab]'));
  var archStagePanel = document.getElementById('arch-stage-panel');
  var archOrg = document.getElementById('arch-org');
  var archTitle = document.getElementById('arch-title');
  var archSummary = document.getElementById('arch-summary');
  var archKpis = document.getElementById('arch-kpis');
  var archCaseBtn = document.getElementById('arch-case-btn');
  var archSvgHost = document.getElementById('arch-svg-host');
  var archNodePills = document.getElementById('arch-node-pills');
  var archInspectorNode = document.getElementById('arch-inspector-node');
  var archInspectorText = document.getElementById('arch-inspector-text');
  var archInspectorMetric = document.getElementById('arch-inspector-metric');

  var activeSystemKey = 'sys-multi-agent';

  function selectArchNode(systemKey, nodeId) {
    var sys = SYSTEMS[systemKey];
    if (!sys) return;
    var node =
      sys.nodes.find(function (n) {
        return n.id === nodeId;
      }) || sys.nodes[0];

    if (archSvgHost) {
      var svgNodes = Array.from(archSvgHost.querySelectorAll('.arch-node[data-node-id]'));
      svgNodes.forEach(function (el) {
        var match = el.getAttribute('data-node-id') === node.id;
        el.classList.toggle('is-selected', match);
        el.setAttribute('aria-pressed', match ? 'true' : 'false');
      });

      var svgEdges = Array.from(archSvgHost.querySelectorAll('.arch-edge[data-from][data-to]'));
      svgEdges.forEach(function (edge) {
        var from = edge.getAttribute('data-from');
        var to = edge.getAttribute('data-to');
        edge.classList.toggle('is-lit', from === node.id || to === node.id);
      });
    }

    if (archNodePills) {
      var pills = Array.from(archNodePills.querySelectorAll('.arch-node-pill'));
      pills.forEach(function (pill) {
        pill.setAttribute(
          'aria-pressed',
          pill.getAttribute('data-pill-node') === node.id ? 'true' : 'false'
        );
      });
    }

    if (archInspectorNode) archInspectorNode.textContent = node.chip;
    if (archInspectorText) archInspectorText.textContent = node.text;
    if (archInspectorMetric) archInspectorMetric.textContent = node.metric;
  }

  function setArchSystem(systemKey, animate) {
    var sys = SYSTEMS[systemKey] || SYSTEMS['sys-multi-agent'];
    activeSystemKey = systemKey;

    archTabs.forEach(function (tab) {
      var active = tab.getAttribute('data-arch-tab') === systemKey;
      tab.setAttribute('aria-selected', active ? 'true' : 'false');
      tab.setAttribute('tabindex', active ? '0' : '-1');
      if (active && archStagePanel && tab.id) {
        archStagePanel.setAttribute('aria-labelledby', tab.id);
      }
    });

    if (archOrg) archOrg.textContent = sys.org;
    if (archTitle) archTitle.textContent = sys.title;
    if (archSummary) archSummary.textContent = sys.summary;
    if (archCaseBtn) archCaseBtn.setAttribute('data-open-case', sys.caseId);

    if (archKpis) {
      archKpis.innerHTML = sys.kpis
        .map(function (k) {
          return (
            '<div class="metric-stat">' +
            '<div class="metric-stat__val">' +
            escapeHtml(k.val) +
            '</div>' +
            '<div class="metric-stat__label">' +
            escapeHtml(k.label) +
            '</div>' +
            '</div>'
          );
        })
        .join('');
    }

    if (archNodePills) {
      archNodePills.innerHTML = sys.nodes
        .map(function (n, idx) {
          return (
            '<button type="button" class="arch-node-pill" data-pill-node="' +
            escapeHtml(n.id) +
            '" aria-pressed="' +
            (idx === 0 ? 'true' : 'false') +
            '">' +
            escapeHtml(n.pill) +
            '</button>'
          );
        })
        .join('');

      Array.from(archNodePills.querySelectorAll('.arch-node-pill')).forEach(function (pill) {
        pill.addEventListener('click', function () {
          selectArchNode(activeSystemKey, pill.getAttribute('data-pill-node'));
        });
      });
    }

    if (archSvgHost) {
      if (animate && !prefersReducedMotion) {
        archSvgHost.classList.add('is-entering');
      }
      archSvgHost.innerHTML = sys.renderSvg();

      Array.from(archSvgHost.querySelectorAll('.arch-node[data-node-id]')).forEach(function (nodeEl) {
        var nodeId = nodeEl.getAttribute('data-node-id');
        nodeEl.addEventListener('click', function () {
          selectArchNode(activeSystemKey, nodeId);
        });
        nodeEl.addEventListener('keydown', function (e) {
          if (e.key === 'Enter' || e.key === ' ') {
            e.preventDefault();
            selectArchNode(activeSystemKey, nodeId);
          }
        });
      });

      if (animate && !prefersReducedMotion) {
        requestAnimationFrame(function () {
          archSvgHost.classList.remove('is-entering');
        });
      }
    }

    selectArchNode(systemKey, sys.nodes[0].id);
  }

  archTabs.forEach(function (tab) {
    tab.addEventListener('click', function () {
      setArchSystem(tab.getAttribute('data-arch-tab'), true);
    });
  });

  wireTablistArrows(archTabs, function (tab) {
    setArchSystem(tab.getAttribute('data-arch-tab'), true);
  });

  var heroJumpBtns = Array.from(document.querySelectorAll('[data-jump-system]'));
  heroJumpBtns.forEach(function (btn) {
    btn.addEventListener('click', function () {
      var targetSys = btn.getAttribute('data-jump-system');
      if (targetSys && SYSTEMS[targetSys]) {
        setArchSystem(targetSys, true);
      }
      scrollToTarget('systems');
    });
  });

  setArchSystem('sys-multi-agent', false);

  /* -------------------------------------------------------------------------
     8. HAMMER OPTICAL DEPTH REVEAL (class-driven vertical rise, hover-safe)
     ------------------------------------------------------------------------- */
  var revealEls = Array.from(document.querySelectorAll('[data-reveal]'));
  if (!prefersReducedMotion && 'IntersectionObserver' in window && revealEls.length) {
    var belowFold = revealEls.filter(function (el) {
      return el.getBoundingClientRect().top > window.innerHeight * 0.94;
    });
    belowFold.forEach(function (el) {
      el.classList.add('is-reveal-pending');
    });
    var revealObserver = new IntersectionObserver(
      function (entries) {
        entries.forEach(function (entry) {
          if (!entry.isIntersecting) return;
          var el = entry.target;
          var delay = Number(el.getAttribute('data-reveal')) || 0;
          el.style.transition =
            'opacity var(--t-reveal) var(--ease-out-expo) ' +
            delay +
            'ms, transform var(--t-reveal) var(--ease-out-expo) ' +
            delay +
            'ms';
          requestAnimationFrame(function () {
            el.classList.remove('is-reveal-pending');
            el.classList.add('is-revealed');
          });
          setTimeout(function () {
            el.style.transition = '';
          }, delay + 1100);
          revealObserver.unobserve(el);
        });
      },
      { threshold: 0.14, rootMargin: '0px 0px -8% 0px' }
    );
    belowFold.forEach(function (el) {
      revealObserver.observe(el);
    });
  } else {
    revealEls.forEach(function (el) {
      el.classList.remove('is-reveal-pending');
      el.classList.add('is-revealed');
    });
  }

  /* -------------------------------------------------------------------------
     9. CASE READER DRAWER (<dialog id="case-drawer">)
     ------------------------------------------------------------------------- */
  var caseDialog = document.getElementById('case-drawer');
  var drawerBreadcrumb = document.getElementById('drawer-breadcrumb');
  var drawerContent = document.getElementById('drawer-content');
  var prevCaseBtn = document.getElementById('drawer-prev');
  var nextCaseBtn = document.getElementById('drawer-next');
  var closeCaseBtn = document.getElementById('drawer-close');
  var contactDialog = document.getElementById('contact-modal');
  var currentCaseId = null;
  var lastTriggerEl = null;

  function syncBodyLock() {
    var anyOpen =
      (caseDialog && caseDialog.open) || (contactDialog && contactDialog.open);
    document.body.classList.toggle('scroll-locked', Boolean(anyOpen));
  }

  function renderCaseDrawer(caseId) {
    var data = CASES[caseId];
    if (!data || !drawerContent) return;
    currentCaseId = caseId;
    if (drawerBreadcrumb) drawerBreadcrumb.textContent = data.breadcrumb;

    var metricsHtml = data.metrics
      .map(function (m) {
        return (
          '<div class="metric-stat">' +
          '<div class="metric-stat__val">' +
          escapeHtml(m.value) +
          '</div>' +
          '<div class="metric-stat__label">' +
          escapeHtml(m.label) +
          '</div>' +
          '</div>'
        );
      })
      .join('');

    var subnavHtml =
      data.sections.length > 1
        ? '<nav class="drawer-subnav" aria-label="Chapter sections">' +
          data.sections
            .map(function (s) {
              return (
                '<a class="drawer-jump-pill" href="#' +
                escapeHtml(s.id) +
                '">' +
                escapeHtml(s.nav) +
                '</a>'
              );
            })
            .join('') +
          '</nav>'
        : '';

    var sectionsHtml = data.sections
      .map(function (s) {
        return (
          '<section class="drawer-section" id="' +
          escapeHtml(s.id) +
          '">' +
          '<div class="drawer-section__index">' +
          escapeHtml(s.index) +
          '</div>' +
          '<h3 class="drawer-section__title">' +
          escapeHtml(s.title) +
          '</h3>' +
          '<p class="drawer-section__copy">' +
          escapeHtml(s.copy) +
          '</p>' +
          '</section>'
        );
      })
      .join('');

    var linksHtml = data.links.length
      ? '<section class="drawer-section">' +
        '<div class="drawer-section__index">PUBLIC LINKS &amp; ARTIFACTS</div>' +
        '<ul class="drawer-links-list">' +
        data.links
          .map(function (l) {
            return (
              '<li><a class="drawer-ext-link" href="' +
              escapeHtml(l.url) +
              '" target="_blank" rel="noopener noreferrer">' +
              '<span>' +
              escapeHtml(l.label) +
              '</span>' +
              '<span class="chip-tag">' +
              escapeHtml(l.meta) +
              ' ↗</span>' +
              '</a></li>'
            );
          })
          .join('') +
        '</ul></section>'
      : '';

    drawerContent.innerHTML =
      '<h2 class="drawer-title" id="drawer-heading">' +
      escapeHtml(data.title) +
      '</h2>' +
      '<p class="drawer-role-line">' +
      escapeHtml(data.role) +
      '</p>' +
      '<div class="metric-strip">' +
      metricsHtml +
      '</div>' +
      subnavHtml +
      sectionsHtml +
      '<div class="drawer-attribution">' +
      escapeHtml(data.attribution) +
      '</div>' +
      linksHtml;

    if (caseDialog) {
      caseDialog.scrollTop = 0;
    }
  }

  function openCaseDrawer(caseId, triggerEl) {
    if (!caseDialog || !CASES[caseId]) return;
    if (contactDialog && contactDialog.open) {
      contactDialog.close();
    }
    lastTriggerEl = triggerEl || document.activeElement;
    renderCaseDrawer(caseId);
    if (!caseDialog.open) {
      caseDialog.showModal();
    }
    syncBodyLock();
    if (history.replaceState) {
      history.replaceState(null, '', '#' + caseId);
    }
    if (closeCaseBtn) {
      closeCaseBtn.focus();
    }
  }

  function closeCaseDrawer() {
    if (caseDialog && caseDialog.open) {
      caseDialog.close();
    }
  }

  if (caseDialog) {
    caseDialog.addEventListener('close', function () {
      syncBodyLock();
      if (history.replaceState && window.location.hash.indexOf('#case-') === 0) {
        history.replaceState(null, '', window.location.pathname + window.location.search);
      }
      if (lastTriggerEl && typeof lastTriggerEl.focus === 'function') {
        lastTriggerEl.focus();
      }
    });

    caseDialog.addEventListener('click', function (e) {
      if (e.target === caseDialog) {
        closeCaseDrawer();
      }
    });
  }

  if (closeCaseBtn) closeCaseBtn.addEventListener('click', closeCaseDrawer);

  if (prevCaseBtn) {
    prevCaseBtn.addEventListener('click', function () {
      var idx = CASE_ORDER.indexOf(currentCaseId);
      var prevIdx = (idx - 1 + CASE_ORDER.length) % CASE_ORDER.length;
      renderCaseDrawer(CASE_ORDER[prevIdx]);
      if (history.replaceState) {
        history.replaceState(null, '', '#' + CASE_ORDER[prevIdx]);
      }
    });
  }

  if (nextCaseBtn) {
    nextCaseBtn.addEventListener('click', function () {
      var idx = CASE_ORDER.indexOf(currentCaseId);
      var nextIdx = (idx + 1) % CASE_ORDER.length;
      renderCaseDrawer(CASE_ORDER[nextIdx]);
      if (history.replaceState) {
        history.replaceState(null, '', '#' + CASE_ORDER[nextIdx]);
      }
    });
  }

  document.addEventListener('click', function (e) {
    var btn = e.target.closest('[data-open-case]');
    if (!btn) return;
    var caseId = btn.getAttribute('data-open-case');
    if (CASES[caseId]) {
      openCaseDrawer(caseId, btn);
    }
  });

  /* -------------------------------------------------------------------------
     10. CONTACT & RESUME TRACK MODAL (<dialog id="contact-modal">)
     ------------------------------------------------------------------------- */
  var contactCloseBtn = document.getElementById('contact-close');
  var modalTracksDetails = document.getElementById('modal-tracks-details');
  var trackBtns = Array.from(document.querySelectorAll('[data-resume-track]'));
  var trackTitleEl = document.getElementById('track-preview-title');
  var trackSummaryEl = document.getElementById('track-preview-summary');
  var trackHighlightsEl = document.getElementById('track-preview-highlights');
  var trackMailtoEl = document.getElementById('track-request-mailto');

  function selectResumeTrack(trackKey) {
    var t = RESUME_TRACKS[trackKey] || RESUME_TRACKS['frontier-ai'];
    trackBtns.forEach(function (b) {
      b.setAttribute(
        'aria-pressed',
        b.getAttribute('data-resume-track') === trackKey ? 'true' : 'false'
      );
    });
    if (trackTitleEl) trackTitleEl.textContent = t.title;
    if (trackSummaryEl) trackSummaryEl.textContent = t.summary;
    if (trackHighlightsEl) {
      trackHighlightsEl.innerHTML = t.highlights
        .map(function (item) {
          return '<li>' + escapeHtml(item) + '</li>';
        })
        .join('');
    }
    if (trackMailtoEl) {
      trackMailtoEl.href =
        'mailto:roberthull456@gmail.com?subject=' + encodeURIComponent(t.subject);
    }
  }

  trackBtns.forEach(function (btn) {
    btn.addEventListener('click', function () {
      selectResumeTrack(btn.getAttribute('data-resume-track'));
    });
  });
  selectResumeTrack('frontier-ai');

  function openContactModal(triggerEl, focusTrack, expandTracks) {
    if (!contactDialog) return;
    if (caseDialog && caseDialog.open) {
      caseDialog.close();
    }
    lastTriggerEl = triggerEl || document.activeElement;
    if (focusTrack && RESUME_TRACKS[focusTrack]) {
      selectResumeTrack(focusTrack);
    }
    if (modalTracksDetails && expandTracks) {
      modalTracksDetails.open = true;
    }
    if (!contactDialog.open) {
      contactDialog.showModal();
    }
    syncBodyLock();
    if (expandTracks && focusTrack) {
      var btn = document.querySelector('[data-resume-track="' + focusTrack + '"]');
      if (btn) btn.focus();
    } else if (contactCloseBtn) {
      contactCloseBtn.focus();
    }
  }

  Array.from(document.querySelectorAll('[data-open-contact]')).forEach(function (btn) {
    btn.addEventListener('click', function () {
      var track = btn.getAttribute('data-open-contact') || 'frontier-ai';
      var expand = btn.getAttribute('data-expand-tracks') === 'true';
      openContactModal(btn, track, expand);
    });
  });

  if (contactDialog) {
    contactDialog.addEventListener('close', function () {
      syncBodyLock();
      if (lastTriggerEl && typeof lastTriggerEl.focus === 'function') {
        lastTriggerEl.focus();
      }
    });
    contactDialog.addEventListener('click', function (e) {
      if (e.target === contactDialog) {
        contactDialog.close();
      }
    });
  }

  if (contactCloseBtn) {
    contactCloseBtn.addEventListener('click', function () {
      if (contactDialog && contactDialog.open) contactDialog.close();
    });
  }

  // Copy email buttons
  Array.from(document.querySelectorAll('[data-copy-email]')).forEach(function (btn) {
    btn.addEventListener('click', function () {
      var email = 'roberthull456@gmail.com';
      var feedbackId = btn.getAttribute('data-copy-email');
      var feedbackEl = feedbackId ? document.getElementById(feedbackId) : null;
      var origLabel = btn.textContent;

      function showCopied() {
        btn.textContent = 'Copied';
        if (feedbackEl) {
          feedbackEl.textContent = 'COPIED ROBERTHULL456@GMAIL.COM TO CLIPBOARD';
        }
        setTimeout(function () {
          btn.textContent = origLabel;
          if (feedbackEl) feedbackEl.textContent = '';
        }, 2400);
      }

      if (navigator.clipboard && navigator.clipboard.writeText) {
        navigator.clipboard.writeText(email).then(showCopied).catch(showCopied);
      } else {
        showCopied();
      }
    });
  });

  /* -------------------------------------------------------------------------
     11. UNIFIED EVAL SCORECARD (#evals)
     ------------------------------------------------------------------------- */
  function wireExpandables(triggerSelector, toggleAllBtnId, expandLabel, collapseLabel) {
    var triggers = Array.from(document.querySelectorAll(triggerSelector));
    var toggleAllBtn = toggleAllBtnId ? document.getElementById(toggleAllBtnId) : null;

    function updateToggleAllText() {
      if (!toggleAllBtn) return;
      var visibleTriggers = triggers.filter(function (t) {
        var parent = t.closest('li');
        return !parent || !parent.hidden;
      });
      var allOpen =
        visibleTriggers.length > 0 &&
        visibleTriggers.every(function (t) {
          return t.getAttribute('aria-expanded') === 'true';
        });
      toggleAllBtn.textContent = allOpen ? collapseLabel : expandLabel;
      toggleAllBtn.dataset.state = allOpen ? 'open' : 'closed';
    }

    triggers.forEach(function (btn) {
      btn.addEventListener('click', function () {
        var panelId = btn.getAttribute('aria-controls');
        var panel = panelId ? document.getElementById(panelId) : null;
        var nextOpen = btn.getAttribute('aria-expanded') !== 'true';
        btn.setAttribute('aria-expanded', nextOpen ? 'true' : 'false');
        if (panel) panel.hidden = !nextOpen;
        updateToggleAllText();
      });
    });

    if (toggleAllBtn) {
      toggleAllBtn.addEventListener('click', function () {
        var expand = toggleAllBtn.dataset.state !== 'open';
        triggers.forEach(function (btn) {
          var parent = btn.closest('li');
          if (parent && parent.hidden) return;
          var panelId = btn.getAttribute('aria-controls');
          var panel = panelId ? document.getElementById(panelId) : null;
          btn.setAttribute('aria-expanded', expand ? 'true' : 'false');
          if (panel) panel.hidden = !expand;
        });
        updateToggleAllText();
      });
    }

    return updateToggleAllText;
  }

  wireExpandables('.eval-trigger', 'evals-toggle-all', 'Expand all traces', 'Collapse all traces');

  /* -------------------------------------------------------------------------
     12. DEEP-LINK HASH & QUERY PARAMS
     ------------------------------------------------------------------------- */
  var initialHash = window.location.hash.replace(/^#/, '');
  if (CASES[initialHash]) {
    openCaseDrawer(initialHash, null);
  }

  var params = new URLSearchParams(window.location.search);
  var sysParam = params.get('system');
  if (sysParam && SYSTEMS[sysParam]) setArchSystem(sysParam, false);
  var lens = params.get('lens');
  if (lens && RESUME_TRACKS[lens]) selectResumeTrack(lens);
})();
