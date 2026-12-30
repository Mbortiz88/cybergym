const workoutData = {
  TREINO_A: {
    dayName: "Treino A",
    region: "PUSH (PEITO, OMBRO LAT., TRÍCEPS E CORE)",
    cardio: { type: "Escada", time: 15, kcal: 130 },
    exercises: [
      {
        name: "Supino Reto Barra",
        img: "img/supino-reto.png",
        hasPlates: true,
        sets: [
          { kg: 60, reps: 8 },
          { kg: 65, reps: 8 },
          { kg: 70, reps: 8 },
          { kg: 70, reps: 6 },
        ],
      },
      {
        name: "Supino Inclinado Halter",
        img: "img/supino-inclinado-halter.png",
        sets: [
          { kg: 55, reps: 10 },
          { kg: 60, reps: 8 },
          { kg: 60, reps: 8 },
        ],
      },
      {
        name: "Crucifixo Inclinado Articulado",
        img: "img/crucifixo-inclinado-articulado.png",
        sets: [
          { kg: 30, reps: 12 },
          { kg: 35, reps: 10 },
          { kg: 35, reps: 10 },
        ],
      },
      {
        name: "Elevação Lateral Polia",
        img: "img/elevacao-lateral-polia.png",
        sets: [
          { kg: 10, reps: 12 },
          { kg: 10, reps: 12 },
          { kg: 10, reps: 10 },
          { kg: 10, reps: 10 },
        ],
      },
      {
        name: "Tríceps Francês Unilateral",
        img: "img/triceps-frances-unilateral.png",
        sets: [
          { kg: 15, reps: 10 },
          { kg: 15, reps: 10 },
          { kg: 20, reps: 8 },
        ],
      },
      {
        name: "Tríceps Polia Barra V",
        img: "img/triceps-barra-v.png",
        sets: [
          { kg: 60, reps: 12 },
          { kg: 66, reps: 10 },
          { kg: 70, reps: 10 },
        ],
      },
      {
        name: "Pallof Press",
        img: "img/pallof-press.png",
        note: "Core anti-rotação: empurre o cabo à frente sem girar o tronco e segure 2s estendido.",
        sets: [
          { kg: 10, reps: 12 },
          { kg: 12, reps: 12 },
          { kg: 12, reps: 12 },
        ],
      },
      {
        name: "Crunch na Polia",
        img: "img/abd-supra-polia.png",
        sets: [
          { kg: 25, reps: 12 },
          { kg: 30, reps: 12 },
          { kg: 35, reps: 10 },
        ],
      },
    ],
  },
  TREINO_B: {
    dayName: "Treino B",
    region: "PULL (COSTAS, MIOLO ESCAPULAR, BÍCEPS E CORE)",
    cardio: { type: "Escada", time: 15, kcal: 130 },
    exercises: [
      {
        name: "Puxada Alta",
        img: "img/puxada-alta.png",
        sets: [
          { kg: 45, reps: 10 },
          { kg: 50, reps: 8 },
          { kg: 55, reps: 8 },
          { kg: 55, reps: 8 },
        ],
      },
      {
        name: "Remada na Máquina Articulada",
        img: "img/remada-baixa.png",
        sets: [
          { kg: 40, reps: 10 },
          { kg: 45, reps: 8 },
          { kg: 50, reps: 8 },
        ],
      },
      {
        name: "Remada Aberta Escapular",
        img: "img/remada-aberta.png",
        note: "Foco miolo das costas (romboides e trapézio médio): use pegada aberta, esprema as escápulas no final e segure 1-2s.",
        sets: [
          { kg: 35, reps: 12 },
          { kg: 40, reps: 12 },
          { kg: 40, reps: 10 },
        ],
      },
      {
        name: "Face Pull + Rotação Externa",
        img: "img/face-pull.png",
        note: "Puxe a corda em direção à testa afastando os cotovelos e faça rotação externa no final, segurando 1-2s.",
        sets: [
          { kg: 15, reps: 15 },
          { kg: 15, reps: 15 },
          { kg: 20, reps: 12 },
        ],
      },
      {
        name: "Bíceps Bayesian",
        img: "img/biceps-bayesian.png",
        sets: [
          { kg: 15, reps: 10 },
          { kg: 15, reps: 10 },
          { kg: 15, reps: 8 },
        ],
      },
      {
        name: "Rosca Scott",
        img: "img/rosca-scott.png",
        sets: [
          { kg: 12, reps: 12 },
          { kg: 14, reps: 10 },
          { kg: 14, reps: 10 },
        ],
      },
      {
        name: "Rosca Martelo",
        img: "img/rosca-martelo.png",
        sets: [
          { kg: 14, reps: 12 },
          { kg: 16, reps: 10 },
          { kg: 16, reps: 10 },
        ],
      },
      {
        name: "Elevação de Pernas Suspenso",
        img: "img/elevacao-pernas-suspenso.png",
        sets: [
          { kg: 0, reps: 15 },
          { kg: 0, reps: 12 },
          { kg: 0, reps: 12 },
        ],
      },
    ],
  },
  TREINO_C: {
    dayName: "Treino C",
    region: "UPPER HÍBRIDO (OMBROS, COSTAS, PEITO E BRAÇOS)",
    cardio: { type: "Escada", time: 15, kcal: 130 },
    exercises: [
      {
        name: "Desenvolvimento Sentado Halter",
        img: "img/desenvolvimento-halteres.png",
        sets: [
          { kg: 18, reps: 10 },
          { kg: 20, reps: 8 },
          { kg: 20, reps: 8 },
          { kg: 20, reps: 8 },
        ],
      },
      {
        name: "Puxada Supinada",
        img: "img/puxada-supinada.png",
        sets: [
          { kg: 45, reps: 12 },
          { kg: 50, reps: 10 },
          { kg: 50, reps: 10 },
        ],
      },
      {
        name: "Crossover Polia Alta",
        img: "img/crossover-polia-alta.png",
        sets: [
          { kg: 20, reps: 12 },
          { kg: 25, reps: 10 },
          { kg: 25, reps: 10 },
        ],
      },
      {
        name: "Serrote com Apoio",
        img: "img/remada-serrote.png",
        sets: [
          { kg: 22, reps: 10 },
          { kg: 24, reps: 10 },
          { kg: 26, reps: 8 },
        ],
      },
      {
        name: "Y Inclinado + Rotação Externa",
        img: "img/y-inclinado.png",
        note: "Foco trapézio inferior e manguito: suba os braços em Y no banco inclinado com carga leve e controle total.",
        sets: [
          { kg: 4, reps: 15 },
          { kg: 4, reps: 15 },
          { kg: 6, reps: 12 },
        ],
      },
      {
        name: "Elevação Lateral Halter",
        img: "img/elevacao-lateral-halteres.png",
        sets: [
          { kg: 10, reps: 15 },
          { kg: 12, reps: 12 },
          { kg: 12, reps: 12 },
        ],
      },
      {
        name: "Rosca Inclinada",
        img: "img/rosca-inclinada.png",
        sets: [
          { kg: 10, reps: 12 },
          { kg: 12, reps: 10 },
          { kg: 12, reps: 10 },
        ],
      },
    ],
  },
  TREINO_D: {
    dayName: "Treino D",
    region: "LEGS COMPLETO (QUADRÍCEPS, POSTERIOR, GLÚTEO E CORE)",
    cardio: { type: "Escada", time: 10, kcal: 85 },
    preStretch: [
      {
        title: "Balanço de Pernas (Frontal e Lateral)",
        time: "2x 15 / perna",
        img: "img/balanco-pernas.png",
        desc: "Apoie a mão na parede/rack e balance a perna aumentando a altura aos poucos para lubrificar o quadril.",
      },
      {
        title: "Agachamento Cosaco (Cossack Squat)",
        time: "2x 8 / lado",
        img: "img/agachamento-cosaco.png",
        desc: "Sem peso. Desça lateralmente em uma perna enquanto a outra fica estendida para destravar adutores e tornozelo.",
      },
    ],
    postStretch: [
      {
        title: "Abertura Lateral (Straddle Stretch)",
        time: "2x 45-60s",
        img: "img/abertura-lateral.png",
        desc: "Sentado com pernas bem afastadas, incline o tronco à frente com a coluna reta (foco em chutes laterais/circulares).",
      },
      {
        title: "Posterior de Coxa no Banco",
        time: "2x 45s / perna",
        img: "img/posterior-banco.png",
        desc: "Calcanhar apoiado na altura do quadril, puxe a ponta do pé para você (foco em chutes frontais altos).",
      },
      {
        title: "Avanço Profundo (Flexor de Quadril)",
        time: "2x 45s / perna",
        img: "img/avanco-profundo.png",
        desc: "Joelho de trás no colchonete, empurre o quadril para frente para dar amplitude ao giro da perna de apoio.",
      },
      {
        title: "Borboleta (Adutores)",
        time: "2x 45s",
        img: "img/borboleta.png",
        desc: "Solas dos pés unidas, pressione suavemente os joelhos em direção ao solo com os cotovelos.",
      },
    ],
    exercises: [
      {
        name: "Hack Squat",
        img: "img/hack-squat.png",
        hasPlates: true,
        sets: [
          { kg: 60, reps: 10 },
          { kg: 70, reps: 8 },
          { kg: 80, reps: 8 },
          { kg: 80, reps: 8 },
        ],
      },
      {
        name: "Stiff",
        img: "img/stiff.png",
        hasPlates: true,
        sets: [
          { kg: 40, reps: 10 },
          { kg: 50, reps: 8 },
          { kg: 50, reps: 8 },
        ],
      },
      {
        name: "Leg Press 45º",
        img: "img/leg-press.png",
        hasPlates: true,
        sets: [
          { kg: 120, reps: 12 },
          { kg: 140, reps: 10 },
          { kg: 160, reps: 10 },
        ],
      },
      {
        name: "Mesa ou Cadeira Flexora",
        img: "img/mesa-flexora.png",
        sets: [
          { kg: 40, reps: 12 },
          { kg: 45, reps: 10 },
          { kg: 45, reps: 10 },
        ],
      },
      {
        name: "Cadeira Extensora",
        img: "img/cadeira-extensora.png",
        sets: [
          { kg: 50, reps: 12 },
          { kg: 55, reps: 12 },
          { kg: 60, reps: 10 },
        ],
      },
      {
        name: "Cadeira Abdutora",
        img: "img/cadeira-abdutora.png",
        sets: [
          { kg: 40, reps: 15 },
          { kg: 45, reps: 12 },
          { kg: 50, reps: 12 },
        ],
      },
      {
        name: "Copenhagen",
        img: "img/copenhagen.png",
        note: "Estabilidade de adutores e quadril (ótimo para chutes no Taekwondo). Conte o tempo em segundos por lado.",
        sets: [
          { kg: 0, reps: 25 },
          { kg: 0, reps: 25 },
          { kg: 0, reps: 25 },
        ],
      },
      {
        name: "Panturrilha em Pé",
        img: "img/panturrilha-pe.png",
        hasPlates: true,
        sets: [
          { kg: 50, reps: 15 },
          { kg: 50, reps: 15 },
          { kg: 50, reps: 15 },
          { kg: 50, reps: 15 },
        ],
      },
      {
        name: "Dead Bug",
        img: "img/dead-bug.png",
        note: "Core anti-extensão: mantenha a lombar totalmente colada no solo durante toda a execução.",
        sets: [
          { kg: 0, reps: 12 },
          { kg: 0, reps: 12 },
          { kg: 0, reps: 12 },
        ],
      },
    ],
  },
  TREINO_E: {
    dayName: "Treino E",
    region: "BRAÇOS, POST. OMBRO, PANTURRILHA E CORE",
    cardio: { type: "Esteira", time: 20, kcal: 170 },
    exercises: [
      {
        name: "Rosca Direta Barra W",
        img: "img/rosca-direta.png",
        hasPlates: true,
        sets: [
          { kg: 20, reps: 12 },
          { kg: 24, reps: 10 },
          { kg: 24, reps: 10 },
        ],
      },
      {
        name: "Tríceps Corda",
        img: "img/triceps-corda.png",
        sets: [
          { kg: 25, reps: 12 },
          { kg: 30, reps: 12 },
          { kg: 30, reps: 10 },
        ],
      },
      {
        name: "Prancha Lateral",
        img: "img/prancha-lateral.png",
        note: "Estabilidade lateral de core e oblíquos. Segure o tempo em segundos por lado.",
        sets: [
          { kg: 0, reps: 40 },
          { kg: 0, reps: 40 },
          { kg: 0, reps: 40 },
        ],
      },
      {
        name: "Rosca Concentrada",
        img: "img/rosca-concentrada.png",
        sets: [
          { kg: 10, reps: 12 },
          { kg: 12, reps: 10 },
          { kg: 12, reps: 10 },
        ],
      },
      {
        name: "Crucifixo Inverso",
        img: "img/crucifixo-inverso.png",
        sets: [
          { kg: 10, reps: 15 },
          { kg: 12, reps: 12 },
          { kg: 12, reps: 12 },
        ],
      },
      {
        name: "Panturrilha Sentado",
        img: "img/panturrilha-sentado.png",
        sets: [
          { kg: 35, reps: 15 },
          { kg: 40, reps: 15 },
          { kg: 40, reps: 15 },
        ],
      },
    ],
  },
};

const dietMealsData = [
  {
    id: "cafe",
    time: "07:15 • CAFÉ DA MANHÃ",
    macros: "~500 KCAL • 35G PROT • 45G CARB • 18G GORD",
    options: [
      {
        label: "Principal: Ovos Mexidos + Pão Integral + Abacate",
        desc: "3 ovos mexidos no azeite (5ml) + 2 fatias de pão integral (50g) + 70g de abacate fresco com sal + café preto sem açúcar.",
      },
      {
        label: "Opção 1: Omelete Rústico com Aveia e Banana",
        desc: "3 ovos inteiros + 30g de aveia em flocos + 1 banana-prata média (100g) com canela.",
      },
      {
        label: "Opção 2: Pão Integral + Ovos Cozidos + Homus",
        desc: "2 fatias de pão integral + 3 ovos cozidos fatiados + 30g de homus + 1 maçã média.",
      },
      {
        label: "Opção 3: Panqueca Salgada de Atum",
        desc: "3 ovos batidos + 1 lata de atum drenado (120g) + 30g de farinha de aveia grelhados na frigideira.",
      },
    ],
  },
  {
    id: "almoco",
    time: "12:30 • ALMOÇO (MARMITA / BATCH COOKING)",
    macros: "~650 KCAL • 50G PROT • 75G CARB • 16G GORD",
    options: [
      {
        label: "Principal: Frango Grelhado + Arroz + Feijão + Brócolis",
        desc: "170g peito de frango grelhado + 140g arroz cozido + 100g feijão + 100g brócolis no vapor + 5ml azeite.",
      },
      {
        label: "Opção 1: Coxão de Fora / Patinho + Batata-Doce",
        desc: "160g bife de coxão de fora ou patinho grelhado + 200g batata-doce assada + 100g vagem + 5ml azeite.",
      },
      {
        label: "Opção 2: Tilápia AirFryer + Purê de Mandioquinha",
        desc: "200g filé de tilápia na AirFryer + 250g purê de mandioquinha (sem leite, só água e sal) + salada verde com 5ml azeite.",
      },
      {
        label: "Opção 3: Sobrecoxa Desossada + Arroz e Feijão",
        desc: "160g sobrecoxa sem pele assada + 140g arroz cozido + 100g feijão + 100g abobrinha refogada.",
      },
    ],
  },
  {
    id: "lanche",
    time: "17:15 • LANCHE DA TARDE / PRÉ-TREINO",
    macros: "~500 KCAL • 40G PROT • 60G CARB • 12G GORD",
    options: [
      {
        label: "Principal: Crepioca de Frango Desfiado",
        desc: "3 ovos inteiros + 20g goma de tapioca + 100g peito de frango desfiado temperado com tomate.",
      },
      {
        label: "Opção 1: Sanduíche Integral de Atum",
        desc: "2 fatias de pão integral + 1 lata de atum em água drenado (120g) + 20g de homus + alface e tomate.",
      },
      {
        label: "Opção 2: Wrap Integral de Patinho Moído",
        desc: "1 massa Rap10 integral + 140g patinho moído refogado + alface, tomate e 15g sementes de girassol.",
      },
      {
        label: "Opção 3: Macarrão Integral ao Sugo com Frango",
        desc: "140g macarrão integral cozido + molho de tomate caseiro + 150g peito de frango em cubos.",
      },
    ],
  },
  {
    id: "jantar",
    time: "20:15 • JANTAR / PÓS-TREINO NOTURNO",
    macros: "~600 KCAL • 50G PROT • 65G CARB • 17G GORD",
    options: [
      {
        label: "Principal: Escondidinho de Patinho com Batata-Inglesa",
        desc: "160g patinho moído refogado + 250g purê de batata-inglesa (com alho e azeite, sem leite) + salada folhosa.",
      },
      {
        label: "Opção 1: Strogonoff de Frango sem Creme de Leite",
        desc: "180g peito de frango em cubos com molho de tomate natural, mostarda e cogumelos + 160g arroz cozido.",
      },
      {
        label: "Opção 2: Tilápia Grelhada + Batata-Doce",
        desc: "220g filé de tilápia grelhado + 200g batata-doce cozida + 10ml azeite extravirgem com ervas.",
      },
      {
        label: "Opção 3: Omelete Reforçado com Frango + Pão Integral",
        desc: "4 ovos inteiros + 80g frango desfiado + 2 fatias de pão integral + 1 fatia média de mamão.",
      },
    ],
  },
];

