  const phone = "+242044910515";
  const whatsappBtn = document.getElementById("btnWhatsapp");
  const msg = encodeURIComponent("Bonjour Chic Tacos & Panini ! Je voudrais commander : ");
  whatsappBtn.href = `https://wa.me/${phone}?text=${msg}`;

  document.getElementById("year").textContent = new Date().getFullYear();

  const menuItems = [
    { category:"Tacos", name:"Tacos normal — AVEC FRITE", price:"2500 FCFA", image:"images/tacos 1 .jpg", icon:"🌮" },
    { category:"Tacos", name:"Tacos XL — AVEC FRITE", price:"3500 FCFA", image:"images/tacos 1 .jpg", icon:"🌮" },
    { category:"Bowl", name:"Bowl au tacos", price:"3500 / 4000 FCFA", image:"images/bowl-au-tacos.jpg", icon:"🥣" },
    { category:"Accompagnement", name:"Bombe au fromage", price:"1500 / 2000 FCFA", image:"images/bombe-au-fromage.jpg", icon:"🧀", days:[6] },
    { category:"Panini", name:"Panini", price:"2500 FCFA", image:"images/panini.jpg", icon:"🥪" },
    { category:"Poulet", name:"Poulet crispy", price:"4000 FCFA", image:"images/poulet crispy.jpg", icon:"🍗", days:[2,5] },
    { category:"Salade", name:"Salade poulet", price:"2000 / 2500 FCFA", image:"images/salade poulet.jpeg", icon:"🥗", days:[1] },
    { category:"Salade", name:"Salade crudité", price:"1500 / 2000 FCFA", image:"images/salade crudité.jpg", icon:"🥗", days:[1] },
    { category:"Shawarma", name:"Shawarma", price:"2000 FCFA", image:"images/shawarma.jpg", icon:"🌯", days:[1] },
    { category:"Petit-déjeuner", name:"Œuf brouillé avec banane", price:"2000 / 1500 FCFA", image:"images/oeuf brouillé banane.jpg", icon:"🍳", days:[1] },
    { category:"Boissons", name:"Cacao écrémé", price:"1000 FCFA", image:"images/cacao-ecreme.jpg", icon:"☕" },
    { category:"Boissons", name:"Jus de baobab", price:"1000 FCFA", image:"images/jus-baobab.jpg", icon:"🥤" },
    { category:"Boissons", name:"Bissap", price:"1000 FCFA", image:"images/bissap.jpg", icon:"🥤" },
    { category:"Boissons", name:"Bubble tea", price:"2000 FCFA", image:"images/bubble-tea.jpg", icon:"🧋" },
    { category:"Plat", name:"Riz au gras", price:"2500 FCFA", image:"images/riz au gras.jpg", icon:"🍚", days:[2] },
    { category:"Plat", name:"Escargot sauté avec banane", price:"3500 FCFA", image:"images/escargot-banane.jpg", icon:"🐌", days:[2] },
    { category:"Plat", name:"Gésier avec banane", price:"3500 FCFA", image:"images/gesier-banane.jpeg", icon:"🍌", days:[2] },
    { category:"Mignardises", name:"Box de mignardises", price:"À partir de 5000 FCFA", image:"images/box-miniardises.png", icon:"🍱" },
    { category:"Dessert", name:"Tiramisu — Spéculoos, Kinder, Oreo ou Maltesers", price:"Petit pot : 2500 FCFA • Pot mixte : 4000 FCFA • Grand pot mixte : 4500 FCFA", image:"images/tiramisu-speculoos.jpg", icon:"🍰" }
  ];

  const menuDays = ["Lundi", "Mardi", "Jeudi", "Vendredi", "Samedi", "Dimanche"];
  const menuDayNumbers = [1, 2, 4, 5, 6, 7];
  const menuDaysElement = document.getElementById("menuDays");
  const menuGrid = document.getElementById("menuGrid");
  const menuDayTitle = document.getElementById("menuDayTitle");
  const todayDayNumber = new Date().getDay() || 7;
  const todayIndex = menuDayNumbers.findIndex(day => day >= todayDayNumber);
  let selectedDayIndex = todayIndex;

  function renderMenu(dayIndex){
    selectedDayIndex = dayIndex;
    const dayName = menuDays[dayIndex];
    menuDayTitle.textContent = `Menu du ${dayName}`;
    menuDaysElement.querySelectorAll(".menu-day").forEach((button, index)=>{
      button.classList.toggle("active", index === dayIndex);
      button.setAttribute("aria-pressed", String(index === dayIndex));
    });

    menuGrid.replaceChildren();
    menuItems.filter(item=>!item.days || item.days.includes(menuDayNumbers[dayIndex])).forEach(item=>{
      const card = document.createElement("article");
      card.className = "menu-item";

      if(item.image){
        const image = document.createElement("img");
        image.className = "menu-item-image";
        image.src = item.image;
        image.alt = item.name;
        image.loading = "lazy";
        card.appendChild(image);
      }else{
        const visual = document.createElement("div");
        visual.className = "menu-item-visual";
        visual.setAttribute("aria-hidden", "true");
        visual.textContent = item.icon;
        card.appendChild(visual);
      }

      const content = document.createElement("div");
      content.className = "menu-item-content";

      const category = document.createElement("span");
      category.className = "menu-item-category";
      category.textContent = item.category;

      const name = document.createElement("h3");
      name.textContent = item.name;

      const price = document.createElement("div");
      price.className = "menu-item-price";
      price.textContent = item.price;

      const order = document.createElement("a");
      order.className = "menu-order";
      order.href = `https://wa.me/${phone.replace(/\D/g, "")}?text=${encodeURIComponent(`Bonjour, je souhaite commander : ${item.name} (${item.price}) pour ${dayName}.`)}`;
      order.target = "_blank";
      order.rel = "noopener noreferrer";
      order.textContent = "Commander sur WhatsApp →";

      content.append(category, name, price, order);
      card.appendChild(content);
      menuGrid.appendChild(card);
    });
  }

  menuDays.forEach((day, index)=>{
    const button = document.createElement("button");
    button.className = "menu-day";
    button.type = "button";
    button.textContent = day;
    button.setAttribute("aria-pressed", String(index === todayIndex));
    button.addEventListener("click", ()=>renderMenu(index));
    menuDaysElement.appendChild(button);
  });
  renderMenu(todayIndex);
