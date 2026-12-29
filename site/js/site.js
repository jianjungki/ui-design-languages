(function () {
  "use strict";

  const data = window.UIDesignData;
  const $ = (selector, scope = document) => scope.querySelector(selector);
  const $$ = (selector, scope = document) => Array.from(scope.querySelectorAll(selector));
  const state = { language: "apple-hig", theme: "light", appleCount: 12, m3Count: 7 };
  const ids = data.languages.map((language) => language.id);
  const announce = $("#demo-announcement");

  function say(message) {
    if (!announce) return;
    announce.textContent = "";
    window.setTimeout(() => { announce.textContent = message; }, 30);
  }

  function setTheme(theme, persist = true) {
    state.theme = theme;
    document.documentElement.dataset.theme = theme;
    const button = $("#theme-toggle");
    const label = button.querySelector(".theme-label");
    button.setAttribute("aria-label", theme === "dark" ? "Switch to light color scheme" : "Switch to dark color scheme");
    label.textContent = theme === "dark" ? "Bring back the light" : "Dim the lights";
    $(".theme-dot").style.background = theme === "dark" ? "#ddf59a" : "";
    if (persist) {
      try { localStorage.setItem("ui-field-guide-theme", theme); } catch (error) { /* storage may be blocked */ }
    }
  }

  function renderNotes(language) {
    const set = (name, text) => { const node = $(`[data-meta-${name}]`); if (node) node.textContent = text; };
    set("kicker", language.kicker);
    set("name", language.name);
    set("short", language.short);
    set("index", language.index);
    set("title", language.title);
    set("sentence", language.sentence);
    set("when", language.when);
    set("avoid", language.avoid.join(" · "));
    set("tags", "");
    $("[data-meta-tags]").replaceChildren(...language.tags.map((tag) => {
      const span = document.createElement("span");
      span.textContent = tag;
      return span;
    }));
    $("[data-meta-specs]").replaceChildren(...language.specs.map(([label, value, note]) => {
      const div = document.createElement("div");
      const dt = document.createElement("dt"); dt.textContent = label;
      const dd = document.createElement("dd"); dd.textContent = value;
      const small = document.createElement("small"); small.textContent = note; dd.append(small);
      div.append(dt, dd);
      return div;
    }));
    $("[data-meta-traits]").replaceChildren(...language.traits.map((trait) => {
      const li = document.createElement("li"); li.textContent = trait;
      return li;
    }));
    $("[data-meta-palette]").replaceChildren(...language.palette.map(([name, color]) => {
      const swatch = document.createElement("div"); swatch.className = "palette-swatch";
      const chip = document.createElement("i"); chip.style.background = color; chip.setAttribute("aria-hidden", "true");
      const label = document.createElement("span"); label.textContent = name;
      swatch.append(chip, label);
      return swatch;
    }));
    const source = $("[data-meta-source]");
    source.href = language.source;
    source.firstChild.textContent = `Primary source — ${language.short} `;
    $(".guide-stage").dataset.language = language.id;
  }

  function selectLanguage(id, options = {}) {
    if (!ids.includes(id)) id = ids[0];
    state.language = id;
    const language = data.languages.find((item) => item.id === id);
    $$(".language-tabs [role=tab]").forEach((tab) => {
      const selected = tab.dataset.language === id;
      tab.setAttribute("aria-selected", String(selected));
      tab.tabIndex = selected ? 0 : -1;
    });
    $$(".demo-panel").forEach((panel) => { panel.hidden = panel.id !== `panel-${id}`; });
    renderNotes(language);
    if (options.focus) $(`#tab-${id}`).focus();
    if (options.persist) {
      const nextHash = `#${id}`;
      if (location.hash === nextHash) {
        // A jump to a language already in the URL does not need another navigation entry.
        return;
      }
      try { history.replaceState(null, "", nextHash); } catch (error) {
        // Some file URLs reject History API writes; changing the fragment keeps the tab refreshable.
        try { location.hash = id; } catch (hashError) { /* nonessential URL persistence */ }
      }
    }
  }

  function showResult(button) {
    $$(".brief-option").forEach((option) => option.setAttribute("aria-pressed", String(option === button)));
    const brief = button.dataset.brief;
    const chosen = {
      roomy: ["apple-hig", "Material 3", "A calm content stage first; Material 3 is the more expressive alternative."],
      desktop: ["fluent-2", "Apple HIG", "Layered desktop structure first; HIG is the calmer, content-led alternative."],
      data: ["carbon", "Ant Design", "Dense, grid-led decisions first; Ant Design is the friendlier SaaS alternative."]
    }[brief];
    const language = data.languages.find((item) => item.id === chosen[0]);
    $("[data-brief-result]").textContent = `${language.name} · or ${chosen[1]}`;
    $("[data-brief-reason]").textContent = chosen[2];
    $("[data-brief-jump]").dataset.targetLanguage = language.id;
  }

  function persistSession() {
    try {
      sessionStorage.setItem("ui-field-guide-session", JSON.stringify({
        appleAdded: state.appleCount > 12,
        m3Watered: state.m3Count > 7
      }));
    } catch (error) { /* optional local state */ }
  }

  function initializeGuide() {
    $$(".brief-option").forEach((button) => button.addEventListener("click", () => showResult(button)));
    $("[data-brief-jump]").addEventListener("click", (event) => {
      const target = event.currentTarget;
      selectLanguage(target.dataset.targetLanguage || "apple-hig", { persist: true });
      $("#field-guide").scrollIntoView({ behavior: window.matchMedia("(prefers-reduced-motion: reduce)").matches ? "auto" : "smooth", block: "start" });
      window.setTimeout(() => $(`#tab-${state.language}`).focus({ preventScroll: true }), 50);
    });

    const tabs = $$(".language-tabs [role=tab]");
    tabs.forEach((tab) => {
      tab.addEventListener("click", () => selectLanguage(tab.dataset.language, { persist: true }));
      tab.addEventListener("keydown", (event) => {
        const current = tabs.indexOf(tab);
        let next = current;
        if (event.key === "ArrowRight") next = (current + 1) % tabs.length;
        else if (event.key === "ArrowLeft") next = (current - 1 + tabs.length) % tabs.length;
        else if (event.key === "Home") next = 0;
        else if (event.key === "End") next = tabs.length - 1;
        else return;
        event.preventDefault();
        selectLanguage(tabs[next].dataset.language, { focus: true, persist: true });
      });
    });

    try {
      const queryTheme = window.matchMedia("(prefers-color-scheme: dark)").matches ? "dark" : "light";
      let storedTheme = null;
      try { storedTheme = localStorage.getItem("ui-field-guide-theme"); } catch (error) { /* storage disabled */ }
      setTheme(storedTheme || queryTheme, false);
      const session = JSON.parse(sessionStorage.getItem("ui-field-guide-session") || "{}");
      if (session.appleAdded) addApplePlace(false);
      if (session.m3Watered) waterGarden(false);
    } catch (error) { setTheme("light", false); }
    $("#theme-toggle").addEventListener("click", () => setTheme(state.theme === "dark" ? "light" : "dark"));
    selectLanguage(location.hash.slice(1), {});
    window.addEventListener("hashchange", () => {
      const candidate = location.hash.slice(1);
      if (ids.includes(candidate) && candidate !== state.language) selectLanguage(candidate, {});
    });

    const install = $("#copy-install");
    if (install) {
      const command = $(".install-card code").textContent;
      install.addEventListener("click", async () => {
        const status = $("#copy-status");
        try {
          if (navigator.clipboard && window.isSecureContext) await navigator.clipboard.writeText(command);
          else {
            const area = document.createElement("textarea");
            area.value = command; area.style.position = "fixed"; area.style.opacity = "0";
            document.body.append(area); area.select();
            if (!document.execCommand("copy")) throw new Error("copy failed");
            area.remove();
          }
          status.textContent = "Copied. Paste it into your terminal.";
        } catch (error) { status.textContent = "Select the commands above and copy them manually."; }
      });
    }
  }

  const baseCount = 12;
  function addApplePlace(save = true) {
    state.appleCount += 1;
    $("[data-apple-count]").textContent = String(state.appleCount);
    const place = document.createElement("article");
    place.className = "apple-note"; place.dataset.appleKind = "coast"; place.dataset.new = String(state.appleCount);
    place.innerHTML = '<div class="note-art note-tide" aria-hidden="true"><span></span></div><div><small>NEW · COAST</small><strong>New shoreline</strong><p>Saved to your journal</p></div>';
    $(".apple-notes").insertBefore(place, $("[data-apple-empty]"));
    const all = $('[data-apple-filter="all"]');
    $$("[data-apple-filter]").forEach((button) => button.setAttribute("aria-pressed", String(button === all)));
    $$(".apple-note").forEach((note) => { note.hidden = false; });
    $("[data-apple-empty]").hidden = true;
    say(`Place saved. ${state.appleCount} places in your journal.`);
    if (save) persistSession();
  }
  function initApple() {
    $("[data-apple-add]").addEventListener("click", () => addApplePlace());
    $$("[data-apple-filter]").forEach((button) => button.addEventListener("click", () => {
      const filter = button.dataset.appleFilter;
      $$("[data-apple-filter]").forEach((current) => current.setAttribute("aria-pressed", String(current === button)));
      let visible = 0;
      $$(".apple-note").forEach((note) => {
        note.hidden = filter !== "all" && note.dataset.appleKind !== filter;
        if (!note.hidden) visible += 1;
      });
      $("[data-apple-empty]").hidden = visible !== 0;
      say(filter === "all" ? "Showing all notes." : `${visible} notes with ${filter} views.`);
    }));
  }

  function waterGarden(save = true) {
    if ($("[data-m3-water]").disabled) return;
    state.m3Count += 1;
    $("[data-m3-water]").disabled = true;
    $("[data-m3-water]").innerHTML = '<span aria-hidden="true">✓</span> Care logged for today';
    $("[data-m3-water]").style.opacity = "0.86";
    const streak = $(".m3-streak-mark");
    streak.textContent = String(state.m3Count);
    $(".m3-streak strong").textContent = "A full week of care. Your garden noticed.";
    $(".m3-streak p").textContent = "Seven days, one small ritual at a time.";
    $$(".m3-dots i").forEach((dot) => { dot.style.background = "var(--m3-tertiary-container)"; });
    say(`Care logged. Your growing streak is now ${state.m3Count} days.`);
    if (save) persistSession();
  }
  function initMaterial() {
    $("[data-m3-water]").addEventListener("click", () => waterGarden());
    $$("[data-m3-filter]").forEach((button) => button.addEventListener("click", () => {
      const filter = button.dataset.m3Filter;
      $$("[data-m3-filter]").forEach((current) => current.setAttribute("aria-pressed", String(current === button)));
      let shown = 0;
      $$(".m3-plant").forEach((plant) => {
        plant.hidden = filter !== "all" && plant.dataset.m3Kind !== filter;
        if (!plant.hidden) shown += 1;
      });
      $("[data-m3-empty]").hidden = shown !== 0;
      say(filter === "all" ? "All four plants in your garden." : `${shown} plants match this filter.`);
    }));
  }

  let fluentTimer = null;
  function initFluent() {
    const tasks = $$(".fluent-task");
    const update = () => {
      const done = tasks.filter((task) => task.classList.contains("is-done")).length;
      $("[data-fluent-done]").textContent = String(done);
      $("[data-fluent-progress-label]").textContent = done === tasks.length ? "All done. The day is yours." : `${tasks.length - done} left to make a good day`;
      $(".fluent-ring").style.background = `conic-gradient(var(--fluent-accent) 0 ${done / tasks.length * 100}%, var(--fluent-stroke) 0)`;
      $(".fluent-ring").setAttribute("aria-label", `${done} of ${tasks.length} tasks complete`);
    };
    tasks.forEach((task) => {
      task.querySelector("[role=checkbox]").addEventListener("click", (event) => {
        const checkbox = event.currentTarget;
        const checked = checkbox.getAttribute("aria-checked") !== "true";
        checkbox.setAttribute("aria-checked", String(checked));
        task.classList.toggle("is-done", checked);
        update();
        say(`${task.querySelector("strong").textContent} marked ${checked ? "done" : "not done"}.`);
      });
    });
    $("[data-fluent-start]").addEventListener("click", (event) => {
      const button = event.currentTarget;
      const originalLabel = button.dataset.idleLabel || button.innerHTML;
      button.dataset.idleLabel = originalLabel;
      if (button.dataset.running === "true") {
        window.clearInterval(fluentTimer);
        button.dataset.running = "false";
        button.innerHTML = originalLabel;
        say("Focus session stopped. You can start again whenever you are ready.");
        return;
      }
      button.dataset.running = "true";
      let seconds = 25 * 60;
      const tick = () => {
        const minutes = String(Math.floor(seconds / 60)).padStart(2, "0");
        const remaining = String(seconds % 60).padStart(2, "0");
        button.innerHTML = `Stop focus · <span aria-hidden="true">${minutes}:${remaining}</span>`;
        button.style.fontVariantNumeric = "tabular-nums";
        if (seconds === 0) {
          window.clearInterval(fluentTimer);
          button.dataset.running = "false";
          button.innerHTML = originalLabel;
          say("Focus session complete. Take a moment to reset.");
          return;
        }
        seconds -= 1;
      };
      tick();
      say("Focus session started for 25 minutes. Press the button again to stop.");
      fluentTimer = window.setInterval(tick, 1000);
    });
    $("[data-fluent-search]").addEventListener("input", (event) => {
      const query = event.target.value.trim().toLowerCase();
      tasks.forEach((task) => { task.hidden = query !== "" && !task.textContent.toLowerCase().includes(query); });
    });
  }

  function initCarbon() {
    const rows = $$("[data-carbon-row]");
    $("[data-carbon-refresh]").addEventListener("click", (event) => {
      const button = event.currentTarget;
      button.disabled = true;
      button.textContent = "↻ Refreshing…";
      window.setTimeout(() => {
        button.disabled = false;
        button.textContent = "↻ Refresh";
        say("Metrics refreshed just now. Checkout still needs attention.");
      }, 420);
    });
    $("[data-carbon-attention]").addEventListener("click", () => {
      $('[data-carbon-filter="attention"]').click();
      const checkout = $('[data-carbon-service="Checkout"]');
      checkout.click();
      checkout.scrollIntoView({ block: "nearest", inline: "center", behavior: "auto" });
    });
    $$("[data-carbon-filter]").forEach((button) => button.addEventListener("click", () => {
      const filter = button.dataset.carbonFilter;
      $$("[data-carbon-filter]").forEach((current) => current.setAttribute("aria-pressed", String(current === button)));
      let visible = 0;
      rows.forEach((row) => {
        row.hidden = filter === "attention" && row.dataset.carbonRow !== "attention";
        if (!row.hidden) visible += 1;
      });
      $("[data-carbon-visible]").textContent = String(visible);
      say(filter === "attention" ? "Showing only services that need attention." : "Showing all five services.");
    }));
    $$(".carbon-service").forEach((button) => button.addEventListener("click", () => {
      const name = button.dataset.carbonService;
      $$(".carbon-service").forEach((current) => current.closest("tr").classList.toggle("is-selected", current === button));
      $("[data-carbon-selection]").innerHTML = `<strong>${name}</strong> selected · Runbook: check recent deploys, then inspect the service dashboard.`;
      say(`${name} selected. Runbook ready.`);
    }));
  }

  const statusByColumn = { backlog: "To do", progress: "In progress", review: "In review", done: "Done" };
  function initAtlas() {
    const board = $(".atlas-board");
    board.addEventListener("keydown", (event) => {
      if (event.target !== board || !["ArrowLeft", "ArrowRight", "Home", "End"].includes(event.key)) return;
      event.preventDefault();
      const columnStep = $(".atlas-column", board).getBoundingClientRect().width + 9;
      const behavior = window.matchMedia("(prefers-reduced-motion: reduce)").matches ? "auto" : "smooth";
      if (event.key === "Home") board.scrollTo({ left: 0, behavior });
      else if (event.key === "End") board.scrollTo({ left: board.scrollWidth, behavior });
      else board.scrollBy({ left: columnStep * (event.key === "ArrowRight" ? 1 : -1), behavior });
      say(`${event.key === "Home" || event.key === "End" ? event.key : event.key.replace("Arrow", "")} board position.`);
    });
    function updateCounts() {
      let total = 0;
      $$(".atlas-column").forEach((column) => {
        const count = $$(".atlas-card", column).length;
        $(`[data-atlas-count-col="${column.dataset.atlasColumn}"]`).textContent = String(count);
        total += count;
        $(`[data-atlas-count-col="${column.dataset.atlasColumn}"]`).closest("section").dataset.itemCount = String(count);
      });
      $("[data-atlas-count]").textContent = String(total);
    }
    function updateCard(card) {
      const key = card.dataset.atlasCard;
      const column = card.closest(".atlas-column");
      const done = column.dataset.atlasColumn === "done";
      card.classList.toggle("is-finished", done);
      card.classList.toggle("is-done", done);
      $$(".atlas-card").forEach((current) => current.setAttribute("aria-pressed", String(current === card)));
      const selection = $("[data-atlas-selection]");
      selection.classList.add("is-picked");
      selection.innerHTML = `<span aria-hidden="true">↳</span> <strong>${key}</strong> ${card.querySelector("strong").textContent} · ${statusByColumn[column.dataset.atlasColumn]}`;
    }
    function createCard(column) {
      const ticket = 131 + $$(".atlas-card").length;
      const card = document.createElement("button");
      card.type = "button"; card.className = "atlas-card"; card.dataset.atlasCard = `NVA-${ticket}`;
      card.dataset.atlasOwner = "mine"; card.setAttribute("aria-pressed", "false");
      card.innerHTML = '<span class="atlas-type">✓ TASK</span><strong>New launch task</strong><p>Added by you · ready to scope.</p><footer><span class="atlas-points">1</span><span class="avatar avatar-blue" aria-label="Assigned to you">AM</span></footer>';
      $(".atlas-stack", column).append(card);
      card.addEventListener("click", () => updateCard(card));
      updateCard(card);
      return card;
    }
    $$(".atlas-column").forEach((column) => {
      $("header > button", column).addEventListener("click", () => {
        createCard(column); updateCounts();
        const key = $(".atlas-card:last-child", column).dataset.atlasCard;
        say(`${key} created in ${statusByColumn[column.dataset.atlasColumn]}.`);
      });
    });
    $("[data-atlas-add]").addEventListener("click", () => {
      const column = $('[data-atlas-column="backlog"]');
      createCard(column); updateCounts();
      const card = $(".atlas-card:last-child", column);
      card.scrollIntoView({ block: "nearest", inline: "center" });
      card.focus({ preventScroll: true });
      say(`${card.dataset.atlasCard} created in To do.`);
    });
    $$(".atlas-card").forEach((card) => card.addEventListener("click", () => updateCard(card)));
    $$("[data-atlas-filter]").forEach((button) => button.addEventListener("click", () => {
      const mine = button.dataset.atlasFilter === "mine";
      $$("[data-atlas-filter]").forEach((current) => current.setAttribute("aria-pressed", String(current === button)));
      $$(".atlas-card").forEach((card) => {
        card.hidden = mine && card.dataset.atlasOwner !== "mine";
        if (card.hidden) card.setAttribute("aria-pressed", "false");
      });
      say(mine ? "Showing only work assigned to you." : "Showing all work items.");
    }));
  }

  function initAnt() {
    const search = $("[data-ant-search]");
    const status = $("[data-ant-status]");
    function filterRows() {
      const query = search.value.trim().toLowerCase();
      const statusValue = status.value;
      let count = 0;
      $$("[data-ant-row]").forEach((row) => {
        const matchesText = query === "" || row.dataset.name.toLowerCase().includes(query);
        const matchesStatus = statusValue === "all" || row.dataset.status === statusValue;
        row.hidden = !matchesText || !matchesStatus;
        row.classList.remove("is-selected");
        if (!row.hidden) count += 1;
      });
      $("[data-ant-count]").textContent = String(count);
      $("[data-ant-summary]").textContent = count === 6 ? "Showing 6 of 6 customers" : `Showing ${count} of 6 customers`;
      $("[data-ant-empty]").hidden = count !== 0;
      $(".ant-table").hidden = count === 0;
      $("[data-ant-selected]").innerHTML = '<span aria-hidden="true">◉</span> Select a customer to open a quick view.';
    }
    function reset() {
      search.value = ""; status.value = "all"; filterRows();
      say("Filters cleared. Showing all six customers.");
      search.focus();
    }
    search.addEventListener("input", filterRows);
    status.addEventListener("change", filterRows);
    $("[data-ant-reset]").addEventListener("click", reset);
    $("[data-ant-empty-reset]").addEventListener("click", reset);
    $$(".ant-account").forEach((button) => button.addEventListener("click", () => {
      const row = button.closest("tr");
      const selected = !row.classList.contains("is-selected");
      $$("[data-ant-row]").forEach((current) => current.classList.remove("is-selected"));
      row.classList.toggle("is-selected", selected);
      const selection = $("[data-ant-selected]");
      if (selected) {
        selection.innerHTML = `<span aria-hidden="true">◉</span> Quick view · <strong>${button.dataset.antAccount}</strong>`;
        say(`${button.dataset.antAccount} selected.`);
      } else {
        selection.innerHTML = '<span aria-hidden="true">◉</span> Select a customer to open a quick view.';
      }
    }));
    $("[data-ant-new]").addEventListener("click", () => {
      search.value = "Juniper Works"; status.value = "all"; filterRows();
      const row = $$("[data-ant-row]").find((current) => current.dataset.name.includes("Juniper"));
      if (row) { row.classList.add("is-selected"); $("[data-ant-selected]").innerHTML = '<span aria-hidden="true">◉</span> Quick view · <strong>Juniper Works</strong> · Starter trial · 6 days remaining'; }
      say("Showing the Juniper Works record for you to review.");
    });
  }

  $$("[data-demo-message]").forEach((button) => button.addEventListener("click", () => say(button.dataset.demoMessage)));
  $$(".demo a[href^='#panel-']").forEach((link) => link.addEventListener("click", (event) => {
    event.preventDefault();
    say("This specimen's navigation is illustrative.");
  }));
  document.addEventListener("DOMContentLoaded", () => {
    initializeGuide();
    initApple(); initMaterial(); initFluent(); initCarbon(); initAtlas(); initAnt();
  });
})();