const cardioModalities = [
  {
    id: "Escada",
    icon: `<svg class="cyber-inline-svg" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M4 20h4v-4h4v-4h4V8h4V4"/></svg>`,
    label: "Escada",
  },
  {
    id: "Esteira",
    icon: `<svg class="cyber-inline-svg" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M2 18h16l4-6"/><circle cx="5" cy="18" r="2"/><circle cx="17" cy="18" r="2"/><path d="M18 12l-2-6h-3"/></svg>`,
    label: "Esteira",
  },
  {
    id: "Caminhada",
    icon: `<svg class="cyber-inline-svg" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><circle cx="13" cy="4" r="2"/><path d="M10 21l2-7 3 3v4"/><path d="M7 13l3-4 4 2 3-2"/></svg>`,
    label: "Caminhada",
  },
  {
    id: "Corrida",
    icon: `<svg class="cyber-inline-svg" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><polygon points="13 2 3 14 12 14 11 22 21 10 12 10 13 2"/></svg>`,
    label: "Corrida",
  },
  {
    id: "Bicicleta",
    icon: `<svg class="cyber-inline-svg" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><circle cx="5.5" cy="17.5" r="3.5"/><circle cx="18.5" cy="17.5" r="3.5"/><path d="M15 6a1 1 0 1 0 0-2 1 1 0 0 0 0 2zm-3 11.5V14l-3-3 4-3 2 3h2"/></svg>`,
    label: "Bicicleta",
  },
];

let currentDay = null;
let currentEx = "";
let wakeLock = null;
let audioCtx = null;
let cloudSyncDebounce = null;

const pendingPhotos = {
  workout: null,
  manual: null,
  tkd: null,
};

function compressImageToDataUrl(file, maxDim = 640, quality = 0.65) {
  return new Promise((resolve, reject) => {
    const reader = new FileReader();
    reader.onload = (ev) => {
      const img = new Image();
      img.onload = () => {
        let width = img.width;
        let height = img.height;
        if (width > maxDim || height > maxDim) {
          if (width > height) {
            height = Math.round((height * maxDim) / width);
            width = maxDim;
          } else {
            width = Math.round((width * maxDim) / height);
            height = maxDim;
          }
        }
        const canvas = document.createElement("canvas");
        canvas.width = width;
        canvas.height = height;
        const ctx = canvas.getContext("2d");
        ctx.drawImage(img, 0, 0, width, height);
        resolve(canvas.toDataURL("image/jpeg", quality));
      };
      img.onerror = reject;
      img.src = ev.target.result;
    };
    reader.onerror = reject;
    reader.readAsDataURL(file);
  });
}

async function handlePhotoFileSelect(inputEl, scope) {
  const file = inputEl && inputEl.files && inputEl.files[0];
  if (!file) return;
  try {
    const compressedDataUrl = await compressImageToDataUrl(file);
    pendingPhotos[scope] = compressedDataUrl;
    const wrap = document.getElementById(`${scope}PhotoPreviewWrap`);
    const imgEl = document.getElementById(`${scope}PhotoPreviewImg`);
    if (imgEl) imgEl.src = compressedDataUrl;
    if (wrap) wrap.style.display = "flex";
    showToast("FOTO ANEXADA ✓", 1100);
  } catch (e) {
    showToast("ERRO AO PROCESSAR IMAGEM", 1600);
  }
}

function clearPendingPhoto(scope) {
  pendingPhotos[scope] = null;
  const wrap = document.getElementById(`${scope}PhotoPreviewWrap`);
  const imgEl = document.getElementById(`${scope}PhotoPreviewImg`);
  const inputEl = document.getElementById(`${scope}PhotoInput`);
  if (imgEl) imgEl.src = "";
  if (wrap) wrap.style.display = "none";
  if (inputEl) inputEl.value = "";
}

function getPendingPhoto(scope) {
  return pendingPhotos[scope] || null;
}

function openPhotoLightbox(checkinId) {
  const item = getCheckinHistory().find((c) => c.id === checkinId);
  if (!item || !item.photo) return;
  document.getElementById("lightboxTitle").innerText = item.title || "Registro";
  document.getElementById("lightboxImg").src = item.photo;
  document.getElementById("lightboxCaption").innerHTML =
    `<strong>${item.date}</strong><br/>${item.details || ""}`;
  document.getElementById("photoLightboxModal").classList.add("active");
}

function closePhotoLightbox(ev) {
  if (ev && ev.target && ev.target.id !== "photoLightboxModal") return;
  document.getElementById("photoLightboxModal").classList.remove("active");
}

function scheduleCloudSync() {
  localStorage.setItem("g_last_local_update", String(Date.now()));
  clearTimeout(cloudSyncDebounce);
  cloudSyncDebounce = setTimeout(() => {
    if (typeof pushToFirestore === "function") {
      pushToFirestore(true);
    }
  }, 1500);
}

function getTodayISO() {
  const now = new Date();
  const y = now.getFullYear();
  const m = String(now.getMonth() + 1).padStart(2, "0");
  const d = String(now.getDate()).padStart(2, "0");
  return `${y}-${m}-${d}`;
}

function isoToBR(iso) {
  if (!iso || typeof iso !== "string" || !iso.includes("-")) return iso || "";
  const [y, m, d] = iso.split("-");
  return `${d}/${m}/${y}`;
}

function brToISO(br) {
  if (!br || typeof br !== "string") return "";
  if (br.includes("-")) return br;
  const parts = br.split("/");
  if (parts.length !== 3) return "";
  return `${parts[2]}-${parts[1].padStart(2, "0")}-${parts[0].padStart(2, "0")}`;
}

function formatSyncTimestamp(ts) {
  if (!ts) return "";
  const d = new Date(Number(ts));
  if (isNaN(d.getTime())) return "";
  const dateStr = d.toLocaleDateString("pt-BR");
  const timeStr = d.toLocaleTimeString("pt-BR", {
    hour: "2-digit",
    minute: "2-digit",
    second: "2-digit",
  });
  return `${dateStr} às ${timeStr}`;
}

let calViewYear = new Date().getFullYear();
let calViewMonth = new Date().getMonth();
let selectedCalDateISO = getTodayISO();

if ("serviceWorker" in navigator) {
  window.addEventListener("load", () => {
    navigator.serviceWorker.register("./sw.js").catch(() => {});
  });
}

function unlockAudio() {
  try {
    if (!audioCtx) {
      const AudioContext = window.AudioContext || window.webkitAudioContext;
      audioCtx = new AudioContext();
    }
    if (audioCtx.state === "suspended") {
      audioCtx.resume();
    }
  } catch (e) {}
}

function triggerSingleBoxingBellHit(ctx, startTime, intensity = 1.0, sustain = 1.35) {
  // Sino clássico brilhante de ringue de boxe (fundamental aguda F#6 / ~1480 Hz + parciais metálicos de aço/latão)
  const base = 1480.0; // F#6 — timbre agudo, metálico e cortante clássico de sino de boxe
  const partials = [
    { ratio: 1.0,   detune:  0,  amp: 0.42, dur: sustain * 1.15, type: "sine" },
    { ratio: 1.008, detune:  6,  amp: 0.24, dur: sustain * 1.05, type: "sine" }, // shimmer/batimento de metal
    { ratio: 1.50,  detune: -4,  amp: 0.18, dur: sustain * 0.85, type: "sine" },
    { ratio: 2.00,  detune:  3,  amp: 0.26, dur: sustain * 0.72, type: "sine" },
    { ratio: 2.756, detune: -6,  amp: 0.22, dur: sustain * 0.55, type: "triangle" },
    { ratio: 3.45,  detune:  8,  amp: 0.14, dur: sustain * 0.38, type: "sine" },
  ];

  // Filtro passa-alta suave para remover qualquer sobra de grave/abafado
  const hpMaster = ctx.createBiquadFilter();
  hpMaster.type = "highpass";
  hpMaster.frequency.setValueAtTime(950, startTime);

  const master = ctx.createGain();
  master.gain.setValueAtTime(0.85 * intensity, startTime);

  hpMaster.connect(master);
  master.connect(ctx.destination);

  partials.forEach((p) => {
    const osc = ctx.createOscillator();
    const gain = ctx.createGain();
    osc.type = p.type;
    osc.frequency.setValueAtTime(base * p.ratio, startTime);
    osc.detune.setValueAtTime(p.detune, startTime);

    gain.gain.setValueAtTime(0.0001, startTime);
    gain.gain.linearRampToValueAtTime(p.amp, startTime + 0.002);
    gain.gain.exponentialRampToValueAtTime(0.0001, startTime + p.dur);

    osc.connect(gain);
    gain.connect(hpMaster);
    osc.start(startTime);
    osc.stop(startTime + p.dur + 0.03);
  });

  // Estalo agudo do martelo de metal batendo no sino
  const bufLen = Math.floor(ctx.sampleRate * 0.02);
  const buf = ctx.createBuffer(1, bufLen, ctx.sampleRate);
  const data = buf.getChannelData(0);
  for (let i = 0; i < bufLen; i++) {
    data[i] = (Math.random() * 2 - 1) * Math.exp(-i / (bufLen * 0.16));
  }
  const src = ctx.createBufferSource();
  src.buffer = buf;

  const bp = ctx.createBiquadFilter();
  bp.type = "bandpass";
  bp.frequency.setValueAtTime(4200, startTime);
  bp.Q.setValueAtTime(2.6, startTime);

  const hitGain = ctx.createGain();
  hitGain.gain.setValueAtTime(0.42 * intensity, startTime);
  hitGain.gain.exponentialRampToValueAtTime(0.0001, startTime + 0.02);

  src.connect(bp);
  bp.connect(hitGain);
  hitGain.connect(master);
  src.start(startTime);
}

function playSynthBell() {
  // Sino clássico agudo e cortante de luta de boxe: 3 batidas rápidas ("DING! DING! DING!")
  try {
    unlockAudio();
    if (!audioCtx) return;
    if (audioCtx.state === "suspended") {
      audioCtx.resume().catch(() => {});
    }

    const now = audioCtx.currentTime + 0.015;
    triggerSingleBoxingBellHit(audioCtx, now + 0.00, 1.00, 0.85);
    triggerSingleBoxingBellHit(audioCtx, now + 0.22, 0.94, 0.85);
    triggerSingleBoxingBellHit(audioCtx, now + 0.44, 1.06, 1.55);
  } catch (e) {}
}

async function requestWakeLock() {
  try {
    if ("wakeLock" in navigator) {
      wakeLock = await navigator.wakeLock.request("screen");
    }
  } catch (e) {}
}

function releaseWakeLock() {
  if (wakeLock) {
    wakeLock.release().then(() => (wakeLock = null));
  }
}

function getExercisePR(exName) {
  const h = JSON.parse(localStorage.getItem(`gh_${exName}`)) || [];
  if (!h.length) return 0;
  return Math.max(...h.map((item) => Number(item.max) || 0));
}

function getExerciseSetsList(k, exIndex) {
  const custom = JSON.parse(localStorage.getItem(`g_${k}_e${exIndex}_sets`));
  if (custom && Array.isArray(custom) && custom.length > 0) {
    return custom;
  }
  return workoutData[k].exercises[exIndex].sets;
}

function toggleImgDrawer(drawerId, btnEl) {
  const drawer = document.getElementById(drawerId);
  if (!drawer) return;
  drawer.classList.toggle("open");
  if (btnEl) {
    btnEl.classList.toggle("active");
  }
}

function handleImgError(imgEl, path) {
  const parent = imgEl.parentElement;
  parent.innerHTML = `<div class="img-placeholder-msg">Ilustração ainda não adicionada.<br>Salve o arquivo no GitHub em:<br><code>${path}</code></div>`;
}

function checkLiveExercisePR(exIndex) {
  if (!currentDay) return false;
  const ex = workoutData[currentDay].exercises[exIndex];
  const savedPR = getExercisePR(ex.name);
  const setsArr = getExerciseSetsList(currentDay, exIndex);

  let sessionCheckedMax = 0;
  setsArr.forEach((s, j) => {
    const btn = document.getElementById(`c_${exIndex}_${j}`);
    if (btn && btn.classList.contains("checked")) {
      const kgVal =
        parseFloat(
          document.getElementById(`k_${exIndex}_${j}`).value.replace(",", "."),
        ) || 0;
      if (kgVal > sessionCheckedMax) sessionCheckedMax = kgVal;
    }
  });

  const prBadge = document.getElementById(`pr_badge_${exIndex}`);
  if (!prBadge) return false;

  if (sessionCheckedMax > 0 && sessionCheckedMax > savedPR) {
    prBadge.classList.remove("empty");
    prBadge.classList.add("new-pr-alert");
    prBadge.innerText = `▲ NOVO PR: ${sessionCheckedMax} KG!`;
    return true;
  } else {
    prBadge.classList.remove("new-pr-alert");
    if (savedPR > 0) {
      prBadge.classList.remove("empty");
      prBadge.innerText = `◆ RECORDE: ${savedPR} KG`;
    } else {
      prBadge.classList.add("empty");
      prBadge.innerText = `SEM RECORDE SALVO`;
    }
    return false;
  }
}

function updateTelemetryHUD() {
  if (!currentDay) return;
  const d = workoutData[currentDay];
  let totalSets = 0;
  let doneSets = 0;
  let totalVolume = 0;

  d.exercises.forEach((ex, i) => {
    const setsArr = getExerciseSetsList(currentDay, i);
    let exTotal = setsArr.length;
    let exDone = 0;

    setsArr.forEach((s, j) => {
      totalSets++;
      const btn = document.getElementById(`c_${i}_${j}`);
      if (btn && btn.classList.contains("checked")) {
        doneSets++;
        exDone++;
        const kgVal =
          parseFloat(
            document.getElementById(`k_${i}_${j}`).value.replace(",", "."),
          ) || 0;
        const rpVal =
          parseInt(document.getElementById(`r_${i}_${j}`).value) || 0;
        totalVolume += kgVal * rpVal;
      }
    });

    const cardEl = document.getElementById(`ex_card_${i}`);
    if (cardEl) {
      if (exDone === exTotal && exTotal > 0) {
        cardEl.classList.add("card-completed");
      } else {
        cardEl.classList.remove("card-completed");
      }
    }
  });

  const pct = totalSets > 0 ? Math.round((doneSets / totalSets) * 100) : 0;
  const badge = document.getElementById("progressBadge");
  const fill = document.getElementById("progressFill");
  const volBadge = document.getElementById("volumeBadge");

  badge.innerText = `${doneSets}/${totalSets} • ${pct}%`;
  fill.style.width = `${pct}%`;
  volBadge.innerText = `⚡ ${totalVolume.toLocaleString("pt-BR")} KG`;

  if (pct === 100 && totalSets > 0) {
    badge.classList.add("complete");
  } else {
    badge.classList.remove("complete");
  }
}

