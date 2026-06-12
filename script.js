const photos = [
  {
    src: "assets/foto-01.jpeg",
    kicker: "Memória 01",
    title: "O começo de uma lembrança bonita",
    caption: "O começo de uma lembrança que eu guardo com carinho.",
  },
  {
    src: "assets/foto-02.jpeg",
    kicker: "Memória 02",
    title: "O abraço que faz o mundo esperar",
    caption: "Te abraçar é sentir que o mundo pode esperar um pouco.",
  },
  {
    src: "assets/foto-03.jpeg",
    kicker: "Memória 03",
    title: "Um sorriso que ficou comigo",
    caption: "Bonito mesmo é poder sorrir do teu lado.",
  },
  {
    src: "assets/foto-05.jpeg",
    kicker: "Memória 04",
    title: "Quando a gente se entende no olhar",
    caption: "Quando a gente se olha, meu coração entende tudo.",
  },
  {
    src: "assets/foto-07.jpeg",
    kicker: "Memória 05",
    title: "Um dia simples que virou para sempre",
    caption: "Tem dias que parecem simples, mas viram para sempre.",
  },
  {
    src: "assets/foto-08.jpeg",
    kicker: "Memória 06",
    title: "Você deixando tudo mais lindo",
    caption: "Você tem esse jeito de deixar qualquer foto mais linda.",
  },
  {
    src: "assets/foto-09.jpeg",
    kicker: "Memória 07",
    title: "Carinho pequeno, sentimento gigante",
    caption: "Carinho pequeno, sentimento gigante.",
  },
  {
    src: "assets/foto-10.jpeg",
    kicker: "Memória 08",
    title: "De mãos dadas",
    caption: "De mãos dadas, até o silêncio fala de amor.",
  },
  {
    src: "assets/foto-11.jpeg",
    kicker: "Memória 09",
    title: "O espelho guardando nós dois",
    caption: "Nossos espelhos também sabem guardar saudade.",
  },
  {
    src: "assets/foto-12.jpeg",
    kicker: "Memória 10",
    title: "Meu melhor lugar",
    caption: "Perto de você, eu sempre encontro meu melhor lugar.",
  },
];

const featuredPhoto = document.querySelector("#featuredPhoto");
const featuredKicker = document.querySelector("#featuredKicker");
const featuredTitle = document.querySelector("#featuredTitle");
const featuredCaption = document.querySelector("#featuredCaption");
const thumbs = [...document.querySelectorAll(".thumb")];
const arrows = [...document.querySelectorAll(".arrow")];
const tabs = [...document.querySelectorAll("[data-tab]")];
const panels = [...document.querySelectorAll("[data-panel], .hero")];
const revealItems = [...document.querySelectorAll(".reveal")];
const albumGrid = document.querySelector("#albumGrid");
const albumFeatured = document.querySelector("#albumFeatured");
const albumCaption = document.querySelector("#albumCaption");
const albumUpload = document.querySelector("#albumUpload");
let currentIndex = 0;
const albumStorageKey = "gabryella-album-extra-photos";

const albumBasePhotos = [
  "assets/foto-01.jpeg",
  "assets/foto-02.jpeg",
  "assets/foto-03.jpeg",
  "assets/foto-04.jpeg",
  "assets/foto-05.jpeg",
  "assets/foto-06.jpeg",
  "assets/foto-07.jpeg",
  "assets/foto-08.jpeg",
  "assets/foto-09.jpeg",
  "assets/foto-10.jpeg",
  "assets/foto-11.jpeg",
  "assets/foto-12.jpeg",
].map((src, index) => ({
  src,
  caption: `Foto ${String(index + 1).padStart(2, "0")} do nosso álbum.`,
}));

function showPhoto(index) {
  currentIndex = (index + photos.length) % photos.length;
  const photo = photos[currentIndex];

  featuredPhoto.src = photo.src;
  featuredKicker.textContent = photo.kicker;
  featuredTitle.textContent = photo.title;
  featuredCaption.textContent = photo.caption;

  thumbs.forEach((thumb, thumbIndex) => {
    thumb.classList.toggle("is-active", thumbIndex === currentIndex);
  });
}

