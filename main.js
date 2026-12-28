(() => {
  const tabs = document.querySelectorAll(".menu-tab");
  const panels = document.querySelectorAll(".menu-panel");
  tabs.forEach(tab => {
    tab.addEventListener("click", () => {
      const target = tab.getAttribute("data-tab");
      tabs.forEach(t => {
        t.classList.toggle("active", t === tab);
        t.setAttribute("aria-selected", t === tab ? "true" : "false");
      });
      panels.forEach(p => {
        p.classList.toggle("active", p.id === "tab-" + target);
      });
    });
  });

  const ticketFields = {
    pan: document.getElementById("ticket-pan"),
    aderezo: document.getElementById("ticket-aderezo"),
    extra: document.getElementById("ticket-extra")
  };

  document.querySelectorAll(".choice-pills").forEach(group => {
    const key = group.getAttribute("data-group");
    const buttons = group.querySelectorAll(".choice-pill");
    buttons.forEach(btn => {
      btn.addEventListener("click", () => {
        buttons.forEach(b => b.classList.remove("active"));
        btn.classList.add("active");
        if (ticketFields[key]) {
          ticketFields[key].textContent = btn.getAttribute("data-value") || btn.textContent;
        }
      });
    });
  });
})();