function getCheckinHistory() {
  try {
    const raw = localStorage.getItem("g_checkin_history");
    if (raw) {
      const parsed = JSON.parse(raw);
      return Array.isArray(parsed) ? parsed : [];
    }
  } catch (e) {}

  const legacyDates = new Set();
  Object.values(workoutData).forEach((day) => {
    day.exercises.forEach((ex) => {
      const h = JSON.parse(localStorage.getItem(`gh_${ex.name}`)) || [];
      h.forEach((entry) => {
        if (entry && entry.date) legacyDates.add(entry.date);
      });
    });
  });

  if (legacyDates.size > 0) {
    const migrated = Array.from(legacyDates).map((brDate, idx) => ({
      id: `legacy_${idx}_${Date.now()}`,
      isoDate: brToISO(brDate),
      date: brDate,
      badge: "✓",
      title: "Treino Registrado",
      details: "Histórico importado automaticamente",
      isManual: false,
      photo: null,
    }));
    localStorage.setItem("g_checkin_history", JSON.stringify(migrated));
    return migrated;
  }

  return [];
}

function saveCheckinHistory(list) {
  try {
    localStorage.setItem("g_checkin_history", JSON.stringify(list));
  } catch (e) {
    const trimmed = list.map((item, idx) =>
      idx > 12 ? { ...item, photo: null } : item,
    );
    localStorage.setItem("g_checkin_history", JSON.stringify(trimmed));
  }
  scheduleCloudSync();
}

function calculateStreak(history) {
  if (!Array.isArray(history) || !history.length) return 0;
  const uniqueDates = new Set();
  history.forEach((item) => {
    if (!item) return;
    const iso = item.isoDate || brToISO(item.date);
    if (iso) uniqueDates.add(iso);
  });

  const sorted = Array.from(uniqueDates).sort().reverse();
  if (!sorted.length) return 0;

  const today = new Date();
  today.setHours(0, 0, 0, 0);
  const yesterday = new Date(today);
  yesterday.setDate(today.getDate() - 1);

  const latestDate = new Date(sorted[0] + "T00:00:00");
  if (isNaN(latestDate.getTime()) || latestDate < yesterday) return 0;

  let streak = 1;
  let cursor = new Date(latestDate);

  for (let i = 1; i < sorted.length; i++) {
    const prev = new Date(sorted[i] + "T00:00:00");
    if (isNaN(prev.getTime())) continue;
    const diffDays = Math.round((cursor - prev) / (1000 * 60 * 60 * 24));
    if (diffDays === 1) {
      streak++;
      cursor = prev;
    } else if (diffDays > 1) {
      break;
    }
  }
  return streak;
}

function changeCalendarMonth(delta) {
  calViewMonth += delta;
  if (calViewMonth < 0) {
    calViewMonth = 11;
    calViewYear--;
  } else if (calViewMonth > 11) {
    calViewMonth = 0;
    calViewYear++;
  }

  // Sincronizar o dia selecionado com o mês exibido (evita exibir detalhes de outro mês no rodapé)
  const history = getCheckinHistory();
  const prefix = `${calViewYear}-${String(calViewMonth + 1).padStart(2, "0")}-`;
  const todayISO = getTodayISO();

  if (todayISO.startsWith(prefix)) {
    selectedCalDateISO = todayISO;
  } else {
    const monthDates = history
      .map((item) => item && (item.isoDate || brToISO(item.date)))
      .filter((iso) => iso && iso.startsWith(prefix))
      .sort();
    selectedCalDateISO = monthDates.length
      ? monthDates[monthDates.length - 1]
      : `${prefix}01`;
  }

  renderGymRatsCalendar();
}

function selectCalendarDay(isoDate) {
  selectedCalDateISO = isoDate;
  const mcDateInput = document.getElementById("mcDate");
  if (mcDateInput) mcDateInput.value = isoDate;
  renderGymRatsCalendar();
}

function applyQuickSport(name) {
  const sel = document.getElementById("mcActivity");
  if (!sel) return;
  sel.value = name;
  onManualActivityChange(name);
}

function onManualActivityChange(val) {
  const note = document.getElementById("mcNote");
  if (!note) return;
  const placeholders = {
    "Taekwondo": "Ex: Treino de chutes",
    "Corrida": "Ex: 5 km ritmo leve",
    "Caminhada": "Ex: 40 min no parque",
    "Futebol": "Ex: Pelada / society",
    "Bike": "Ex: 15 km ciclovia",
    "Beach Tênis": "Ex: Dupla na areia",
    "Vôlei": "Ex: Treino / partida"
  };
  note.placeholder = placeholders[val] || "Ex: Detalhes da sessão";
}

function saveManualCheckin() {
  const rawActivity = document.getElementById("mcActivity").value.trim();
  const dateISO = document.getElementById("mcDate").value || getTodayISO();
  const duration = document.getElementById("mcDuration").value.trim();
  const note = document.getElementById("mcNote").value.trim();
  const photoData = getPendingPhoto("manual");

  if (!rawActivity) {
    showToast("INFORME A ATIVIDADE!", 1600);
    return;
  }

  const history = getCheckinHistory();
  const cleanLabel =
    rawActivity.replace(/^[^\wÀ-ú]+\s*/, "").trim() || rawActivity;
  const badgeTag = cleanLabel.slice(0, 5).toUpperCase();

  const detailParts = [];
  if (duration) detailParts.push(`${duration} min`);
  if (note) detailParts.push(note);
  const detailsText = detailParts.length
    ? detailParts.join(" • ")
    : "Check-in manual";

  history.unshift({
    id: `chk_${Date.now()}`,
    isoDate: dateISO,
    date: isoToBR(dateISO),
    badge: badgeTag,
    title: rawActivity,
    details: detailsText,
    isManual: true,
    photo: photoData,
  });

  saveCheckinHistory(history);

  document.getElementById("mcActivity").value = "";
  document.getElementById("mcDuration").value = "";
  document.getElementById("mcNote").value = "";
  clearPendingPhoto("manual");

  const [y, m] = dateISO.split("-").map(Number);
  if (y && m) {
    calViewYear = y;
    calViewMonth = m - 1;
  }
  selectedCalDateISO = dateISO;

  renderDashboard();
  showToast(`CHECK-IN "${cleanLabel.toUpperCase()}" SALVO ✓`, 2000);
}

function deleteCheckinItem(checkinId) {
  const history = getCheckinHistory().filter((item) => item.id !== checkinId);
  saveCheckinHistory(history);
  renderDashboard();
  showToast("CHECK-IN REMOVIDO", 1400);
}

function renderGymRatsCalendar() {
  const gridEl = document.getElementById("calDaysGrid");
  if (!gridEl) return;

  const history = getCheckinHistory();
  const monthNames = [
    "JANEIRO",
    "FEVEREIRO",
    "MARÇO",
    "ABRIL",
    "MAIO",
    "JUNHO",
    "JULHO",
    "AGOSTO",
    "SETEMBRO",
    "OUTUBRO",
    "NOVEMBRO",
    "DEZEMBRO",
  ];

  document.getElementById("calMonthLabel").innerText =
    `${monthNames[calViewMonth]} ${calViewYear}`;

  const checkinsMap = {};
  history.forEach((item) => {
    if (!item) return;
    const iso = item.isoDate || brToISO(item.date);
    if (!iso) return;
    if (!checkinsMap[iso]) checkinsMap[iso] = [];
    checkinsMap[iso].push(item);
  });

  const firstDayWeekday = new Date(calViewYear, calViewMonth, 1).getDay();
  const daysInMonth = new Date(calViewYear, calViewMonth + 1, 0).getDate();
  const todayISO = getTodayISO();

  let monthCheckinDays = 0;
  let cellsHtml = "";

  for (let i = 0; i < firstDayWeekday; i++) {
    cellsHtml += `<div class="cal-day-cell empty"></div>`;
  }

  for (let day = 1; day <= daysInMonth; day++) {
    const mStr = String(calViewMonth + 1).padStart(2, "0");
    const dStr = String(day).padStart(2, "0");
    const iso = `${calViewYear}-${mStr}-${dStr}`;
    const dayLogs = checkinsMap[iso] || [];
    const hasCheckin = dayLogs.length > 0;
    const photoLog = dayLogs.find((l) => Boolean(l.photo));
    const hasPhoto = Boolean(photoLog);
    if (hasCheckin) monthCheckinDays++;

    const isToday = iso === todayISO;
    const isSelected = iso === selectedCalDateISO;

    let badgeText = "";
    if (hasCheckin) {
      badgeText = dayLogs.map((l) => l.badge || "✓").join("+");
    }

    cellsHtml += `
      <div
        class="cal-day-cell ${hasCheckin ? "checked-in" : ""} ${hasPhoto ? "has-photo" : ""} ${isToday ? "today" : ""} ${isSelected ? "selected-day" : ""}"
        onclick="selectCalendarDay('${iso}')"
      >
        ${hasPhoto ? `<img src="${photoLog.photo}" alt="Check-in dia ${day}" class="cal-day-photo-bg" />` : ""}
        <span class="day-num">${day}</span>
        ${hasCheckin ? `<span class="cal-day-badge">${badgeText}</span>` : ""}
      </div>`;
  }

  gridEl.innerHTML = cellsHtml;
  document.getElementById("calMonthCheckinsCount").innerText =
    `${monthCheckinDays} ${monthCheckinDays === 1 ? "dia" : "dias"} no mês`;

  const selLogs = checkinsMap[selectedCalDateISO] || [];
  const titleEl = document.getElementById("cddDateTitle");
  const badgeEl = document.getElementById("cddStatusBadge");
  const contentEl = document.getElementById("cddContent");

  titleEl.innerText = `DIA ${isoToBR(selectedCalDateISO)}`;
  if (selLogs.length > 0) {
    badgeEl.innerText = "CHECK-IN CONCLUÍDO ✓";
    badgeEl.classList.add("active-checkin");
    contentEl.innerHTML = selLogs
      .map(
        (l) => `
        <div class="cdd-log-item">
          ${
            l.photo
              ? `<img src="${l.photo}" alt="Foto" class="cdd-photo-thumb" onclick="openPhotoLightbox('${l.id}')" />`
              : ""
          }
          <div style="flex: 1">
            <strong>${l.title}</strong><br/>
            <span style="color:#bf959f;font-size:10px;">${l.details || ""}</span>
          </div>
          <button type="button" class="btn-del-checkin" onclick="deleteCheckinItem('${l.id}')">✕</button>
        </div>`,
      )
      .join("");
  } else {
    badgeEl.innerText = "SEM CHECK-IN";
    badgeEl.classList.remove("active-checkin");
    contentEl.innerText = "Nenhum treino ou atividade registrada nesta data.";
  }
}

function getDietState() {
  const defaultState = {
    water: 0,
    checked: { cafe: false, almoco: false, lanche: false, jantar: false },
    selected: { cafe: 0, almoco: 0, lanche: 0, jantar: 0 },
  };
  try {
    const saved = JSON.parse(localStorage.getItem("g_diet_state"));
    if (!saved) return defaultState;
    return {
      water: Number(saved.water) || 0,
      checked: { ...defaultState.checked, ...(saved.checked || {}) },
      selected: { ...defaultState.selected, ...(saved.selected || {}) },
    };
  } catch (e) {
    return defaultState;
  }
}

function saveDietState(state) {
  localStorage.setItem("g_diet_state", JSON.stringify(state));
  scheduleCloudSync();
}

function renderDietScreen() {
  const state = getDietState();
  const listEl = document.getElementById("dietMealsList");
  if (!listEl) return;
  listEl.innerHTML = "";

  let doneMeals = 0;

  dietMealsData.forEach((meal) => {
    const isDone = !!state.checked[meal.id];
    if (isDone) doneMeals++;
    const selIdx = state.selected[meal.id] || 0;
    const currentOpt = meal.options[selIdx] || meal.options[0];

    const optsHtml = meal.options
      .map(
        (opt, idx) =>
          `<option value="${idx}" ${idx === selIdx ? "selected" : ""}>${opt.label}</option>`,
      )
      .join("");

    listEl.innerHTML += `
      <div class="diet-meal-card ${isDone ? "done" : ""}">
        <div class="diet-meal-top">
          <div>
            <div class="diet-meal-time">${meal.time}</div>
            <div class="diet-meal-sub">${meal.macros}</div>
          </div>
          <button type="button" class="diet-check-btn" onclick="toggleDietMeal('${meal.id}')">
            ${isDone ? "✓ FEITA" : "MARCAR"}
          </button>
        </div>
        <select class="diet-option-select" onchange="changeDietOption('${meal.id}', this.value)">
          ${optsHtml}
        </select>
        <div class="diet-meal-desc">${currentOpt.desc}</div>
      </div>`;
  });

  document.getElementById("dietMealsCount").innerText = `${doneMeals}/4`;
  document.getElementById("waterDisplay").innerText =
    `${state.water.toFixed(2).replace(".", ",")} L`;
  const pct = Math.min(100, Math.round((state.water / 3.2) * 100));
  document.getElementById("waterProgressFill").style.width = `${pct}%`;
}

function toggleDietMeal(mealId) {
  const state = getDietState();
  state.checked[mealId] = !state.checked[mealId];
  saveDietState(state);
  renderDietScreen();
  showToast(
    state.checked[mealId] ? "REFEIÇÃO REGISTRADA ✓" : "MARCAÇÃO REMOVIDA",
    1000,
  );
}

function changeDietOption(mealId, idx) {
  const state = getDietState();
  state.selected[mealId] = Number(idx) || 0;
  saveDietState(state);
  renderDietScreen();
}

function addWater(liters) {
  const state = getDietState();
  state.water = Math.min(6, Number((state.water + liters).toFixed(2)));
  saveDietState(state);
  renderDietScreen();
  showToast(`+${Math.round(liters * 1000)}ML DE ÁGUA 💧`, 1000);
}

function resetWater() {
  resetDietDay();
}

function resetDietDay() {
  const state = getDietState();
  state.water = 0;
  state.checked = { cafe: false, almoco: false, lanche: false, jantar: false };
  saveDietState(state);
  renderDietScreen();
  showToast("CONTROLE DIÁRIO ZERADO", 1300);
}

function toggleEquivalenceDrawer() {
  const panel = document.getElementById("eqDrawerPanel");
  const arrow = document.getElementById("eqToggleArrow");
  const isOpen = panel.classList.toggle("open");
  if (arrow) arrow.innerText = isOpen ? "▴" : "▾";
}

function saveMeasurements() {
  const peso = document.getElementById("mPeso").value.trim();
  const cintura = document.getElementById("mCintura").value.trim();
  const abdomen = document.getElementById("mAbdomen").value.trim();
  const torax = document.getElementById("mTorax").value.trim();
  const braco = document.getElementById("mBraco").value.trim();
  const coxa = document.getElementById("mCoxa").value.trim();

  if (!peso && !cintura && !abdomen && !torax && !braco && !coxa) {
    showToast("PREENCHA AO MENOS UMA MEDIDA!", 1600);
    return;
  }

  const list = JSON.parse(localStorage.getItem("g_measures_list")) || [];
  list.unshift({
    date: new Date().toLocaleDateString("pt-BR"),
    peso: peso || "-",
    cintura: cintura || "-",
    abdomen: abdomen || "-",
    torax: torax || "-",
    braco: braco || "-",
    coxa: coxa || "-",
  });

  localStorage.setItem("g_measures_list", JSON.stringify(list));
  scheduleCloudSync();
  renderMeasurementsList();
  showToast("MEDIDAS ANTROPOMÉTRICAS SALVAS ✓", 1800);
}

function renderMeasurementsList() {
  const el = document.getElementById("measuresHistoryList");
  if (!el) return;
  const list = JSON.parse(localStorage.getItem("g_measures_list")) || [];
  if (!list.length) {
    el.innerHTML = `<div class="pr-summary-row" style="justify-content:center;color:#a87a6b;">Nenhuma medição registrada ainda.</div>`;
    return;
  }

  el.innerHTML = list
    .map(
      (m) => `
      <div class="measure-history-card">
        <div class="measure-history-top">
          <span>${m.date}</span>
          <span>PESO: ${m.peso} KG</span>
        </div>
        <div class="measure-history-vals">
          Cintura: <strong>${m.cintura}</strong> cm • Abdômen: <strong>${m.abdomen}</strong> cm • Tórax: <strong>${m.torax}</strong> cm<br/>
          Braço D.: <strong>${m.braco}</strong> cm • Coxa D.: <strong>${m.coxa}</strong> cm
        </div>
      </div>`,
    )
    .join("");
}