thumbs.forEach((thumb) => {
  thumb.addEventListener("click", () => {
    showPhoto(Number(thumb.dataset.index));
  });
});

arrows.forEach((arrow) => {
  arrow.addEventListener("click", () => {
    const step = arrow.dataset.direction === "next" ? 1 : -1;
    showPhoto(currentIndex + step);
  });
});

window.addEventListener("keydown", (event) => {
  if (event.key === "ArrowRight") showPhoto(currentIndex + 1);
  if (event.key === "ArrowLeft") showPhoto(currentIndex - 1);
});

function showPanel(panelName) {
  const target = panelName || "inicio";

  panels.forEach((panel) => {
    const panelId = panel.dataset.panel || panel.id;
    panel.classList.toggle("is-active", panelId === target);
  });

  tabs.forEach((tab) => {
    tab.classList.toggle("is-active", tab.dataset.tab === target);
  });

  if (window.location.hash !== `#${target}`) {
    history.pushState(null, "", `#${target}`);
  }

  window.scrollTo({ top: 0, behavior: "smooth" });
  revealVisibleItems();
  window.setTimeout(revealVisibleItems, 420);
}

tabs.forEach((tab) => {
  tab.addEventListener("click", (event) => {
    event.preventDefault();
    showPanel(tab.dataset.tab);
  });
});

window.addEventListener("popstate", () => {
  showPanel(window.location.hash.replace("#", "") || "inicio");
});

showPanel(window.location.hash.replace("#", "") || "inicio");

function revealVisibleItems() {
  revealItems.forEach((item) => {
    const rect = item.getBoundingClientRect();
    if (rect.top < window.innerHeight * 0.92) {
      item.classList.add("is-visible");
    }
  });
}

window.addEventListener("scroll", revealVisibleItems, { passive: true });
window.addEventListener("load", revealVisibleItems);

function getStoredAlbumPhotos() {
  try {
    return JSON.parse(localStorage.getItem(albumStorageKey)) || [];
  } catch {
    return [];
  }
}

function saveStoredAlbumPhotos(extraPhotos) {
  try {
    localStorage.setItem(albumStorageKey, JSON.stringify(extraPhotos));
  } catch {
    alert("Não foi possível salvar mais fotos neste navegador. Tente imagens menores.");
  }
}

function renderAlbum() {
  if (!albumGrid) return;

  const extraPhotos = getStoredAlbumPhotos();
  const allPhotos = [...albumBasePhotos, ...extraPhotos];
  albumGrid.innerHTML = "";

  allPhotos.forEach((photo, index) => {
    const button = document.createElement("button");
    button.className = `album-item${index === 0 ? " is-active" : ""}`;
    button.type = "button";
    button.innerHTML = `<img src="${photo.src}" alt="${photo.caption}" />`;

    button.addEventListener("click", () => {
      albumFeatured.src = photo.src;
      albumCaption.textContent = photo.caption;
      document.querySelectorAll(".album-item").forEach((item) => {
        item.classList.toggle("is-active", item === button);
      });
    });

    albumGrid.appendChild(button);
  });
}

albumUpload?.addEventListener("change", async (event) => {
  const files = [...event.target.files].filter((file) => file.type.startsWith("image/"));
  if (!files.length) return;

  const extraPhotos = getStoredAlbumPhotos();
  const loadedPhotos = await Promise.all(
    files.map(
      (file) =>
        new Promise((resolve) => {
          const reader = new FileReader();
          reader.onload = () => {
            resolve({
              src: reader.result,
              caption: `Foto adicionada: ${file.name}`,
            });
          };
          reader.readAsDataURL(file);
        }),
    ),
  );

  saveStoredAlbumPhotos([...extraPhotos, ...loadedPhotos]);
  renderAlbum();
  event.target.value = "";
});

renderAlbum();
