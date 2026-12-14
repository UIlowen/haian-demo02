// 点位表单、审核快照及移动端共用。数组中的名称按原样保留，只拆分旧字符串。
window.PoiFields = (() => {
  const allDay = "00:00-23:59";
  const labels = { 游玩: "推荐体验", 美食: "招牌菜品", 购物: "特色商品", 住宿: "特色服务" };

  function names(raw) {
    const items = Array.isArray(raw) ? raw : String(raw ?? "").split(/[,，、|\n]/);
    return items.map(item => String(item ?? "").trim()).filter(Boolean);
  }

  function tags(raw) {
    return [...new Set(names(raw))];
  }

  function timeRange(raw) {
    const text = String(raw ?? "").trim();
    if (/全天|24\s*小时/.test(text)) return allDay;
    const match = text.match(/^(\d{1,2})[:：]([0-5]\d)\s*[-—–~～至]\s*(?:次日\s*)?(\d{1,2})[:：]([0-5]\d)$/);
    if (!match) return "";
    const [, start, sm, end, em] = match;
    if (+start > 23 || +end > 24 || (+end === 24 && em !== "00")) return "";
    if (+start === 0 && sm === "00" && +end === 24) return allDay;
    return start.padStart(2, "0") + ":" + sm + "-" + (+end === 24 ? "00" : end.padStart(2, "0")) + ":" + em;
  }

  function price(raw) {
    const text = String(raw ?? "").trim();
    // “免费（夜游套票¥38）”按基础门票处理。
    if (/^(入园|门票|入场|进店)?\s*免费/.test(text)) return 0;
    const amount = text.match(/^(?:(?:人均|门票|参考价|约)\s*[:：]?\s*)?[¥￥]?\s*(\d+(?:\.\d+)?)/);
    if (!amount || !Number.isFinite(+amount[1])) return null;
    return Number(Number(amount[1]).toFixed(1));
  }

  function priceOf(poi) {
    return price(poi?.ticketPrice) ?? price(poi?.ticket);
  }

  function priceText(amount) {
    return amount == null ? "" : amount === 0 ? "免费" : "¥" + amount;
  }

  // 部分更新（如启停、VR 单）不能补入空数组，否则会覆盖线上已有内容。
  function migrate(poi) {
    if (!poi || typeof poi !== "object") return false;
    let changed = false;
    function set(key, value) {
      if (JSON.stringify(poi[key]) === JSON.stringify(value)) return;
      poi[key] = value;
      changed = true;
    }
    if ("tags" in poi) set("tags", tags(poi.tags));
    if ("signature" in poi) set("signature", names(poi.signature));
    const range = timeRange(poi.openTime);
    if (range) set("openTime", range);
    const amount = priceOf(poi);
    if (amount != null) {
      set("ticketPrice", amount);
      if ("ticket" in poi) set("ticket", priceText(amount));
    }
    return changed;
  }

  return { allDay, labels, names, tags, timeRange, priceOf, priceText, migrate };
})();
