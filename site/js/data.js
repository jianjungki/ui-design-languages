(function (root) {
  "use strict";

  const languages = [
    {
      id: "apple-hig", index: "01", name: "Apple HIG", short: "Human Interface Guidelines",
      kicker: "Quiet by design.", title: "Lightness, in balance.",
      sentence: "Calm surfaces, confident type, and chrome that floats only where it helps.",
      tags: ["Spatial calm", "Floating chrome", "Semantic color"],
      when: "Native-feeling collections, reading, photos, personal tools on Apple platforms.",
      specs: [
        ["Geometry", "Nested curves", "16–34px"],
        ["Material", "Clear control layer", "Glass + rim"],
        ["Color", "One clear accent", "Semantic roles"],
        ["Motion", "Soft & direct", "220ms"]
      ],
      traits: ["Hierarchy before decoration", "Controls sit apart from content", "Nested, concentric radii", "Short, settled motion"],
      avoid: ["Glass on body text", "Make every card float", "Invent native Apple APIs"],
      palette: [
        ["Canvas", "var(--apple-canvas)"], ["Ink", "var(--apple-ink)"],
        ["Accent", "var(--apple-accent)"], ["Surface", "var(--apple-surface)"]
      ],
      source: "https://developer.apple.com/design/human-interface-guidelines/layout",
      file: "apple-hig.md"
    },
    {
      id: "material-3", index: "02", name: "Material 3", short: "Google Material 3",
      kicker: "Color with purpose.", title: "A little more alive.",
      sentence: "Tonal roles give every surface a job. Expressive shapes add rhythm without noise.",
      tags: ["Tonal roles", "Adaptive shape", "Friendly clarity"],
      when: "Expressive, systematic products for consumer and cross-platform experiences.",
      specs: [
        ["Geometry", "Shape as expression", "12–32px"],
        ["Color", "Role first", "Tonal sets"],
        ["Layout", "Space-aware panes", "3 window classes"],
        ["Motion", "Continuity", "280ms"]
      ],
      traits: ["Tonal surfaces carry meaning", "Shape scale has a rhythm", "One unmistakable primary action", "Adaptive layout, not a squeeze"],
      avoid: ["Purple as a whole personality", "A pill around everything", "Pale text on bright containers"],
      palette: [
        ["Primary", "var(--m3-primary-container)"], ["Coral", "var(--m3-secondary-container)"],
        ["Mint", "var(--m3-tertiary-container)"], ["Surface", "var(--m3-surface-container)"]
      ],
      source: "https://m3.material.io/foundations/layout/canonical-examples/overview",
      file: "material-3.md"
    },
    {
      id: "fluent-2", index: "03", name: "Fluent 2", short: "Microsoft Fluent 2",
      kicker: "Focused, not sterile.", title: "The calmest place to work.",
      sentence: "Familiar desktop structure, layered surfaces, and just enough atmosphere.",
      tags: ["Crisp hierarchy", "Layered depth", "Acrylic restraint"],
      when: "Windows-first productivity, communication, file and document work.",
      specs: [
        ["Geometry", "Crisp & composed", "6–14px"],
        ["Spacing", "A precise rhythm", "4px base"],
        ["Material", "Quiet atmosphere", "Light acrylic"],
        ["Motion", "Quick & grounded", "180ms"]
      ],
      traits: ["Stable app shell and navigation", "Layered surfaces explain structure", "Acrylic belongs to chrome", "Fewer lines through whitespace"],
      avoid: ["Acrylic across every panel", "Office ribbon nostalgia", "Gray everything without hierarchy"],
      palette: [
        ["Canvas", "var(--fluent-canvas)"], ["Layer", "var(--fluent-layer)"],
        ["Accent", "var(--fluent-accent)"], ["Stroke", "var(--fluent-stroke)"]
      ],
      source: "https://fluent2.microsoft.design/layout",
      file: "fluent-2.md"
    },
    {
      id: "carbon", index: "04", name: "Carbon", short: "IBM Carbon",
      kicker: "Clarity at full resolution.", title: "Every line earns its place.",
      sentence: "Unapologetically square. Relentlessly aligned. Built for data you can trust.",
      tags: ["Zero-radius rigor", "Data density", "Grid discipline"],
      when: "Observability, infrastructure, finance operations, complex consoles.",
      specs: [
        ["Geometry", "Deliberately square", "0px"],
        ["Spacing", "Compact by scale", "2–160px"],
        ["Grid", "Structure first", "2x Grid"],
        ["Color", "Meaning only", "Neutral + signal"]
      ],
      traits: ["Square controls and data surfaces", "Left edges line up across the page", "Numbers use fixed-width digits", "Signal color means something"],
      avoid: ["Rounded “Carbon” cards", "Dim gray on gray", "Decorative gradients in a table"],
      palette: [
        ["Canvas", "var(--carbon-canvas)"], ["Ink", "var(--carbon-ink)"],
        ["Action", "var(--carbon-action)"], ["OK", "var(--carbon-ok-bg)"]
      ],
      source: "https://carbondesignsystem.com/building-blocks/foundations/spacing/overview",
      file: "carbon.md"
    },
    {
      id: "atlassian", index: "05", name: "Atlassian", short: "Atlassian Design",
      kicker: "Work, in motion.", title: "Everyone sees what comes next.",
      sentence: "A clear rail, legible work, and status that speaks before you click.",
      tags: ["Open-sidebar clarity", "Work objects", "Status badges"],
      when: "Project management, issue tracking, service queues, collaboration.",
      specs: [
        ["Geometry", "Soft, not bubbly", "6–14px"],
        ["Spacing", "A shared rhythm", "8px base"],
        ["Structure", "Navigation first", "Rail + board"],
        ["Status", "Color plus meaning", "Text badges"]
      ],
      traits: ["Sidebar selection is unmistakable", "Cards own their key metadata", "Status is a labeled token", "Space keeps work scannable"],
      avoid: ["A pastel Kanban cliché", "Color-only status", "A cluttered stack of tags"],
      palette: [
        ["Workspace", "var(--atlas-surface)"], ["Nav", "var(--atlas-nav)"],
        ["Selected", "var(--atlas-accent-soft)"], ["Accent", "var(--atlas-accent)"]
      ],
      source: "https://atlassian.design/foundations/spacing/",
      file: "atlassian.md"
    },
    {
      id: "ant-design", index: "06", name: "Ant Design", short: "Ant Design",
      kicker: "From filter to decision.", title: "Serious tools, without the friction.",
      sentence: "Familiar patterns for finding, comparing, and acting on business data.",
      tags: ["Data tables", "Form conventions", "Direct feedback"],
      when: "SaaS admin consoles, CRM, ERP, internal tools, CRUD workflows.",
      specs: [
        ["Geometry", "Precise, approachable", "6–10px"],
        ["Spacing", "8px grid unit", "24 columns"],
        ["Controls", "Clear next action", "Primary / default"],
        ["Feedback", "Immediate & specific", "Inline states"]
      ],
      traits: ["Filter panel guides the search", "Table makes comparison easy", "Primary and secondary actions separate", "Feedback appears where the action happens"],
      avoid: ["Official-looking default blue everywhere", "Cram all columns on mobile", "Modals for every task"],
      palette: [
        ["Canvas", "var(--ant-canvas)"], ["Surface", "var(--ant-surface)"],
        ["Primary", "var(--ant-primary)"], ["Subtle", "var(--ant-primary-soft)"]
      ],
      source: "https://ant.design/docs/spec/layout/",
      file: "ant-design.md"
    }
  ];

  const catalog = {
    apple: {
      title: "Secluded shores", eyebrow: "JOURNAL / COLLECTION 08", caption: "Quiet places, kept close.",
      body: "A small field journal for the places that stay with you. Saved by hand, sorted with care, and always within reach.",
      number: "12", unit: "saved places", note: "Collected slowly", action: "Add a place"
    },
    material: {
      title: "Good things are growing", eyebrow: "My garden", caption: "Good evening, Jordan",
      body: "Small, consistent care adds up. See what's thriving and what would like a little attention today.",
      number: "7", unit: "day growing streak", action: "Log today's care"
    },
    fluent: {
      title: "Bring the week into focus.", eyebrow: "Your workspace", caption: "Monday, October 12",
      body: "A quiet, structured workspace for the work that matters today, with everything else a glance away.",
      action: "Focus session"
    },
    carbon: {
      title: "Service overview", eyebrow: "Operations / US South", caption: "Last updated 16:42",
      body: "One source of truth for system health, critical incidents, and the trends that explain them.",
      action: "Create report"
    },
    atlassian: {
      title: "Website launch", eyebrow: "Projects / Website launch", caption: "Sprint 14",
      body: "A shared view of the small pieces that make a launch happen.",
      action: "Create work item"
    },
    ant: {
      title: "Customer directory", eyebrow: "Workspace / Customers", caption: "All customers",
      body: "Find an account, understand its health, and take the next step without leaving the page.",
      action: "New customer"
    }
  };

  const api = { languages, catalog };
  if (typeof module !== "undefined" && module.exports) module.exports = api;
  if (root) root.UIDesignData = api;
})(typeof window !== "undefined" ? window : null);