function initApp() {
  if (!localStorage.getItem("g_annual_checkin_baselines")) {
    localStorage.setItem(
      "g_annual_checkin_baselines",
      JSON.stringify(DEFAULT_ANNUAL_CHECKIN_BASELINES),
    );
  }
  const list = document.getElementById("menuList");
  list.innerHTML = "";

  const mcDateInput = document.getElementById("mcDate");
  if (mcDateInput && !mcDateInput.value) {
    mcDateInput.value = getTodayISO();
  }

  Object.keys(workoutData).forEach((k, idx) => {
    const d = workoutData[k];
    const hasStretch = d.preStretch || d.postStretch;
    const letter = k.replace("TREINO_", "");
    const sysCode = `SYS // 0${idx + 1}`;

    // Calcular quantas séries já estão marcadas neste treino para iluminar os segmentos HUD
    let totalSets = 0;
    let doneSets = 0;
    d.exercises.forEach((ex, i) => {
      const setsArr = getExerciseSetsList(k, i);
      setsArr.forEach((s, j) => {
        totalSets++;
        const saved = JSON.parse(localStorage.getItem(`g_${k}_e${i}_s${j}`));
        if (saved && saved.checked) doneSets++;
      });
    });
    const ratio = totalSets > 0 ? doneSets / totalSets : 0;
    const activeSegs = doneSets > 0 ? Math.max(1, Math.round(ratio * 5)) : 2;

    let segsHtml = "";
    for (let s = 1; s <= 5; s++) {
      const isLit = doneSets > 0 ? s <= activeSegs : s <= 2;
      const isFull = doneSets === totalSets && totalSets > 0;
      segsHtml += `<span class="cyber-hud-seg ${isLit ? "lit" : ""} ${isFull ? "complete" : ""}"></span>`;
    }

    list.innerHTML += `
      <div class="menu-item cyber-tech-card" data-letter="${letter}" onclick="openDay('${k}')">
          <div class="cyber-card-grid-bg"></div>
          <div class="cyber-card-glow"></div>
          <div class="cyber-card-corners"></div>
          <div class="cyber-card-watermark" aria-hidden="true">${letter}</div>
          <div class="menu-info">
              <div class="cyber-sys-row">
                  <span class="cyber-sys-dot"></span>
                  <span class="cyber-sys-code">${sysCode} • PROTOCOLO ${letter}</span>
              </div>
              <span class="menu-day-name">${d.dayName}</span>
              <div class="menu-tags">
                  <span class="menu-region-badge">${d.region}</span>
                  <span class="menu-ex-count">${d.exercises.length} EXERCÍCIOS</span>
                  ${hasStretch ? '<span class="menu-stretch-badge">+ ELASTICIDADE</span>' : ""}
              </div>
              <div class="cyber-hud-meter">
                  <div class="cyber-hud-segs">${segsHtml}</div>
                  <span class="cyber-hud-status">${doneSets > 0 ? `${doneSets}/${totalSets} SÉRIES` : "READY"}</span>
              </div>
          </div>
          <div class="menu-action cyber-orbital-btn">
              <span class="orbital-ring"></span>
              <span class="orbital-arrow">❯</span>
          </div>
      </div>`;
  });

  renderDietScreen();
  renderDashboard();
}

function switchMainTab(id, tabEl) {
  document
    .querySelectorAll(".nav-tab")
    .forEach((t) => t.classList.remove("active"));
  if (tabEl) tabEl.classList.add("active");

  if (id === "dietScreen") {
    renderDietScreen();
  } else if (id === "dashboardScreen") {
    renderDashboard();
  } else if (id === "tkdScreen" && typeof renderTkdScreen === "function") {
    renderTkdScreen();
  }

  document
    .querySelectorAll(".app-screen")
    .forEach((s) => s.classList.remove("active"));
  setTimeout(() => {
    document
      .querySelectorAll(".app-screen")
      .forEach((s) => (s.style.display = "none"));
    document.getElementById(id).style.display = "flex";
    setTimeout(() => document.getElementById(id).classList.add("active"), 10);
  }, 150);
}


const DEFAULT_ANNUAL_CHECKIN_BASELINES = {
  2026: 241,
};

function getAnnualCheckinBaselines() {
  try {
    const raw = localStorage.getItem("g_annual_checkin_baselines");
    if (raw) {
      const parsed = JSON.parse(raw);
      if (parsed && typeof parsed === "object") {
        return { ...DEFAULT_ANNUAL_CHECKIN_BASELINES, ...parsed };
      }
    }
  } catch (e) {}
  return { ...DEFAULT_ANNUAL_CHECKIN_BASELINES };
}

function saveAnnualCheckinBaselines(map) {
  localStorage.setItem("g_annual_checkin_baselines", JSON.stringify(map));
  scheduleCloudSync();
}

function getCheckinYear(item) {
  if (!item) return null;
  const iso = item.isoDate || brToISO(item.date);
  if (iso && iso.length >= 4) {
    const y = parseInt(iso.slice(0, 4), 10);
    if (!isNaN(y)) return y;
  }
  return null;
}

function getYearlyCheckinSummary(history) {
  const baselines = getAnnualCheckinBaselines();
  const currentYear = new Date().getFullYear();
  const countsByYear = {};

  Object.keys(baselines).forEach((yr) => {
    const yNum = Number(yr);
    if (!isNaN(yNum)) {
      countsByYear[yNum] = Number(baselines[yr]) || 0;
    }
  });

  if (countsByYear[currentYear] === undefined) {
    countsByYear[currentYear] = 0;
  }

  (Array.isArray(history) ? history : []).forEach((item) => {
    const y = getCheckinYear(item);
    if (y) {
      countsByYear[y] = (countsByYear[y] || 0) + 1;
    }
  });

  return {
    currentYear,
    currentYearTotal: countsByYear[currentYear] || 0,
    countsByYear,
    baselines,
  };
}

function openBaselineModal() {
  const currentYear = new Date().getFullYear();
  const baselines = getAnnualCheckinBaselines();
  const yearInput = document.getElementById("baselineYearInput");
  const countInput = document.getElementById("baselineCountInput");
  if (yearInput) yearInput.value = currentYear;
  if (countInput) countInput.value = baselines[currentYear] ?? 0;
  document.getElementById("baselineModal").classList.add("active");
}

function closeBaselineModal() {
  document.getElementById("baselineModal").classList.remove("active");
}

function onBaselineYearChange() {
  const year = parseInt(document.getElementById("baselineYearInput").value, 10);
  const baselines = getAnnualCheckinBaselines();
  document.getElementById("baselineCountInput").value =
    !isNaN(year) && baselines[year] !== undefined ? baselines[year] : 0;
}

function saveBaselineFromModal() {
  const year = parseInt(document.getElementById("baselineYearInput").value, 10);
  const count = Math.max(
    0,
    parseInt(document.getElementById("baselineCountInput").value, 10) || 0,
  );
  if (isNaN(year) || year < 2000 || year > 2100) {
    showToast("ANO INVÁLIDO!", 1500);
    return;
  }
  const baselines = getAnnualCheckinBaselines();
  baselines[year] = count;
  saveAnnualCheckinBaselines(baselines);
  closeBaselineModal();
  renderDashboard();
  showToast(`SALDO ${year} ATUALIZADO: ${count} CHECK-INS ✓`, 2200);
}

function renderDashboard() {
  const statsGrid = document.getElementById("dashStatsGrid");
  const prList = document.getElementById("prSummaryList");
  if (!statsGrid || !prList) return;

  const checkinHistory = getCheckinHistory();
  const streak = calculateStreak(checkinHistory);
  const yearly = getYearlyCheckinSummary(checkinHistory);

  let prRowsHtml = "";
  let totalPRs = 0;

  const uniqueExercises = new Set();
  Object.values(workoutData).forEach((day) => {
    day.exercises.forEach((ex) => uniqueExercises.add(ex.name));
  });

  uniqueExercises.forEach((name) => {
    const h = JSON.parse(localStorage.getItem(`gh_${name}`)) || [];
    const maxKg = h.length
      ? Math.max(...h.map((item) => Number(item.max) || 0))
      : 0;
    if (maxKg > 0) {
      totalPRs++;
      prRowsHtml += `
        <div class="pr-summary-row">
            <span>${name}</span>
            <span>${maxKg} KG</span>
        </div>`;
    }
  });

  statsGrid.innerHTML = `
    <div class="dash-stat-box dash-hud-card hud-cyan" onclick="openBaselineModal()" role="button" tabindex="0" title="Toque para ajustar o saldo inicial do ano">
        <div class="dash-hud-top">
            <span class="dash-hud-code">LOG // ${yearly.currentYear}</span>
            <svg class="dash-hud-icon" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.1" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">
                <rect x="3" y="4" width="18" height="17" rx="3"/>
                <line x1="8" y1="2.5" x2="8" y2="6"/>
                <line x1="16" y1="2.5" x2="16" y2="6"/>
                <line x1="3" y1="9.5" x2="21" y2="9.5"/>
                <polyline points="8.5 15 11 17.5 16 12.5"/>
            </svg>
        </div>
        <span class="dash-stat-label">Check-ins</span>
        <div class="dash-hud-value-row">
            <span class="dash-stat-value">${yearly.currentYearTotal}</span>
            <span class="dash-hud-unit">SESS</span>
        </div>
    </div>
    <div class="dash-stat-box dash-hud-card hud-amber">
        <div class="dash-hud-top">
            <span class="dash-hud-code">STRK // ON</span>
            <svg class="dash-hud-icon" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.1" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">
                <polygon points="13 2 3 14 11.5 14 10.5 22 21 10 12.5 10 13 2"/>
            </svg>
        </div>
        <span class="dash-stat-label">Sequência</span>
        <div class="dash-hud-value-row">
            <span class="dash-stat-value streak-accent">${streak}</span>
            <span class="dash-hud-unit">DIAS</span>
        </div>
    </div>
    <div class="dash-stat-box dash-hud-card hud-emerald">
        <div class="dash-hud-top">
            <span class="dash-hud-code">PEAK // PR</span>
            <svg class="dash-hud-icon" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.1" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">
                <polyline points="22 7 13.5 15.5 8.5 10.5 2 17"/>
                <polyline points="16 7 22 7 22 13"/>
            </svg>
        </div>
        <span class="dash-stat-label">Recordes</span>
        <div class="dash-hud-value-row">
            <span class="dash-stat-value">${totalPRs}</span>
            <span class="dash-hud-unit">PRs</span>
        </div>
    </div>`;

  const seasonsBox = document.getElementById("annualSeasonsBox");
  if (seasonsBox) {
    const sortedYears = Object.keys(yearly.countsByYear)
      .map(Number)
      .sort((a, b) => b - a);
    seasonsBox.innerHTML = sortedYears
      .map((yr) => {
        const isCurrent = yr === yearly.currentYear;
        const baseVal = Number(yearly.baselines[yr]) || 0;
        const appLogsCount = yearly.countsByYear[yr] - baseVal;
        const subNote =
          baseVal > 0
            ? ` (${baseVal} GymRats + ${appLogsCount} no app)`
            : "";
        return `
          <div class="season-archive-row ${isCurrent ? "current-season" : ""}">
            <div>
              <strong>TEMPORADA ${yr}</strong>
              ${isCurrent ? '<span class="season-tag-active">ATIVA</span>' : '<span class="season-tag-archived">ENCERRADA</span>'}
              <div class="season-sub-note">Zera automaticamente em 01/01/${yr + 1}${subNote}</div>
            </div>
            <div class="season-total-val">${yearly.countsByYear[yr]} <span>check-ins</span></div>
          </div>`;
      })
      .join("");
  }

  renderGymRatsCalendar();
  renderMeasurementsList();

  prList.innerHTML =
    prRowsHtml ||
    `<div class="pr-summary-row" style="justify-content:center;color:#a87a6b;">Finalize um treino para exibir seus recordes aqui.</div>`;
}

function exportBackup() {
  const backup = {};
  for (let i = 0; i < localStorage.length; i++) {
    const key = localStorage.key(i);
    if (key.startsWith("g_") || key.startsWith("gh_")) {
      backup[key] = localStorage.getItem(key);
    }
  }
  const jsonStr = JSON.stringify(backup);
  navigator.clipboard
    .writeText(jsonStr)
    .then(() => showToast("BACKUP COPIADO! COLE EM LOCAL SEGURO 📋", 2800))
    .catch(() => {
      prompt("Copie o código de backup abaixo:", jsonStr);
    });
}

function openImportModal() {
  document.getElementById("importJsonArea").value = "";
  document.getElementById("importModal").classList.add("active");
}

function closeImportModal() {
  document.getElementById("importModal").classList.remove("active");
}

function importBackup() {
  try {
    const raw = document.getElementById("importJsonArea").value.trim();
    const data = JSON.parse(raw);
    let count = 0;
    Object.keys(data).forEach((key) => {
      if (key.startsWith("g_") || key.startsWith("gh_")) {
        localStorage.setItem(key, data[key]);
        count++;
      }
    });
    closeImportModal();
    renderDietScreen();
    renderDashboard();
    if (typeof renderTkdScreen === "function") {
      renderTkdScreen();
    }
    scheduleCloudSync();
    showToast(`BACKUP RESTAURADO (${count} ITENS) ✓`, 2500);
  } catch (e) {
    showToast("CÓDIGO JSON INVÁLIDO!", 2000);
  }
}

function openDay(k) {
  currentDay = k;
  document.getElementById("mainHeader").style.display = "none";
  document.getElementById("mainNavContainer").style.display = "none";
  document.getElementById("homeScreen").classList.remove("active");
  document.getElementById("tkdScreen").classList.remove("active");
  document.getElementById("dietScreen").classList.remove("active");
  document.getElementById("dashboardScreen").classList.remove("active");

  setTimeout(() => {
    document.getElementById("homeScreen").style.display = "none";
    document.getElementById("tkdScreen").style.display = "none";
    document.getElementById("dietScreen").style.display = "none";
    document.getElementById("dashboardScreen").style.display = "none";
    document.getElementById("workoutScreen").style.display = "flex";
    document.getElementById("floatingDock").style.display = "flex";
    document.getElementById("workoutTitleDisplay").innerText =
      workoutData[k].dayName;
    renderWorkout(k);
    updateTelemetryHUD();
    window.scrollTo({ top: 0, behavior: "instant" });
    setTimeout(
      () => document.getElementById("workoutScreen").classList.add("active"),
      10,
    );
  }, 150);
}

function goHome() {
  const workoutScreen = document.getElementById("workoutScreen");
  const mainHeader = document.getElementById("mainHeader");
  const homeScreen = document.getElementById("homeScreen");
  const navContainer = document.getElementById("mainNavContainer");

  workoutScreen.classList.remove("active");
  document.getElementById("floatingDock").style.display = "none";

  setTimeout(() => {
    workoutScreen.style.display = "none";
    mainHeader.style.display = "block";
    homeScreen.style.display = "flex";
    navContainer.style.display = "grid";

    document
      .querySelectorAll(".nav-tab")
      .forEach((t) => t.classList.remove("active"));
    document.getElementById("tabTreinos").classList.add("active");

    initApp();

    window.scrollTo(0, 0);
    document.documentElement.scrollTop = 0;
    document.body.scrollTop = 0;
    homeScreen.scrollTop = 0;

    requestAnimationFrame(() => {
      window.scrollTo(0, 0);
      homeScreen.classList.add("active");
    });

    stopTimer();
  }, 150);
}

function buildStretchCard(title, items, prefix) {
  let itemsHtml = items
    .map((st, idx) => {
      const drawerId = `st_img_${prefix}_${idx}`;
      const imgBtn = st.img
        ? `<button type="button" class="btn-stretch-img" onclick="toggleImgDrawer('${drawerId}', this)">👁️ VER</button>`
        : "";
      const imgDrawer = st.img
        ? `<div class="img-drawer" id="${drawerId}" style="margin-top:6px;margin-bottom:0;">
             <img src="${st.img}" alt="${st.title}" loading="lazy" onerror="handleImgError(this, '${st.img}')" />
           </div>`
        : "";

      return `
      <div class="stretch-item">
          <div class="stretch-item-title">
              <span>${st.title}</span>
              <div class="stretch-badges-right">
                  <span class="stretch-item-time">${st.time}</span>
                  ${imgBtn}
              </div>
          </div>
          <div class="stretch-item-desc">${st.desc}</div>
          ${imgDrawer}
      </div>`;
    })
    .join("");

  return `
    <div class="stretch-card">
        <div class="stretch-header">${title}</div>
        <div class="stretch-list">${itemsHtml}</div>
    </div>`;
}

