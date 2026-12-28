(() => {
  const a = document.getElementById("daily-a");
  const b = document.getElementById("daily-b");
  const c = document.getElementById("daily-c");
  if (!a || !b || !c) return;
  const sets = [
    ["Salmoncito. Cebollín.", "Jalapeño.", "Macha."],
    ["Everything. Ajonjolí.", "Café.", "Matcha."],
    ["Pavo. Fresa.", "Bagel.", "Terraza."],
    ["Ahuevito. Natural.", "Llevar.", "Domicilio."]
  ];
  let i = 0;
  setInterval(() => {
    i = (i + 1) % sets.length;
    a.textContent = sets[i][0];
    b.textContent = sets[i][1];
    c.textContent = sets[i][2];
  }, 2400);
})();
