const API_URL = "http://127.0.0.1:3001/ads";
const adsGrid = document.querySelector("#adsGrid");
const adsStatus = document.querySelector("#adsStatus");
const form = document.querySelector("#adForm");
const formMessage = document.querySelector("#formMessage");

function escapeHTML(value = "") {
  return String(value).replace(/[&<>"']/g, (char) => ({
    "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#039;"
  })[char]);
}

function renderAds(ads) {
  adsGrid.innerHTML = "";
  if (!Array.isArray(ads) || ads.length === 0) {
    adsStatus.textContent = "There are no offers yet. Add one using the form below.";
    return;
  }
  adsStatus.textContent = `${ads.length} offer${ads.length === 1 ? "" : "s"} available`;
  adsGrid.innerHTML = ads.map((ad) => `
    <article class="ad-card">
      <span class="tag">${escapeHTML(ad.category || "Other")}</span>
      <h3>${escapeHTML(ad.title || "Untitled offer")}</h3>
      <p>${escapeHTML(ad.description || "")}</p>
    </article>
  `).join("");
}

async function loadAds() {
  try {
    const response = await fetch(API_URL, { cache: "no-store" });
    if (!response.ok) throw new Error("The ads API returned an error.");
    const ads = await response.json();
    renderAds(ads);
  } catch (error) {
    adsGrid.innerHTML = "";
    adsStatus.textContent = "Offers are unavailable right now. Make sure the local server is running.";
    console.error(error);
  }
}

form.addEventListener("submit", async (event) => {
  event.preventDefault();
  formMessage.textContent = "";
  const formData = new FormData(form);
  const newAd = {
    title: formData.get("title").trim(),
    category: formData.get("category"),
    description: formData.get("description").trim()
  };
  if (!newAd.title || !newAd.description) {
    formMessage.textContent = "Please fill in the title and description.";
    return;
  }

  try {
    const response = await fetch(API_URL, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(newAd)
    });
    if (!response.ok) throw new Error("Could not save this offer.");
    form.reset();
    formMessage.textContent = "Offer saved to db.json.";
    await loadAds();
  } catch (error) {
    formMessage.textContent = "Could not save. Check that the server is running.";
    console.error(error);
  }
});

document.querySelector("#menuButton").addEventListener("click", () => {
  document.querySelector(".main-nav").classList.toggle("open");
});

loadAds();