function toggleCardioDrawer() {
  const panel = document.getElementById("cardioDrawerPanel");
  const trigger = document.getElementById("cardioDrawerTrigger");
  const arrow = document.getElementById("cardioDrawerArrow");
  if (!panel) return;

  const isOpen = panel.classList.toggle("open");
  trigger.classList.toggle("open", isOpen);
  if (arrow) arrow.innerText = isOpen ? "▴" : "▾";
}

function selectCardioType(typeId) {
  localStorage.setItem(`g_${currentDay}_c_type`, typeId);
  scheduleCloudSync();
  const mod =
    cardioModalities.find((m) => m.id === typeId) || cardioModalities[0];

  document.querySelectorAll(".cardio-type-btn").forEach((btn) => {
    btn.classList.toggle("active", btn.dataset.type === typeId);
  });

  const selectedEl = document.getElementById("cardioSelectedDisplay");
  if (selectedEl) {
    selectedEl.innerHTML = `<span class="cyber-mod-icon-wrap">${mod.icon}</span> <span>${mod.label.toUpperCase()}</span>`;
  }

  toggleCardioDrawer();
}

function adjustCardioMetric(fieldId, delta) {
  const el = document.getElementById(fieldId);
  let val = parseInt(el.value) || 0;
  val = Math.max(0, val + delta);
  el.value = val;
  saveC();
}

function saveC() {
  const activeBtn = document.querySelector(".cardio-type-btn.active");
  const cType = activeBtn
    ? activeBtn.dataset.type
    : workoutData[currentDay].cardio.type;
  localStorage.setItem(`g_${currentDay}_c_type`, cType);
  localStorage.setItem(
    `g_${currentDay}_c_t`,
    document.getElementById("c_t").value,
  );
  localStorage.setItem(
    `g_${currentDay}_c_k`,
    document.getElementById("c_k").value,
  );
  scheduleCloudSync();
}

function addExtraSet(exIndex) {
  const currentList = JSON.parse(
    JSON.stringify(getExerciseSetsList(currentDay, exIndex)),
  );
  const lastSet = currentList[currentList.length - 1] || { kg: 20, reps: 10 };

  const lastKgEl = document.getElementById(
    `k_${exIndex}_${currentList.length - 1}`,
  );
  const lastRpEl = document.getElementById(
    `r_${exIndex}_${currentList.length - 1}`,
  );

  currentList.push({
    kg: lastKgEl ? parseFloat(lastKgEl.value) || lastSet.kg : lastSet.kg,
    reps: lastRpEl ? parseInt(lastRpEl.value) || lastSet.reps : lastSet.reps,
  });

  localStorage.setItem(
    `g_${currentDay}_e${exIndex}_sets`,
    JSON.stringify(currentList),
  );
  scheduleCloudSync();
  renderWorkout(currentDay);
  updateTelemetryHUD();
  showToast("+1 SÉRIE ADICIONADA", 1100);
}

function removeExtraSet(exIndex) {
  const defaultLen = workoutData[currentDay].exercises[exIndex].sets.length;
  const currentList = JSON.parse(
    JSON.stringify(getExerciseSetsList(currentDay, exIndex)),
  );
  if (currentList.length <= defaultLen) return;

  const removedIdx = currentList.length - 1;
  currentList.pop();
  localStorage.removeItem(`g_${currentDay}_e${exIndex}_s${removedIdx}`);
  localStorage.setItem(
    `g_${currentDay}_e${exIndex}_sets`,
    JSON.stringify(currentList),
  );
  scheduleCloudSync();
  renderWorkout(currentDay);
  updateTelemetryHUD();
  showToast("SÉRIE EXTRA REMOVIDA", 1100);
}

function renderWorkout(k) {
  const cont = document.getElementById("workoutView");
  cont.innerHTML = "";

  const d = workoutData[k];

  if (d.preStretch && d.preStretch.length > 0) {
    cont.innerHTML += buildStretchCard(
      "🥋 MOBILIDADE PRÉ-TREINO (CHUTES)",
      d.preStretch,
      "pre",
    );
  }

  d.exercises.forEach((ex, i) => {
    const setsArr = getExerciseSetsList(k, i);
    const defaultLen = ex.sets.length;
    const pr = getExercisePR(ex.name);
    const prHtml =
      pr && pr > 0
        ? `<span class="pr-tag" id="pr_badge_${i}">◆ RECORDE: ${pr} KG</span>`
        : `<span class="pr-tag empty" id="pr_badge_${i}">SEM RECORDE SALVO</span>`;

    const drawerId = `ex_img_${i}`;
    const imgBtnHtml = ex.img
      ? `<button type="button" class="btn-img-toggle" onclick="toggleImgDrawer('${drawerId}', this)"><svg class="ex-btn-svg" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.1" stroke-linecap="round" stroke-linejoin="round"><path d="M2 12s3.5-6 10-6 10 6 10 6-3.5 6-10 6-10-6-10-6Z"/><circle cx="12" cy="12" r="2.8"/></svg>EXECUÇÃO</button>`
      : "";

    const platesBtnHtml = ex.hasPlates
      ? `<button type="button" class="btn-plates" onclick="openPlateModal('${ex.name}', ${i})"><svg class="ex-btn-svg" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.1" stroke-linecap="round" stroke-linejoin="round"><rect x="2" y="9" width="3" height="6" rx="1"/><rect x="6" y="6" width="3" height="12" rx="1"/><line x1="9" y1="12" x2="15" y2="12"/><rect x="15" y="6" width="3" height="12" rx="1"/><rect x="19" y="9" width="3" height="6" rx="1"/></svg>ANILHAS</button>`
      : "";

    const imgDrawerHtml = ex.img
      ? `<div class="img-drawer" id="${drawerId}">
           <img src="${ex.img}" alt="${ex.name}" loading="lazy" onerror="handleImgError(this, '${ex.img}')" />
         </div>`
      : "";

    let noteHtml = ex.note ? `<div class="exercise-note">${ex.note}</div>` : "";

    let sHtml = `
      <div class="sets-header">
          <div>Série</div>
          <div>Carga (KG)</div>
          <div>Reps</div>
          <div>OK</div>
      </div>
      <div class="sets-list">`;

    setsArr.forEach((set, j) => {
      const s = JSON.parse(localStorage.getItem(`g_${k}_e${i}_s${j}`)) || {
        kg: set.kg,
        reps: set.reps,
        checked: false,
      };

      sHtml += `
        <div class="set-row ${s.checked ? "completed" : ""}" id="row_${i}_${j}">
            <div class="set-label">${j + 1}</div>
            
            <div class="control-group">
                <button type="button" class="btn-adjust" onclick="uV(${i},${j},'kg',-1)">-</button>
                <input type="number" class="val-input" id="k_${i}_${j}" value="${s.kg}" onchange="saveS(${i},${j})" step="1">
                <button type="button" class="btn-adjust" onclick="uV(${i},${j},'kg',1)">+</button>
            </div>
            
            <div class="control-group">
                <button type="button" class="btn-adjust" onclick="uV(${i},${j},'rp',-1)">-</button>
                <input type="number" class="val-input" id="r_${i}_${j}" value="${s.reps}" onchange="saveS(${i},${j})">
                <button type="button" class="btn-adjust" onclick="uV(${i},${j},'rp',1)">+</button>
            </div>
            
            <button type="button" class="check-btn ${s.checked ? "checked" : ""}" id="c_${i}_${j}" onclick="tC(${i},${j})">✓</button>
        </div>`;
    });
    sHtml += `</div>`;

    const removeExtraBtn =
      setsArr.length > defaultLen
        ? `<button type="button" class="btn-set-extra remove" onclick="removeExtraSet(${i})">- REMOVER EXTRA</button>`
        : "";

    cont.innerHTML += `
      <div class="exercise-card" id="ex_card_${i}">
          <div class="exercise-header-top">
              <div class="exercise-title-col">
                  <div class="exercise-name-row">
                      <span class="exercise-name">${ex.name}</span>
                      <span class="card-done-badge">✓ CONCLUÍDO</span>
                  </div>
                  ${prHtml}
              </div>
              <div class="exercise-actions-col">
                  <div class="action-mini-row">
                      ${platesBtnHtml}
                      ${imgBtnHtml}
                  </div>
                  <button type="button" class="btn-history" onclick="showH('${ex.name}')">📈 HISTÓRICO</button>
              </div>
          </div>
          ${imgDrawerHtml}
          ${noteHtml}
          ${sHtml}
          <div class="set-extra-controls">
              ${removeExtraBtn}
              <button type="button" class="btn-set-extra" onclick="addExtraSet(${i})">+ SÉRIE EXTRA</button>
          </div>
      </div>`;

    checkLiveExercisePR(i);
  });

  const savedType = localStorage.getItem(`g_${k}_c_type`) || d.cardio.type;
  const savedTime = localStorage.getItem(`g_${k}_c_t`) || d.cardio.time;
  const savedKcal = localStorage.getItem(`g_${k}_c_k`) || d.cardio.kcal;
  const activeMod =
    cardioModalities.find((m) => m.id === savedType) || cardioModalities[0];

  const modalitiesHtml = cardioModalities
    .map(
      (m) => `
      <button type="button" class="cardio-type-btn ${savedType === m.id ? "active" : ""}" data-type="${m.id}" onclick="selectCardioType('${m.id}')">
          <span class="c-icon">${m.icon}</span>
          <span class="c-name">${m.label}</span>
      </button>`,
    )
    .join("");

  cont.innerHTML += `
    <div class="cardio-card cardio-ecg-monitor">
        <div class="cardio-header">
            <span class="cyber-header-title">
                <svg class="cyber-card-svg cardio-ecg-icon" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.3" stroke-linecap="round" stroke-linejoin="round"><polyline points="2 12 6 12 8.5 5 11.5 19 14.5 9 17 12 22 12"/></svg>
                CARDIO PÓS-TREINO
            </span>
            <span class="cyber-tag-pill cardio-ecg-pill">BPM • AERÓBIO</span>
        </div>
        <div class="cardio-ecg-strip" aria-hidden="true">
            <svg viewBox="0 0 360 36" preserveAspectRatio="none" class="cardio-ecg-svg">
                <polyline class="cardio-ecg-line" points="0,20 45,20 55,15 62,20 75,20 82,25 89,4 97,32 104,16 112,20 155,20 165,15 172,20 185,20 192,25 199,4 207,32 214,16 222,20 265,20 275,15 282,20 295,20 302,25 309,4 317,32 324,16 332,20 360,20"/>
            </svg>
            <div class="cardio-ecg-scanner"></div>
        </div>
        
        <button type="button" class="cardio-drawer-trigger" id="cardioDrawerTrigger" onclick="toggleCardioDrawer()">
            <div class="cardio-selected-info" id="cardioSelectedDisplay">
                <span class="cyber-mod-icon-wrap">${activeMod.icon}</span> <span>${activeMod.label.toUpperCase()}</span>
            </div>
            <span class="cardio-drawer-hint">MODALIDADE <span id="cardioDrawerArrow">▾</span></span>
        </button>

        <div class="cardio-drawer-panel" id="cardioDrawerPanel">
            <div class="cardio-type-grid" style="margin-bottom:0;">
                ${modalitiesHtml}
            </div>
        </div>

        <div class="cardio-metrics-grid">
            <div class="cardio-metric-box">
                <div class="cardio-metric-label">
                    <span class="cyber-metric-title">
                        <svg class="cyber-mini-svg" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><circle cx="12" cy="13" r="8"/><path d="M12 9v4l2 2"/><path d="M5 3 2 6"/><path d="m22 6-3-3"/><path d="M10 2h4"/></svg>
                        TEMPO
                    </span>
                    <span>(MIN)</span>
                </div>
                <div class="cardio-stepper">
                    <button type="button" onclick="adjustCardioMetric('c_t', -1)">−</button>
                    <input type="number" id="c_t" value="${savedTime}" oninput="saveC()">
                    <button type="button" onclick="adjustCardioMetric('c_t', 1)">+</button>
                </div>
            </div>
            <div class="cardio-metric-box">
                <div class="cardio-metric-label">
                    <span class="cyber-metric-title">
                        <svg class="cyber-mini-svg accent-amber" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M8.5 14.5A2.5 2.5 0 0 0 11 12c0-1.38-.5-2-1-3-1.072-2.143-.224-4.054 2-6 .5 2.5 2 4.9 4 6.5 2 1.6 3 3.5 3 5.5a7 7 0 1 1-14 0c0-1.153.433-2.294 1-3a2.5 2.5 0 0 0 2.5 2.5z"/></svg>
                        CALORIAS
                    </span>
                    <span>(KCAL)</span>
                </div>
                <div class="cardio-stepper">
                    <button type="button" onclick="adjustCardioMetric('c_k', -10)">−</button>
                    <input type="number" id="c_k" value="${savedKcal}" oninput="saveC()">
                    <button type="button" onclick="adjustCardioMetric('c_k', 10)">+</button>
                </div>
            </div>
        </div>
    </div>`;

  if (d.postStretch && d.postStretch.length > 0) {
    cont.innerHTML += buildStretchCard(
      "ELASTICIDADE PÓS-TREINO • TIMER 45s/60s",
      d.postStretch,
      "post",
    );
  }

  cont.innerHTML += `
    <div class="workout-photo-card" id="workoutPhotoCard">
        <div class="workout-photo-card-header">
            <span class="cyber-header-title">
                <svg class="cyber-card-svg accent-cyan" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M23 19a2 2 0 0 1-2 2H3a2 2 0 0 1-2-2V8a2 2 0 0 1 2-2h4l2-3h6l2 3h4a2 2 0 0 1 2 2z"/><circle cx="12" cy="13" r="4"/></svg>
                FOTO DO TREINO
            </span>
            <span class="cyber-tag-pill">OPCIONAL</span>
        </div>
        <p class="cyber-card-subtext">
            Anexe o registro visual da sessão para sincronizar com o calendário GymRats.
        </p>
        <div class="photo-attach-box" style="margin-bottom:0;">
            <label class="photo-attach-btn cyber-upload-zone" for="workoutPhotoInput">
                <svg class="cyber-btn-svg" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><rect x="3" y="3" width="18" height="18" rx="2" ry="2"/><circle cx="8.5" cy="8.5" r="1.5"/><polyline points="21 15 16 10 5 21"/></svg>
                <span>CAPTURAR OU SELECIONAR IMAGEM</span>
            </label>
            <div class="photo-preview-wrap" id="workoutPhotoPreviewWrap" style="display:${getPendingPhoto("workout") ? "flex" : "none"}">
                <img id="workoutPhotoPreviewImg" src="${getPendingPhoto("workout") || ""}" alt="Foto do Treino" />
                <button type="button" class="btn-remove-photo" onclick="clearPendingPhoto('workout')">✕ REMOVER</button>
            </div>
        </div>
    </div>

    <div class="workout-end-actions-card" id="workoutEndActionsCard">
        <div class="workout-end-actions-header">
            <span class="cyber-header-title">
                <svg class="cyber-card-svg accent-emerald" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round"><polyline points="22 12 18 12 15 21 9 3 6 12 2 12"/></svg>
                Concluir sessão
            </span>
            <span class="cyber-tag-pill status-sync">GymRats Sync</span>
        </div>
        <div class="cyber-action-matrix">
            <button type="button" class="action-btn btn-save cyber-btn-primary" onclick="finishCurrentWorkout()">
                <svg class="cyber-btn-svg" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.6" stroke-linecap="round" stroke-linejoin="round"><polyline points="20 6 9 17 4 12"/></svg>
                <span>Finalizar e Salvar</span>
            </button>
            <div class="cyber-secondary-row">
                <button type="button" class="action-btn btn-reset cyber-btn-ghost" onclick="resetWorkout()">
                    <svg class="cyber-btn-svg" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M3 12a9 9 0 1 0 9-9 9.75 9.75 0 0 0-6.74 2.74L3 8"/><path d="M3 3v5h5"/></svg>
                    <span>Nova sessão</span>
                </button>
                <button type="button" class="action-btn btn-copy cyber-btn-cyan-outline" onclick="copyWorkoutReport()">
                    <svg class="cyber-btn-svg" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><rect x="9" y="9" width="13" height="13" rx="2" ry="2"/><path d="M5 15H4a2 2 0 0 1-2-2V4a2 2 0 0 1 2-2h9a2 2 0 0 1 2 2v1"/></svg>
                    <span>Copiar log</span>
                </button>
            </div>
        </div>
    </div>`;

}

