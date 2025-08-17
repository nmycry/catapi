// === Configuração ===
const API_BASE = "https://api.thecatapi.com/v1";
// 🔑 Substitua pela sua chave (obrigatória para favourites e votes)
const API_KEY = "live_XQbdL1Llz9TrmrsXyPN4ZF9IAc2S1PIsLJ1vBPuAAIOJHvhLJiKwde4BeGZpw3Ry";

// Para separar dados de um "usuário" anônimo (recomendado pela API)
const SUB_ID = "catasio_demo_user";

function apiHeaders(json = true) {
  const h = { "x-api-key": API_KEY };
  if (json) h["Content-Type"] = "application/json";
  return h;
}

// === Utilidades ===
function qs(sel) { return document.querySelector(sel); }
function el(tag, props = {}, children = []) {
  const $e = Object.assign(document.createElement(tag), props);
  for (const c of children) $e.append(c);
  return $e;
}
function formatDate(iso) {
  const d = new Date(iso);
  return d.toLocaleString();
}
function toast(msg) {
  alert(msg); // simples para projeto base
}

// === Página: Galeria (index) ===
async function fetchBreeds() {
  const res = await fetch(`${API_BASE}/breeds`);
  if (!res.ok) throw new Error("Falha ao carregar raças");
  return res.json();
}

async function loadBreedsSelect() {
  const $sel = qs("#breedSelect");
  if (!$sel) return;
  const breeds = await fetchBreeds();
  for (const b of breeds) {
    const opt = el("option", { value: b.id, textContent: `${b.name}` });
    $sel.append(opt);
  }
}

async function fetchImages({ limit = 12, breed = "" } = {}) {
  const url = new URL(`${API_BASE}/images/search`);
  url.searchParams.set("limit", limit);
  if (breed) url.searchParams.set("breed_ids", breed);
  url.searchParams.set("has_breeds", 1);
  const res = await fetch(url);
  if (!res.ok) throw new Error("Falha ao carregar imagens");
  return res.json();
}

async function renderGallery() {
  const $grid = qs("#gallery");
  if (!$grid) return;
  $grid.innerHTML = "";
  const breed = qs("#breedSelect")?.value || "";
  const items = await fetchImages({ limit: 12, breed });
  for (const it of items) {
    const breed = it.breeds?.[0];
    const card = el("div", { className: "card" }, [
      el("img", { src: it.url, alt: breed?.name || "Gato" }),
      el("div", { className: "card-body" }, [
        el("div", { className: "badge", textContent: breed?.name || "Sem raça" }),
        el("div", { textContent: breed?.temperament || "" }),
        el("div", {}, [
          el("button", { textContent: "Favoritar ❤️", onclick: () => favoriteImage(it.id) }),
        ]),
      ]),
    ]);
    $grid.append(card);
  }
}

// === Favoritos ===
async function favoriteImage(image_id) {
  const res = await fetch(`${API_BASE}/favourites`, {
    method: "POST",
    headers: apiHeaders(),
    body: JSON.stringify({ image_id, sub_id: SUB_ID })
  });
  if (res.ok) {
    toast("Adicionado aos favoritos!");
  } else {
    toast("Falha ao favoritar. Configure sua API Key.");
  }
}

async function listFavourites() {
  const url = new URL(`${API_BASE}/favourites`);
  url.searchParams.set("sub_id", SUB_ID);
  const res = await fetch(url, { headers: apiHeaders(false) });
  if (!res.ok) throw new Error("Falha ao carregar favoritos (verifique API Key)");
  return res.json();
}
async function deleteFavourite(id) {
  const res = await fetch(`${API_BASE}/favourites/${id}`, {
    method: "DELETE",
    headers: apiHeaders(false)
  });
  if (res.ok) {
    toast("Removido dos favoritos!");
    renderFavourites();
  } else {
    toast("Falha ao remover favorito.");
  }
}

async function renderFavourites() {
  const $grid = qs("#favs");
  if (!$grid) return;
  $grid.innerHTML = "";
  const favs = await listFavourites();
  for (const f of favs) {
    const card = el("div", { className: "card" }, [
      el("img", { src: f.image?.url, alt: "Gato favorito" }),
      el("div", { className: "card-body" }, [
        el("div", { className: "badge", textContent: `Fav #${f.id}` }),
        el("div", {}, [
          el("button", { className: "danger", textContent: "Remover ❌", onclick: () => deleteFavourite(f.id) }),
        ]),
      ]),
    ]);
    $grid.append(card);
  }
}

// === Votos ===
async function newVoteImage() {
  const [img] = await fetchImages({ limit: 1 });
  const $img = qs("#voteImage");
  if ($img) {
    $img.src = img.url;
    $img.dataset.imageId = img.id;
  }
}

async function sendVote(value) {
  const image_id = qs("#voteImage")?.dataset.imageId;
  if (!image_id) return toast("Carregue um gatinho primeiro.");
  const res = await fetch(`${API_BASE}/votes`, {
    method: "POST",
    headers: apiHeaders(),
    body: JSON.stringify({ image_id, value, sub_id: SUB_ID })
  });
  if (res.ok) {
    toast("Voto registrado!");
    await loadVotes();
    await newVoteImage();
  } else {
    toast("Falha ao votar (verifique API Key).");
  }
}

async function getVotes() {
  const url = new URL(`${API_BASE}/votes`);
  url.searchParams.set("sub_id", SUB_ID);
  url.searchParams.set("limit", 10);
  url.searchParams.set("order", "DESC");
  const res = await fetch(url, { headers: apiHeaders(false) });
  if (!res.ok) throw new Error("Falha ao carregar votos");
  return res.json();
}

async function loadVotes() {
  const $tbody = qs("#votesTable tbody");
  if (!$tbody) return;
  $tbody.innerHTML = "";
  const votes = await getVotes();
  for (const v of votes) {
    const tr = el("tr", {}, [
      el("td", { textContent: v.id }),
      el("td", {}, [ el("a", { href: v.image?.url, textContent: v.image_id, target: "_blank" }) ]),
      el("td", { textContent: v.value === 1 ? "👍" : "👎" }),
      el("td", { textContent: formatDate(v.created_at) }),
    ]);
    $tbody.append(tr);
  }
}

// === Boot por página ===
window.addEventListener("DOMContentLoaded", async () => {
  const page = document.body.dataset.page;
  try {
    if (page === "index") {
      await loadBreedsSelect();
      qs("#btnReload").addEventListener("click", renderGallery);
      qs("#breedSelect").addEventListener("change", renderGallery);
      await renderGallery();
    }
    if (page === "favorites") {
      await renderFavourites();
    }
    if (page === "votes") {
      qs("#btnNewCat").addEventListener("click", newVoteImage);
      qs("#btnUp").addEventListener("click", () => sendVote(1));
      qs("#btnDown").addEventListener("click", () => sendVote(0));
      await newVoteImage();
      await loadVotes();
    }
  } catch (err) {
    console.error(err);
    toast(err.message || "Erro inesperado");
  }
});