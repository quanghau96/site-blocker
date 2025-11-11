const key = "blocked_sites";
const input = document.getElementById("siteInput");
const list = document.getElementById("siteList");
const addBtn = document.getElementById("addBtn");

async function loadSites() {
  const { blocked_sites = [] } = await chrome.storage.sync.get(key);
  list.innerHTML = "";
  blocked_sites.forEach((site, i) => {
    const li = document.createElement("li");
    li.textContent = site;
    const del = document.createElement("button");
    del.textContent = "Remove";
    del.onclick = async () => {
      blocked_sites.splice(i, 1);
      await chrome.storage.sync.set({ [key]: blocked_sites });
      loadSites();
    };
    li.appendChild(del);
    list.appendChild(li);
  });
}

addBtn.onclick = async () => {
  const site = input.value.trim();
  console.log(site);
  if (!site) return;
  const { blocked_sites = [] } = await chrome.storage.sync.get(key);
  blocked_sites.push(site);
  await chrome.storage.sync.set({ [key]: blocked_sites });
  input.value = "";
  loadSites();
};

loadSites();