function uV(i, j, f, d) {
  const inpt = document.getElementById(`${f[0]}_${i}_${j}`);
  let v = parseFloat(inpt.value.replace(",", ".")) || 0;
  v = Math.max(0, v + d);
  inpt.value = Number.isInteger(v) ? v : v.toFixed(1);
  saveS(i, j);
  checkLiveExercisePR(i);
  updateTelemetryHUD();
}

function tC(i, j) {
  const btn = document.getElementById(`c_${i}_${j}`);
  const row = document.getElementById(`row_${i}_${j}`);

  row.classList.remove("completed");

  btn.classList.toggle("checked");
  saveS(i, j);

  if (btn.classList.contains("checked")) {
    row.classList.add("completed");
    const isNewPR = checkLiveExercisePR(i);
    if (isNewPR) {
      showToast("🔥 NOVO RECORDE PESSOAL BATIDO!", 1800);
    } else {
      showToast("SÉRIE COMPUTADA ✓", 900);
    }
  } else {
    checkLiveExercisePR(i);
  }

  updateTelemetryHUD();
}

function saveS(i, j) {
  const kg =
    parseFloat(
      document.getElementById(`k_${i}_${j}`).value.replace(",", "."),
    ) || 0;
  const reps = parseInt(document.getElementById(`r_${i}_${j}`).value) || 0;
  const chk = document
    .getElementById(`c_${i}_${j}`)
    .classList.contains("checked");
  localStorage.setItem(
    `g_${currentDay}_e${i}_s${j}`,
    JSON.stringify({ kg, reps, checked: chk }),
  );
  scheduleCloudSync();
}

function resetWorkout() {
  if (
    confirm(
      `Iniciar NOVA SESSÃO de ${workoutData[currentDay].dayName}?

Isso desmarca os ✓ mantendo suas últimas cargas salvas.`,
    )
  ) {
    workoutData[currentDay].exercises.forEach((ex, i) => {
      const setsArr = getExerciseSetsList(currentDay, i);
      setsArr.forEach((s, j) => {
        const currentKg =
          parseFloat(
            document.getElementById(`k_${i}_${j}`).value.replace(",", "."),
          ) || s.kg;
        const currentReps =
          parseInt(document.getElementById(`r_${i}_${j}`).value) || s.reps;

        localStorage.setItem(
          `g_${currentDay}_e${i}_s${j}`,
          JSON.stringify({ kg: currentKg, reps: currentReps, checked: false }),
        );
      });
    });

    scheduleCloudSync();
    stopTimer();
    renderWorkout(currentDay);
    updateTelemetryHUD();
    showToast("NOVA SESSÃO PRONTA (CARGAS MANTIDAS) ⚡", 2000);
  }
}

function copyWorkoutReport() {
  let r = `*HUD CYBERGYM: ${workoutData[currentDay].dayName.toUpperCase()}*
`;

  workoutData[currentDay].exercises.forEach((ex, i) => {
    const setsArr = getExerciseSetsList(currentDay, i);
    r += `
- ${ex.name}:`;
    setsArr.forEach((s, j) => {
      const done = document
        .getElementById(`c_${i}_${j}`)
        .classList.contains("checked")
        ? "✓"
        : "○";
      r += `
- S${j + 1}: ${document.getElementById(`k_${i}_${j}`).value}kg x ${document.getElementById(`r_${i}_${j}`).value} (${done})`;
    });
  });

  const activeBtn = document.querySelector(".cardio-type-btn.active");
  const cType = activeBtn
    ? activeBtn.dataset.type
    : workoutData[currentDay].cardio.type;
  const cTime = document.getElementById("c_t").value;
  const cKcal = document.getElementById("c_k").value;

  r += `

⚡ *Cardio Pós-Treino (${cType}):* ${cTime} min • ${cKcal} kcal`;

  navigator.clipboard
    .writeText(r)
    .then(() => showToast("RELATÓRIO COPIADO!", 2000));
}

async function finishCurrentWorkout() {
  const photoData = getPendingPhoto("workout");
  const saved = saveWorkoutHistory(photoData);
  if (saved) {
    clearPendingPhoto("workout");
    if (currentCloudUser && typeof pushToFirestore === "function") {
      clearTimeout(cloudSyncDebounce);
      await pushToFirestore(false);
    }
  }
}

function saveWorkoutHistory(photoData = null) {
  const date = new Date().toLocaleDateString("pt-BR");
  const todayISO = getTodayISO();
  const d = workoutData[currentDay];
  let count = 0;
  let totalVolume = 0;

  d.exercises.forEach((ex, i) => {
    const setsArr = getExerciseSetsList(currentDay, i);
    let max = 0,
      ok = false;

    setsArr.forEach((s, j) => {
      const item = JSON.parse(
        localStorage.getItem(`g_${currentDay}_e${i}_s${j}`),
      );
      if (item && item.checked) {
        ok = true;
        if (item.kg > max) max = item.kg;
        totalVolume += (Number(item.kg) || 0) * (Number(item.reps) || 0);
      }
    });

    if (ok) {
      let h = JSON.parse(localStorage.getItem(`gh_${ex.name}`)) || [];
      let t = h.find((e) => e.date === date);

      if (t) {
        t.max = Math.max(t.max, max);
      } else {
        h.push({ date: date, max: max });
      }

      localStorage.setItem(`gh_${ex.name}`, JSON.stringify(h));
      checkLiveExercisePR(i);
      count++;
    }
  });

  if (count > 0) {
    const activeBtn = document.querySelector(".cardio-type-btn.active");
    const cType = activeBtn ? activeBtn.dataset.type : d.cardio.type;
    const cTime = document.getElementById("c_t")
      ? document.getElementById("c_t").value
      : d.cardio.time;
    const letterMatch = d.dayName.match(/Treino\s+([A-E])/i);
    const badgeLetter = letterMatch ? letterMatch[1].toUpperCase() : "✓";

    const checkinHistory = getCheckinHistory();
    const existingIdx = checkinHistory.findIndex(
      (c) => c.isoDate === todayISO && c.badge === badgeLetter && !c.isManual,
    );

    const prevPhoto =
      existingIdx !== -1 ? checkinHistory[existingIdx].photo || null : null;

    const entryData = {
      id:
        existingIdx !== -1
          ? checkinHistory[existingIdx].id
          : `chk_${Date.now()}`,
      isoDate: todayISO,
      date: date,
      badge: badgeLetter,
      title: `${d.dayName} (${d.region})`,
      details: `${count} exercícios • ${totalVolume.toLocaleString("pt-BR")} kg movidos • Cardio: ${cType} (${cTime} min)`,
      isManual: false,
      photo: photoData || prevPhoto,
    };

    if (existingIdx !== -1) {
      checkinHistory[existingIdx] = entryData;
    } else {
      checkinHistory.unshift(entryData);
    }
    saveCheckinHistory(checkinHistory);

    selectedCalDateISO = todayISO;
    calViewYear = new Date().getFullYear();
    calViewMonth = new Date().getMonth();

    showToast(`CHECK-IN ${d.dayName.toUpperCase()} REGISTRADO! 🚀`, 3000);
    return true;
  } else {
    showToast("MARQUE AO MENOS UMA SÉRIE PARA SALVAR", 2500);
    return false;
  }
}

function openPlateModal(exName, exIndex) {
  document.getElementById("plateModalTitle").innerText = exName;
  const setsArr = getExerciseSetsList(currentDay, exIndex);
  let maxKg = 0;
  setsArr.forEach((s, j) => {
    const val =
      parseFloat(document.getElementById(`k_${exIndex}_${j}`).value) || 0;
    if (val > maxKg) maxKg = val;
  });

  document.getElementById("plateTargetInput").value = maxKg || 60;
  document.getElementById("barWeightSelect").value =
    exName.includes("Leg Press") || exName.includes("Hack") ? "0" : "20";
  calculatePlates();
  document.getElementById("plateModal").classList.add("active");
}

function closePlateModal() {
  document.getElementById("plateModal").classList.remove("active");
}

function calculatePlates() {
  const target =
    parseFloat(document.getElementById("plateTargetInput").value) || 0;
  const bar = parseFloat(document.getElementById("barWeightSelect").value) || 0;
  const box = document.getElementById("plateResultBox");

  let perSide = (target - bar) / 2;
  if (perSide <= 0) {
    box.innerHTML = `<div class="plate-side-title">Apenas o peso da barra/aparelho</div>`;
    return;
  }

  const available = [25, 20, 15, 10, 5, 3, 2, 1];
  const plates = [];
  let rem = perSide;

  available.forEach((p) => {
    while (rem >= p - 0.01) {
      plates.push(p);
      rem -= p;
    }
  });

  box.innerHTML = `
    <div class="plate-side-title">Colocar ${perSide} KG de CADA LADO:</div>
    <div class="plate-pills">
      ${plates.map((p) => `<span class="plate-chip">${p} kg</span>`).join("")}
    </div>`;
}

function showH(name) {
  currentEx = name;
  document.getElementById("historyTitle").innerText = name;
  document.getElementById("manualKgInput").value = "";

  const h = JSON.parse(localStorage.getItem(`gh_${name}`)) || [];
  const list = document.getElementById("historyList");
  list.innerHTML = "";

  if (!h.length) {
    list.innerHTML =
      '<div class="history-item" style="justify-content:center;color:#a87a6b;">Sem registros ainda</div>';
  } else {
    [...h].reverse().forEach((e) => {
      list.innerHTML += `<div class="history-item"><span>${e.date}</span><span>${e.max} KG</span></div>`;
    });
  }

  document.getElementById("historyModal").classList.add("active");
}

function addManualWeight() {
  const v = parseFloat(
    document.getElementById("manualKgInput").value.replace(",", "."),
  );
  if (isNaN(v) || v <= 0) {
    showToast("VALOR INVÁLIDO!", 1500);
    return;
  }

  const date = new Date().toLocaleDateString("pt-BR");
  let h = JSON.parse(localStorage.getItem(`gh_${currentEx}`)) || [];
  let t = h.find((e) => e.date === date);

  if (t) {
    t.max = Math.max(t.max, v);
  } else {
    h.push({ date: date, max: v });
  }

  localStorage.setItem(`gh_${currentEx}`, JSON.stringify(h));
  scheduleCloudSync();
  showToast(`CARGA DE ${v}KG GRAVADA!`, 2000);
  showH(currentEx);

  if (currentDay) {
    const idx = workoutData[currentDay].exercises.findIndex(
      (e) => e.name === currentEx,
    );
    if (idx !== -1) {
      checkLiveExercisePR(idx);
    }
  }
}

function closeHistory() {
  document.getElementById("historyModal").classList.remove("active");
}

function showToast(m, d = 1600) {
  const t = document.getElementById("toast");
  t.innerText = m;
  t.classList.add("show");
  setTimeout(() => t.classList.remove("show"), d);
}

let tmr;
let end = 0;

function startTimer(s) {
  unlockAudio();
  clearInterval(tmr);
  requestWakeLock();
  end = Date.now() + s * 1000;
  const disp = document.getElementById("timerDisplay");
  disp.classList.add("running");

  tmr = setInterval(() => {
    let r = end - Date.now();
    if (r <= 0) {
      clearInterval(tmr);
      disp.innerText = "00:00:00";
      disp.classList.remove("running");
      end = 0;
      playSynthBell();
      if (navigator.vibrate) navigator.vibrate([500, 200, 500]);
      releaseWakeLock();
    } else {
      let m = Math.floor(r / 60000)
        .toString()
        .padStart(2, "0");
      let sc = Math.floor((r % 60000) / 1000)
        .toString()
        .padStart(2, "0");
      let ms = Math.floor((r % 1000) / 10)
        .toString()
        .padStart(2, "0");
      disp.innerText = `${m}:${sc}:${ms}`;
    }
  }, 16);
}

function stopTimer() {
  clearInterval(tmr);
  end = 0;
  const disp = document.getElementById("timerDisplay");
  disp.innerText = "00:00:00";
  disp.classList.remove("running");
  releaseWakeLock();
}

document.addEventListener("visibilitychange", () => {
  if (document.visibilityState === "visible" && end > 0) {
    if (Date.now() >= end) {
      clearInterval(tmr);
      stopTimer();
      playSynthBell();
    } else {
      requestWakeLock();
    }
  }
});

const FIREBASE_CONFIG = {
  apiKey: "AIzaSyAoT05zjZH9W9fdmNeCGCppJwGeEJTxXos",
  authDomain: "cybergym-matheus-ortiz.firebaseapp.com",
  projectId: "cybergym-matheus-ortiz",
  storageBucket: "cybergym-matheus-ortiz.firebasestorage.app",
  messagingSenderId: "867243931319",
  appId: "1:867243931319:web:e666e71d57ab6e024a7f32",
  measurementId: "G-Z5Q9Q7D83K",
};

let fbApp = null;
let fbAuth = null;
let fbDb = null;
let currentCloudUser = null;

function isFirebaseConfigured() {
  return Boolean(
    FIREBASE_CONFIG &&
      FIREBASE_CONFIG.apiKey &&
      FIREBASE_CONFIG.projectId &&
      FIREBASE_CONFIG.appId,
  );
}

function updateCloudUI(statusText, infoText, loggedIn, isError = false) {
  const statusEl = document.getElementById("cloudSyncStatus");
  const infoEl = document.getElementById("cloudUserInfo");
  const loggedOutBox = document.getElementById("cloudLoggedOutActions");
  const loggedInBox = document.getElementById("cloudLoggedInActions");

  if (statusEl) {
    statusEl.innerText = statusText;
    statusEl.style.background = "";
    statusEl.style.color = "";
    if (isError) {
      statusEl.classList.remove("active-checkin");
      statusEl.style.background = "rgba(255, 59, 92, 0.2)";
      statusEl.style.color = "#ff6b84";
    } else if (loggedIn) {
      statusEl.classList.add("active-checkin");
    } else {
      statusEl.classList.remove("active-checkin");
    }
  }

  if (infoEl && infoText) {
    infoEl.innerText = infoText;
  }

  if (loggedOutBox && loggedInBox) {
    loggedOutBox.style.display = loggedIn ? "none" : "grid";
    loggedInBox.style.display = loggedIn ? "grid" : "none";
  }
}

function renderConnectedCloudBanner(syncTs) {
  if (!currentCloudUser) return;
  const userLabel =
    currentCloudUser.displayName || currentCloudUser.email || "Usuário Google";
  const lastSyncStr = formatSyncTimestamp(
    syncTs || localStorage.getItem("g_last_cloud_sync_time"),
  );
  const infoMsg = lastSyncStr
    ? `Conta: ${userLabel} • Última sincronização: ${lastSyncStr}`
    : `Conta: ${userLabel} • Sincronização automática ativa`;
  updateCloudUI("ATIVO • SINCRONIZADO", infoMsg, true, false);
}

function initFirebaseCloud() {
  if (
    !isFirebaseConfigured() ||
    typeof window.firebase === "undefined" ||
    !window.firebase.apps
  ) {
    updateCloudUI(
      "LOCAL / SEM CHAVE",
      "Modo offline ativo. Configure FIREBASE_CONFIG em script.js para habilitar o login Google na nuvem.",
      false,
    );
    return;
  }

  try {
    if (!window.firebase.apps.length) {
      fbApp = window.firebase.initializeApp(FIREBASE_CONFIG);
    } else {
      fbApp = window.firebase.app();
    }
    fbAuth = window.firebase.auth();
    fbDb = window.firebase.firestore();

    fbAuth.onAuthStateChanged(async (user) => {
      currentCloudUser = user || null;
      if (user) {
        renderConnectedCloudBanner();
        await syncCloudOnAuth();
      } else {
        updateCloudUI(
          "OFFLINE / LOCAL",
          "Conecte sua conta Google para sincronizar treinos, Taekwondo, check-ins, fotos, PRs e medidas automaticamente entre dispositivos.",
          false,
        );
      }
    });
  } catch (err) {
    updateCloudUI(
      "ERRO NUVEM",
      `Não foi possível inicializar o Firebase (${err.code || err.message}).`,
      false,
      true,
    );
  }
}

