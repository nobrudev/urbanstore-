const products = [
  {
    img: "img/calcado.jpg",
    name: "Tênis Urban Runner",
    cat: "Calçados",
    desc: "Conforto e estilo para o dia a dia urbano.",
    price: "R$ 299",
    badge: "Novo",
  },
  {
    img: "img/camiseta.jpg",
    name: "Camiseta Oversized",
    cat: "Roupas",
    desc: "Tecido premium, corte relaxado e moderno.",
    price: "R$ 89",
    badge: "",
  },
  {
    img: "img/bone.jpg",
    name: "Boné Streetwear",
    cat: "Acessórios",
    desc: "Logo bordado, ajuste perfeito em qualquer tamanho.",
    price: "R$ 65",
    badge: "",
  },
  {
    img: "img/mochila.jpg",
    name: "Mochila Tática",
    cat: "Bolsas",
    desc: "30L de capacidade com compartimentos inteligentes.",
    price: "R$ 189",
    badge: "Top",
  },
  {
    img: "img/oculos.jpg",
    name: "Óculos Retro",
    cat: "Acessórios",
    desc: "Proteção UV400 com design vintage exclusivo.",
    price: "R$ 129",
    badge: "",
  },
  {
    img: "img/jaqueta.jpg",
    name: "Jaqueta Corta-Vento",
    cat: "Roupas",
    desc: "Leve, impermeável e ultra-estilosa.",
    price: "R$ 259",
    badge: "Hot",
  },
  {
    img: "img/relogio.jpg",
    name: "Relógio Minimal",
    cat: "Acessórios",
    desc: "Design escandinavo com pulseira de couro genuíno.",
    price: "R$ 349",
    badge: "",
  },
  {
    img: "img/calca.jpg",
    name: "Calça Cargo",
    cat: "Roupas",
    desc: "Múltiplos bolsos, caimento perfeito e durável.",
    price: "R$ 199",
    badge: "",
  },
  {
    img: "img/bolsa.jpg",
    name: "Shoulder Bag",
    cat: "Bolsas",
    desc: "Compacta e essencial para o dia a dia.",
    price: "R$ 115",
    badge: "Novo",
  },
];

const grid = document.getElementById("products-grid");
products.forEach((p, i) => {
  grid.innerHTML += `
  <div class="product-card" onclick="askAbout('${p.name}')">
 <div class="product-img-placeholder" style="position:relative">
  ${p.badge ? `<span class="product-badge">${p.badge}</span>` : ""}
  <img src="${p.img}" alt="${p.name}" onerror="this.style.display='none'">
</div>
    <div class="product-info">
      <div class="product-category">${p.cat}</div>
      <div class="product-name">${p.name}</div>
      <div class="product-desc">${p.desc}</div>
      <div class="product-footer">
        <span class="product-price">${p.price}</span>
        <button class="btn-buy" onclick="event.stopPropagation();askAbout('${p.name}')">Comprar</button>
      </div>
    </div>
  </div>`;
});

const responses = {
  "ver produtos": [
    "Temos 10 produtos incríveis em estoque! 🛍️\n\n👟 Tênis Urban Runner — R$ 299\n👕 Camiseta Oversized — R$ 89\n🧢 Boné Streetwear — R$ 65\n🎒 Mochila Tática — R$ 189\n🕶️ Óculos Retro — R$ 129\n\nQuer saber mais sobre algum?",
  ],
  preços: [
    "Nossos preços variam de R$ 65 a R$ 349. 💰\n\nTodos os produtos têm frete grátis acima de R$ 200!\nQuer saber o preço de algum produto específico?",
  ],
  entrega: [
    "🚚 Prazos de entrega:\n\n• Capitais: 2 a 3 dias úteis\n• Interior: 4 a 7 dias úteis\n• Frete grátis acima de R$ 200!\n\nVocê pode rastrear seu pedido pelo nosso site.",
  ],
  "falar com atendente": [
    "Claro! Vou te redirecionar para um de nossos atendentes. 👤\n\nEm instantes você será atendido no WhatsApp real!\n📱 Clique aqui para continuar: wa.me/5511999999999",
    true,
  ],
  default: [
    "Entendi! 😊 Pode me contar mais sobre o que você precisa?\n\nOu escolha uma opção abaixo para eu te ajudar melhor.",
  ],
};

function getResponse(msg) {
  const lower = msg.toLowerCase();
  if (
    lower.includes("produto") ||
    lower.includes("catalogo") ||
    lower.includes("catálogo") ||
    lower.includes("ver produto")
  )
    return responses["ver produtos"];
  if (
    lower.includes("preço") ||
    lower.includes("preco") ||
    lower.includes("valor") ||
    lower.includes("quanto")
  )
    return responses["preços"];
  if (
    lower.includes("entrega") ||
    lower.includes("frete") ||
    lower.includes("prazo") ||
    lower.includes("envio")
  )
    return responses["entrega"];
  if (
    lower.includes("atendente") ||
    lower.includes("humano") ||
    lower.includes("pessoa") ||
    lower.includes("falar com")
  )
    return responses["falar com atendente"];
  for (const p of products) {
    if (lower.includes(p.name.toLowerCase())) {
      return [
        `Ótima escolha! 🤩\n\n*${p.name}*\n${p.desc}\n💰 Preço: ${p.price}\n\nQuer finalizar a compra? Posso te redirecionar para nosso WhatsApp!`,
      ];
    }
  }
  return responses["default"];
}

function addMsg(text, out = false) {
  const box = document.getElementById("chat-messages");
  const now = new Date().toLocaleTimeString("pt-BR", {
    hour: "2-digit",
    minute: "2-digit",
  });
  const div = document.createElement("div");
  div.className = `msg ${out ? "msg-out" : "msg-in"}`;
  div.innerHTML =
    text.replace(/\n/g, "<br>") +
    `<div class="msg-time">${now}${out ? ' <span class="msg-tick">✓✓</span>' : ""}</div>`;
  box.appendChild(div);
  box.scrollTop = box.scrollHeight;
}

function showTyping(cb, delay = 1200) {
  const t = document.getElementById("typing");
  t.classList.add("show");
  setTimeout(() => {
    t.classList.remove("show");
    cb();
  }, delay);
}

function sendQuick(text) {
  addMsg(text, true);
  const res = getResponse(text);
  showTyping(() => {
    addMsg(res[0]);
    if (res[1]) {
      setTimeout(
        () => window.open("https://wa.me/5511999999999", "_blank"),
        1500,
      );
    }
  });
}

function sendMessage() {
  const input = document.getElementById("chat-input");
  const text = input.value.trim();
  if (!text) return;
  input.value = "";
  addMsg(text, true);
  const res = getResponse(text);
  showTyping(() => {
    addMsg(res[0]);
    if (res[1]) {
      setTimeout(
        () => window.open("https://wa.me/5511999999999", "_blank"),
        1500,
      );
    }
  });
}

function askAbout(name) {
  document.getElementById("atendimento").scrollIntoView({ behavior: "smooth" });
  setTimeout(() => {
    addMsg(`Quero saber mais sobre ${name}`, true);
    const res = getResponse(name.toLowerCase());
    showTyping(() => addMsg(res[0]));
  }, 600);
}
