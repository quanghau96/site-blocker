const BLOCK_LIST_KEY = "blocked_sites";

// Cập nhật quy tắc chặn
async function updateBlockRules() {
  const { blocked_sites = [] } = await chrome.storage.sync.get(BLOCK_LIST_KEY);

  const rules = blocked_sites.map((site, i) => ({
    id: i + 1,
    priority: 1,
    action: { type: "block" },
    condition: {
      urlFilter: site,
      resourceTypes: ["main_frame"],
    },
  }));

  // Clear + add lại rules
  await chrome.declarativeNetRequest.updateDynamicRules({
    removeRuleIds: rules.map((r) => r.id),
    addRules: rules,
  });

  console.log("Updated block rules:", blocked_sites);
}

// Khi cài đặt hoặc mở Chrome
chrome.runtime.onInstalled.addListener(updateBlockRules);
chrome.runtime.onStartup.addListener(updateBlockRules);

// Lắng nghe khi người dùng thay đổi danh sách
chrome.storage.onChanged.addListener((changes, area) => {
  if (area === "sync" && changes[BLOCK_LIST_KEY]) {
    updateBlockRules();
  }
});