function collectLocalAppData() {
  const payload = {};
  for (let i = 0; i < localStorage.length; i++) {
    const key = localStorage.key(i);
    if (
      key &&
      key !== "g_last_local_update" &&
      key !== "g_last_cloud_sync_time" &&
      (key.startsWith("g_") || key.startsWith("gh_"))
    ) {
      payload[key] = localStorage.getItem(key);
    }
  }

  let serialized = JSON.stringify(payload);
  if (serialized.length > 850000 && payload.g_checkin_history) {
    try {
      const hist = JSON.parse(payload.g_checkin_history);
      if (Array.isArray(hist)) {
        const trimmedHist = hist.map((item, idx) =>
          idx >= 5 ? { ...item, photo: null } : item,
        );
        payload.g_checkin_history = JSON.stringify(trimmedHist);
        serialized = JSON.stringify(payload);
      }
    } catch (e) {}
  }

  if (serialized.length > 920000 && payload.g_checkin_history) {
    try {
      const hist = JSON.parse(payload.g_checkin_history);
      if (Array.isArray(hist)) {
        payload.g_checkin_history = JSON.stringify(
          hist.map((item) => ({ ...item, photo: null })),
        );
      }
    } catch (e) {}
  }

  return payload;
}

function applyCloudDataToLocal(data) {
  if (!data || typeof data !== "object") return;
  Object.keys(data).forEach((key) => {
    if (
      key !== "g_last_local_update" &&
      key !== "g_last_cloud_sync_time" &&
      (key.startsWith("g_") || key.startsWith("gh_")) &&
      typeof data[key] === "string"
    ) {
      localStorage.setItem(key, data[key]);
    }
  });
  renderDietScreen();
  renderDashboard();
  if (typeof renderTkdScreen === "function") {
    renderTkdScreen();
  }
}

async function syncCloudOnAuth() {
  if (!fbDb || !currentCloudUser) return false;
  try {
    const userDocRef = fbDb.collection("users").doc(currentCloudUser.uid);
    const docSnap = await userDocRef.get();

    const localUpdatedAt =
      Number(localStorage.getItem("g_last_local_update")) || 0;

    if (docSnap.exists) {
      const remote = docSnap.data() || {};
      const remoteData = remote.data || remote.payload || null;
      const remoteUpdatedAt = Number(remote.updatedAt) || 0;

      if (
        localUpdatedAt > remoteUpdatedAt &&
        Object.keys(collectLocalAppData()).length > 0
      ) {
        await pushToFirestore(true);
      } else if (remoteData) {
        applyCloudDataToLocal(remoteData);
        const syncTime = remoteUpdatedAt || Date.now();
        localStorage.setItem("g_last_local_update", String(syncTime));
        localStorage.setItem("g_last_cloud_sync_time", String(syncTime));
        renderConnectedCloudBanner(syncTime);
      }
    } else {
      await pushToFirestore(true);
    }
    return true;
  } catch (err) {
    const errCode = err && err.code ? err.code : "erro-leitura";
    updateCloudUI(
      "ERRO DE PERMISSÃO",
      `Falha ao ler nuvem (${errCode}). Verifique sua conta Google ou regras do Firestore.`,
      true,
      true,
    );
    return false;
  }
}

async function pushToFirestore(silent = false) {
  if (!fbDb || !currentCloudUser) return false;
  try {
    const data = collectLocalAppData();
    const nowTs = Date.now();
    await fbDb
      .collection("users")
      .doc(currentCloudUser.uid)
      .set(
        {
          displayName: currentCloudUser.displayName || "",
          email: currentCloudUser.email || "",
          data,
          updatedAt: nowTs,
        },
        { merge: true },
      );

    localStorage.setItem("g_last_local_update", String(nowTs));
    localStorage.setItem("g_last_cloud_sync_time", String(nowTs));
    renderConnectedCloudBanner(nowTs);

    if (!silent) {
      showToast("DADOS SINCRONIZADOS NA NUVEM ✓", 2000);
    }
    return true;
  } catch (err) {
    const errCode = err && err.code ? err.code : "erro-envio";
    const userLabel =
      currentCloudUser.displayName || currentCloudUser.email || "Conta Google";
    updateCloudUI(
      "ERRO AO SINCRONIZAR",
      `${userLabel} • Falha (${errCode}). Toque em SINCRONIZAR AGORA.`,
      true,
      true,
    );
    if (!silent) {
      showToast(`FALHA NA NUVEM: ${errCode.toUpperCase()}`, 2600);
    }
    return false;
  }
}

async function loginWithGoogle() {
  if (!isFirebaseConfigured()) {
    showToast("CONFIGURE O FIREBASE_CONFIG NO SCRIPT.JS", 2600);
    return;
  }

  try {
    if (!fbAuth) initFirebaseCloud();
    const provider = new window.firebase.auth.GoogleAuthProvider();
    await fbAuth.signInWithPopup(provider);
  } catch (err) {
    const errCode = err && err.code ? err.code : "";
    showToast(`LOGIN GOOGLE BLOQUEADO ${errCode}`, 2400);
  }
}

async function logoutGoogle() {
  try {
    if (fbAuth) {
      await fbAuth.signOut();
    }
    currentCloudUser = null;
    updateCloudUI(
      "OFFLINE / LOCAL",
      "Desconectado da conta Google. Seus dados continuam salvos neste aparelho.",
      false,
    );
    showToast("VOCÊ SAIU DA CONTA GOOGLE", 1800);
  } catch (err) {
    showToast("ERRO AO SAIR DA CONTA", 1800);
  }
}

async function manualCloudSync() {
  if (!currentCloudUser) {
    showToast("ENTRE COM O GOOGLE PRIMEIRO", 1800);
    return;
  }
  await pushToFirestore(false);
}

window.loginWithGoogle = loginWithGoogle;
window.logoutGoogle = logoutGoogle;
window.manualCloudSync = manualCloudSync;
window.pushToFirestore = pushToFirestore;

document.addEventListener("DOMContentLoaded", () => {
  initApp();
  initFirebaseCloud();
});


/* =========================================================
   CYBERHUD TKD VISUAL SYNC (v4.7.0)
   Sincroniza energia da faixa ativa, segmentos de prontidão
   e estado de 100% sem alterar tkd.js
   ========================================================= */
function syncTkdCyberHudVisuals() {
  const tkdScreen = document.getElementById("tkdScreen");
  const beltCard = document.getElementById("tkdBeltCard");
  if (!tkdScreen || !beltCard) return;

  // 1. Detectar cor dominante da faixa atual
  const beltNameEl = document.getElementById("tkdCurrentBeltName");
  const beltVisEl = document.getElementById("tkdCurrentBeltVisual");
  const rawName = (beltNameEl ? beltNameEl.innerText : "").toUpperCase();

  let glowRgb = "0, 229, 255"; // padrão ciano/branca
  if (rawName.includes("CINZA")) glowRgb = "168, 184, 204";
  else if (rawName.includes("AMAREL")) glowRgb = "255, 214, 10";
  else if (rawName.includes("VERDE")) glowRgb = "0, 230, 118";
  else if (rawName.includes("AZUL")) glowRgb = "41, 121, 255";
  else if (rawName.includes("VERMELH")) glowRgb = "255, 42, 85";
  else if (rawName.includes("PRET") || rawName.includes("DAN")) glowRgb = "255, 196, 0";
  else if (beltVisEl && beltVisEl.style.backgroundColor) {
    const m = beltVisEl.style.backgroundColor.match(/\d+,\s*\d+,\s*\d+/);
    if (m) glowRgb = m[0];
  }

  tkdScreen.style.setProperty("--tkd-belt-rgb", glowRgb);

  // 2. Atualizar os 10 blocos segmentados de prontidão técnica
  const pctEl = document.getElementById("tkdReadinessPct");
  const segWrap = document.getElementById("tkdHudSegments");
  const promoteBtn = beltCard.querySelector(".tkd-belt-controls button");

  if (pctEl && segWrap) {
    const pctNum = Math.max(
      0,
      Math.min(100, parseInt(pctEl.innerText.replace(/[^0-9]/g, ""), 10) || 0),
    );
    const activeBlocks = Math.round(pctNum / 10);
    const blocks = segWrap.querySelectorAll("span");
    blocks.forEach((b, idx) => {
      b.classList.toggle("active", idx < activeBlocks);
      b.classList.toggle("complete", pctNum >= 100);
    });

    if (promoteBtn) {
      promoteBtn.classList.toggle("tkd-ready-pulse", pctNum >= 100);
    }
  }
}

window.addEventListener("load", () => {
  syncTkdCyberHudVisuals();
  const tkdScreen = document.getElementById("tkdScreen");
  if (tkdScreen && typeof MutationObserver !== "undefined") {
    let scheduled = false;
    const obs = new MutationObserver(() => {
      if (scheduled) return;
      scheduled = true;
      requestAnimationFrame(() => {
        scheduled = false;
        syncTkdCyberHudVisuals();
      });
    });
    obs.observe(tkdScreen, {
      childList: true,
      subtree: true,
      characterData: true,
      attributes: true,
      attributeFilter: ["style", "class"],
    });
  }
});


/* =========================================================
   CHIPS RÁPIDOS DE FOCO & CATEGORIZAÇÃO TÉCNICA TKD (v4.7.1)
   ========================================================= */
function applyTkdQuickFocus(focusText) {
  const input = document.getElementById("tkdSessionFocusInput");
  if (!input) return;
  const currentVal = input.value.trim();
  if (!currentVal) {
    input.value = focusText;
  } else if (!currentVal.includes(focusText)) {
    input.value = `${currentVal} • ${focusText}`;
  }
  document.querySelectorAll(".tkd-focus-chip").forEach((btn) => {
    btn.classList.toggle("active", input.value.includes(btn.innerText.trim()));
  });
}

const KOREAN_NUMBERS_DATA = [
  { num: 1, hangul: "하나", roman: "HANA" },
  { num: 2, hangul: "둘", roman: "DUL" },
  { num: 3, hangul: "셋", roman: "SET" },
  { num: 4, hangul: "넷", roman: "NET" },
  { num: 5, hangul: "다섯", roman: "DASEOT" },
  { num: 6, hangul: "여섯", roman: "YEOSEOT" },
  { num: 7, hangul: "일곱", roman: "ILGOP" },
  { num: 8, hangul: "여덟", roman: "YEODEOL" },
  { num: 9, hangul: "아홉", roman: "AHOP" },
  { num: 10, hangul: "열", roman: "YEOL" },
];

let krSeqTimer = null;
let krSeqActive = false;
let krCachedVoice = null;

function getBestKoreanVoice() {
  if (!("speechSynthesis" in window)) return null;
  if (krCachedVoice) return krCachedVoice;
  const voices = window.speechSynthesis.getVoices() || [];
  if (!voices.length) return null;

  // Prefer natural/neural/Google/Samsung ko-KR voices over robotic defaults
  const koVoices = voices.filter((v) =>
    (v.lang || "").toLowerCase().startsWith("ko")
  );
  if (!koVoices.length) return null;

  const preferred =
    koVoices.find((v) => /natural|neural|google|yuna|sora|heami|samsung/i.test(v.name) && v.lang.toLowerCase() === "ko-kr") ||
    koVoices.find((v) => v.lang.toLowerCase() === "ko-kr") ||
    koVoices[0];

  krCachedVoice = preferred;
  return preferred;
}

// Preload voices as soon as Android Chrome / iOS Safari finishes loading them
if (typeof window !== "undefined" && "speechSynthesis" in window) {
  window.speechSynthesis.onvoiceschanged = () => {
    krCachedVoice = null;
    getBestKoreanVoice();
  };
  getBestKoreanVoice();
}

function highlightKrNumberBtn(num) {
  document.querySelectorAll(".tkd-kr-num-btn").forEach((btn) => {
    btn.classList.toggle("speaking", Number(btn.dataset.num) === Number(num));
  });
}

function speakKoreanNumber(num, hangul, roman, onDoneCallback) {
  highlightKrNumberBtn(num);
  const calloutEl = document.getElementById("tkdKrCalloutText");
  if (calloutEl) {
    calloutEl.textContent = `${String(num).padStart(2, "0")} • ${hangul} (${roman})`;
  }

  let finished = false;
  const finish = () => {
    if (finished) return;
    finished = true;
    highlightKrNumberBtn(0);
    if (typeof onDoneCallback === "function") onDoneCallback();
  };

  try {
    if ("speechSynthesis" in window) {
      window.speechSynthesis.cancel();
      const utter = new SpeechSynthesisUtterance(hangul);
      utter.lang = "ko-KR";
      const voice = getBestKoreanVoice();
      if (voice) utter.voice = voice;
      utter.rate = 1.05;
      utter.pitch = 1.0;
      utter.volume = 1.0;
      utter.onend = () => finish();
      utter.onerror = () => finish();
      window.speechSynthesis.speak(utter);
      // Failsafe timeout only in case Android speech engine hangs
      krSeqTimer = setTimeout(() => finish(), 1450);
      return;
    }
  } catch {}

  krSeqTimer = setTimeout(() => finish(), 700);
}

function stopKoreanCountSequence() {
  krSeqActive = false;
  if (krSeqTimer) {
    clearTimeout(krSeqTimer);
    krSeqTimer = null;
  }
  try {
    if ("speechSynthesis" in window) window.speechSynthesis.cancel();
  } catch {}
  highlightKrNumberBtn(0);
  const btn = document.getElementById("tkdCountSeqBtn");
  if (btn) btn.textContent = "▶ CONTAR 1–10";
}

function playKoreanCountSequence() {
  const btn = document.getElementById("tkdCountSeqBtn");
  if (krSeqActive) {
    stopKoreanCountSequence();
    return;
  }

  krSeqActive = true;
  if (btn) btn.textContent = "⏹ PARAR";
  let idx = 0;

  const step = () => {
    if (!krSeqActive) return;
    if (idx >= KOREAN_NUMBERS_DATA.length) {
      stopKoreanCountSequence();
      const calloutEl = document.getElementById("tkdKrCalloutText");
      if (calloutEl) {
        calloutEl.textContent = "차렷 (Charyeot) • 경례 (Kyung Ree) • 준비 (Joonbi)";
      }
      return;
    }
    const item = KOREAN_NUMBERS_DATA[idx];
    idx++;
    speakKoreanNumber(item.num, item.hangul, item.roman, () => {
      if (!krSeqActive) return;
      // Short crisp pause (220ms) right after each word ends -> zero drift/overlap
      krSeqTimer = setTimeout(step, 220);
    });
  };

  step();
}

function getKoreanMartialTerm(rawText) {
  const t = (rawText || "").toUpperCase();
  if (t.includes("AP CHAGI") || t.includes("FRONTAL")) return { kr: "앞차기", roman: "AP CHAGI" };
  if (t.includes("DOLLYO") || t.includes("CIRCULAR") || t.includes("SEMICIRCULAR")) return { kr: "돌려차기", roman: "DOLLYO CHAGI" };
  if (t.includes("YOP CHAGI") || t.includes("LATERAL")) return { kr: "옆차기", roman: "YOP CHAGI" };
  if (t.includes("NAERYO") || t.includes("DESCENDENTE") || t.includes("MACHADO")) return { kr: "내려차기", roman: "NAERYO CHAGI" };
  if (t.includes("DWIT CHAGI") || t.includes("COICE") || t.includes("TRÁS")) return { kr: "뒷차기", roman: "DWIT CHAGI" };
  if (t.includes("ARAE MAKI") || t.includes("DEFESA BAIXA")) return { kr: "아래막기", roman: "ARAE MAKI" };
  if (t.includes("MOMTONG MAKI") || t.includes("DEFESA MÉDIA") || t.includes("DEFESA MEDIA")) return { kr: "몸통막기", roman: "MOMTONG MAKI" };
  if (t.includes("OLGUL MAKI") || t.includes("DEFESA ALTA")) return { kr: "얼굴막기", roman: "OLGUL MAKI" };
  if (t.includes("JIREUGI") || t.includes("SOCO")) return { kr: "지르기", roman: "JIREUGI" };
  if (t.includes("SEOGI") || t.includes("BASE") || t.includes("POSTURA")) return { kr: "서기", roman: "SEOGI" };
  if (t.includes("TAEGEUK") || t.includes("POOMSAE") || t.includes("FORMA")) return { kr: "품새 · 태극", roman: "POOMSAE" };
  if (t.includes("KIBON")) return { kr: "기본동작", roman: "KIBON DONGJAK" };
  if (t.includes("KYORUGI") || t.includes("LUTA") || t.includes("COMBATE")) return { kr: "겨루기", roman: "KYORUGI" };
  return { kr: "태권 기술", roman: "TAEKWONDO" };
}

function enhanceTkdChecklistBadges() {
  const list = document.getElementById("tkdChecklistContainer");
  if (!list) return;
  const items = list.children;
  let totalCount = items.length;
  let doneCount = 0;

  for (let i = 0; i < items.length; i++) {
    const el = items[i];
    const isChecked =
      el.classList.contains("done") ||
      el.classList.contains("completed") ||
      Boolean(el.querySelector("input:checked"));
    if (isChecked) doneCount++;
    el.classList.toggle("tkd-mod-done", isChecked);

    if (el.dataset.hudEnhanced === "1") {
      const statusBadge = el.querySelector(".tkd-mod-status-pill");
      if (statusBadge) {
        statusBadge.textContent = isChecked ? "✓ DOMINADO" : "EM TREINO";
      }
      continue;
    }
    el.dataset.hudEnhanced = "1";

    const txt = (el.innerText || "").toUpperCase();
    const krTerm = getKoreanMartialTerm(txt);
    let tagLabel = "COMBATE";
    let tagClass = "tkd-tag-tech";
    if (
      txt.includes("POOMSAE") ||
      txt.includes("TAEGEUK") ||
      txt.includes("FORMA") ||
      txt.includes("KIBON")
    ) {
      tagLabel = "POOMSAE";
      tagClass = "tkd-tag-poomsae";
    } else if (txt.includes("CHAGI") || txt.includes("CHUTE")) {
      tagLabel = "CHAGI";
      tagClass = "tkd-tag-kick";
    } else if (
      txt.includes("MAKI") ||
      txt.includes("DEFESA") ||
      txt.includes("JIREUGI") ||
      txt.includes("SOCO") ||
      txt.includes("SEOGI") ||
      txt.includes("BASE")
    ) {
      tagLabel = "BASE / DEFESA";
      tagClass = "tkd-tag-base";
    }

    const metaRow = document.createElement("div");
    metaRow.className = "tkd-module-meta-bar";
    metaRow.innerHTML = `
      <div class="tkd-mod-left-meta">
        <span class="tkd-mod-index">${String(i + 1).padStart(2, "0")}</span>
        <span class="tkd-mod-kr-term">${krTerm.kr} <small>• ${krTerm.roman}</small></span>
      </div>
      <div class="tkd-mod-right-meta">
        <span class="tkd-item-cat-pill ${tagClass}">${tagLabel}</span>
        <span class="tkd-mod-status-pill">${isChecked ? "✓ DOMINADO" : "EM TREINO"}</span>
      </div>
    `;
    el.insertBefore(metaRow, el.firstChild);
  }

  const labelEl = document.getElementById("tkdArsenalMasteryLabel");
  const fillEl = document.getElementById("tkdArsenalMasteryFill");
  if (labelEl) {
    labelEl.textContent = `${doneCount} / ${totalCount} DOMINADAS`;
  }
  if (fillEl) {
    const pct = totalCount > 0 ? Math.round((doneCount / totalCount) * 100) : 0;
    fillEl.style.width = `${pct}%`;
  }
}

const _origSyncTkdCyberHudVisuals = syncTkdCyberHudVisuals;
syncTkdCyberHudVisuals = function () {
  _origSyncTkdCyberHudVisuals();
  enhanceTkdChecklistBadges();
};


/* =========================================================
   ISOLAMENTO DE TEMA MARCIAL (MODO DOJANG) NA ABA TKD (v5.0.0)
   ========================================================= */
function syncTkdThemeIsolation() {
  const tkdScreen = document.getElementById("tkdScreen");
  if (!tkdScreen) return;
  const isTkdOpen = tkdScreen.classList.contains("active");
  document.body.classList.toggle("tkd-theme-active", isTkdOpen);
}

const _origSyncTkdCyberHudVisualsV5 = syncTkdCyberHudVisuals;
syncTkdCyberHudVisuals = function () {
  _origSyncTkdCyberHudVisualsV5();
  syncTkdThemeIsolation();
};

window.addEventListener("load", () => {
  syncTkdThemeIsolation();
  const tkdScreen = document.getElementById("tkdScreen");
  if (tkdScreen && typeof MutationObserver !== "undefined") {
    const screenObs = new MutationObserver(() => syncTkdThemeIsolation());
    screenObs.observe(tkdScreen, { attributes: true, attributeFilter: ["class"] });
  }
});


/* =========================================================
   TAMBORES TRADICIONAIS COREANOS DE COMBATE (BUK & JANGGU) (v5.0.5)
   ========================================================= */
function triggerKoreanBukHit(ctx, startTime, baseFreq = 115, intensity = 0.85, duration = 0.42) {
  // 1. Corpo grave da pele do tambor coreano (Buk - 북)
  const bodyOsc = ctx.createOscillator();
  const bodyGain = ctx.createGain();
  bodyOsc.type = "sine";
  bodyOsc.frequency.setValueAtTime(baseFreq * 1.45, startTime);
  bodyOsc.frequency.exponentialRampToValueAtTime(baseFreq * 0.52, startTime + 0.08);
  bodyOsc.frequency.exponentialRampToValueAtTime(baseFreq * 0.38, startTime + duration);

  bodyGain.gain.setValueAtTime(0.001, startTime);
  bodyGain.gain.linearRampToValueAtTime(0.55 * intensity, startTime + 0.008);
  bodyGain.gain.exponentialRampToValueAtTime(0.001, startTime + duration);

  bodyOsc.connect(bodyGain);
  bodyGain.connect(ctx.destination);
  bodyOsc.start(startTime);
  bodyOsc.stop(startTime + duration + 0.02);

  // 2. Ressonância interna de madeira do tambor (harmônico médio)
  const woodOsc = ctx.createOscillator();
  const woodGain = ctx.createGain();
  woodOsc.type = "triangle";
  woodOsc.frequency.setValueAtTime(baseFreq * 2.1, startTime);
  woodOsc.frequency.exponentialRampToValueAtTime(baseFreq * 0.95, startTime + 0.14);

  woodGain.gain.setValueAtTime(0.001, startTime);
  woodGain.gain.linearRampToValueAtTime(0.24 * intensity, startTime + 0.005);
  woodGain.gain.exponentialRampToValueAtTime(0.001, startTime + 0.16);

  woodOsc.connect(woodGain);
  woodGain.connect(ctx.destination);
  woodOsc.start(startTime);
  woodOsc.stop(startTime + 0.18);

  // 3. Estalo seco da baqueta de madeira (Chae - 채) no couro
  const bufferSize = Math.floor(ctx.sampleRate * 0.045);
  const noiseBuffer = ctx.createBuffer(1, bufferSize, ctx.sampleRate);
  const data = noiseBuffer.getChannelData(0);
  for (let i = 0; i < bufferSize; i++) {
    data[i] = (Math.random() * 2 - 1) * Math.exp(-i / (bufferSize * 0.25));
  }
  const noise = ctx.createBufferSource();
  noise.buffer = noiseBuffer;

  const filter = ctx.createBiquadFilter();
  filter.type = "bandpass";
  filter.frequency.setValueAtTime(950, startTime);
  filter.Q.setValueAtTime(1.8, startTime);

  const snapGain = ctx.createGain();
  snapGain.gain.setValueAtTime(0.32 * intensity, startTime);
  snapGain.gain.exponentialRampToValueAtTime(0.001, startTime + 0.045);

  noise.connect(filter);
  filter.connect(snapGain);
  snapGain.connect(ctx.destination);
  noise.start(startTime);
}

function triggerKoreanGongAccent(ctx, startTime, intensity = 0.45) {
  // Brilho metálico curto de Kkwaenggwari / Jing (gongo cerimonial coreano)
  const ratios = [1, 1.41, 1.88, 2.36];
  const base = 520;
  ratios.forEach((r, idx) => {
    const osc = ctx.createOscillator();
    const gain = ctx.createGain();
    osc.type = idx % 2 === 0 ? "sine" : "triangle";
    osc.frequency.setValueAtTime(base * r, startTime);
    osc.frequency.exponentialRampToValueAtTime(base * r * 0.985, startTime + 0.55);

    const amp = (0.11 / (idx + 1)) * intensity;
    gain.gain.setValueAtTime(0.001, startTime);
    gain.gain.linearRampToValueAtTime(amp, startTime + 0.012);
    gain.gain.exponentialRampToValueAtTime(0.0008, startTime + 0.58);

    osc.connect(gain);
    gain.connect(ctx.destination);
    osc.start(startTime);
    osc.stop(startTime + 0.6);
  });
}

function playTaekwonCommandSound() {
  // Cadência rítmica tradicional coreana de arena/combate (Samulnori / Buk & Janggu):
  // "DUNG! ... DUNG-DUNG ... DUNG-DUNG-TÁ! (com gongo final)"
  try {
    if (typeof unlockAudio === "function") unlockAudio();
    const AudioContext = window.AudioContext || window.webkitAudioContext;
    if (!AudioContext) return;
    const ctx = audioCtx || new AudioContext();
    if (ctx.state === "suspended") {
      ctx.resume().catch(() => {});
    }

    const t = ctx.currentTime + 0.02;
    // 1ª batida grave de abertura (Buk)
    triggerKoreanBukHit(ctx, t + 0.00, 108, 0.92, 0.46);
    // Rufar marcial tradicional (Janggu + Buk)
    triggerKoreanBukHit(ctx, t + 0.26, 128, 0.72, 0.28);
    triggerKoreanBukHit(ctx, t + 0.40, 112, 0.85, 0.34);
    triggerKoreanBukHit(ctx, t + 0.56, 134, 0.78, 0.26);
    triggerKoreanBukHit(ctx, t + 0.68, 122, 0.88, 0.30);
    // Golpe final de vitória + gongo coreano (Jing)
    triggerKoreanBukHit(ctx, t + 0.84, 98, 1.0, 0.62);
    triggerKoreanGongAccent(ctx, t + 0.84, 0.55);
  } catch {}
}

function promoteTkdBeltWithSound() {
  const prevBelt = (document.getElementById("tkdCurrentBeltName")?.innerText || "").trim();
  if (typeof promoteTkdBelt === "function") {
    promoteTkdBelt();
  }
  const newBelt = (document.getElementById("tkdCurrentBeltName")?.innerText || "").trim();
  // Dispara a cadência de tambores coreanos sempre que a faixa avançar
  if (!prevBelt || newBelt !== prevBelt) {
    playTaekwonCommandSound();
  }
}

function registerTkdCheckinWithSound() {
  const prevSessions = (document.getElementById("tkdTotalSessions")?.innerText || "").trim();
  if (typeof registerTkdCheckin === "function") {
    registerTkdCheckin();
  }
  const newSessions = (document.getElementById("tkdTotalSessions")?.innerText || "").trim();
  if (!prevSessions || newSessions !== prevSessions) {
    playTaekwonCommandSound();
  }
}


/* =========================================================
   v5.3.3 — DETECTA AUTOMATICAMENTE CARD 100% CONCLUÍDO
   ========================================================= */
let _syncCardsRaf = null;
function syncCompletedExerciseCards() {
  if (_syncCardsRaf) return;
  _syncCardsRaf = requestAnimationFrame(() => {
    _syncCardsRaf = null;
    const cards = document.querySelectorAll(".exercise-card");
    for (let i = 0; i < cards.length; i++) {
      const card = cards[i];
      const rows = card.querySelectorAll(".set-row");
      if (!rows.length) {
        if (card.classList.contains("all-sets-done")) card.classList.remove("all-sets-done");
        continue;
      }
      let allDone = true;
      for (let j = 0; j < rows.length; j++) {
        if (!rows[j].classList.contains("completed")) {
          allDone = false;
          break;
        }
      }
      if (card.classList.contains("all-sets-done") !== allDone) {
        card.classList.toggle("all-sets-done", allDone);
      }
    }
  });
}

(function initCompletedCardObserver() {
  const attach = () => {
    syncCompletedExerciseCards();
    const target = document.getElementById("workoutView") || document.body;
    if (target && typeof MutationObserver !== "undefined") {
      const obs = new MutationObserver(() => syncCompletedExerciseCards());
      obs.observe(target, { childList: true, subtree: true, attributes: true, attributeFilter: ["class"] });
    }
  };
  if (document.readyState === "loading") {
    document.addEventListener("DOMContentLoaded", attach);
  } else {
    attach();
  }
})();


/* =========================================================
   v5.4.2 — OTIMIZAÇÕES DE PERFORMANCE & ÁUDIO NO ANDROID
   ========================================================= */
(function initAndroidAudioResume() {
  const resumeIfNeeded = () => {
    try {
      if (typeof audioCtx !== "undefined" && audioCtx && audioCtx.state === "suspended") {
        audioCtx.resume().catch(() => {});
      }
    } catch (e) {}
  };
  document.addEventListener("pointerdown", resumeIfNeeded, { passive: true });
  document.addEventListener("visibilitychange", () => {
    if (document.visibilityState === "visible") resumeIfNeeded();
  });
})();


/* =========================================================
   v5.5.0 — FEEDBACK HÁPTICO NATIVO ANDROID (VIBRATION API)
   ========================================================= */
function androidHaptic(pattern = 18) {
  try {
    if (navigator && typeof navigator.vibrate === "function") {
      navigator.vibrate(pattern);
    }
  } catch (e) {}
}

(function initAndroidHapticHooks() {
  const bindHaptics = () => {
    document.addEventListener("click", (e) => {
      const target = e.target;
      if (!target || !target.closest) return;
      if (target.closest(".check-btn, .check-box")) {
        androidHaptic(28);
      } else if (target.closest(".btn-adjust")) {
        androidHaptic(12);
      } else if (target.closest(".btn-plates, .btn-img-toggle, .btn-hist, .btn-add-set")) {
        androidHaptic(15);
      }
    }, { passive: true });
  };
  if (document.readyState === "loading") {
    document.addEventListener("DOMContentLoaded", bindHaptics);
  } else {
    bindHaptics();
  }
})();


/* =========================================================
   v6.2.3 — SELETOR DE FOTO ANDROID & iOS (CÂMERA + GALERIA)
   ========================================================= */
let _activePhotoTarget = null;

function openPhotoSourceModal(target) {
  _activePhotoTarget = target; // 'workout' | 'manual' | 'tkd'
  const modal = document.getElementById("photoSourceModal");
  if (modal) modal.style.display = "flex";
}

function closePhotoSourceModal(e) {
  if (e && e.target && e.target.id !== "photoSourceModal") return;
  const modal = document.getElementById("photoSourceModal");
  if (modal) modal.style.display = "none";
}

function triggerPhotoSource(mode) {
  const target = _activePhotoTarget;
  closePhotoSourceModal();
  if (!target) return;

  const inputId =
    mode === "camera"
      ? `${target}CameraInput`
      : `${target}PhotoInput`;

  const inputEl = document.getElementById(inputId);
  if (inputEl) {
    // Reset value so selecting the same file again still triggers onchange
    inputEl.value = "";
    inputEl.click();
  }
}

(function bindUniversalPhotoPicker() {
  const attach = () => {
    document.addEventListener("click", (e) => {
      const label = e.target.closest('label[for="workoutPhotoInput"], label[for="manualPhotoInput"], label[for="tkdPhotoInput"]');
      if (!label) return;
      e.preventDefault();
      e.stopPropagation();
      const targetFor = label.getAttribute("for");
      if (targetFor === "workoutPhotoInput") openPhotoSourceModal("workout");
      else if (targetFor === "manualPhotoInput") openPhotoSourceModal("manual");
      else if (targetFor === "tkdPhotoInput") openPhotoSourceModal("tkd");
    }, true);
  };
  if (document.readyState === "loading") {
    document.addEventListener("DOMContentLoaded", attach);
  } else {
    attach();
  }
})();
