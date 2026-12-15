// 点位表单、审核快照及移动端共用。数组中的名称按原样保留，只拆分旧字符串。
window.PoiFields = (() => {
  const allDay = "00:00-23:59";
  const categoryOrder = ["游玩", "美食", "住宿", "购物"];
  const labels = { 游玩: "推荐体验", 美食: "招牌菜品", 购物: "特色商品", 住宿: "特色服务" };
  const maxSignatures = 6;

  function isPlainObject(value) {
    return Boolean(value) && typeof value === "object" && !Array.isArray(value);
  }

  function names(raw) {
    const items = Array.isArray(raw) ? raw : String(raw ?? "").split(/[,，、|\n]/);
    return items.map(item => String(item ?? "").trim()).filter(Boolean);
  }

  function tags(raw) {
    return [...new Set(names(raw))];
  }

  function normalizeType(raw) {
    const value = String(raw ?? "").trim();
    return value === "景点" ? "游玩" : value;
  }

  function types(raw) {
    const list = names(raw).map(normalizeType).filter(Boolean);
    const unique = [...new Set(list)];
    const ordered = categoryOrder.filter(cat => unique.includes(cat));
    const extras = unique.filter(cat => !categoryOrder.includes(cat));
    return [...ordered, ...extras];
  }

  function hasScenic(raw) {
    return types(raw).includes("游玩");
  }

  function typeLabel(raw) {
    const normalized = normalizeType(raw);
    return normalized === "游玩" ? "景点" : normalized;
  }

  function formatTypes(raw, sep = "、") {
    return types(raw).map(typeLabel).join(sep);
  }

  function parseSignatureObject(raw) {
    if (isPlainObject(raw)) return raw;
    if (typeof raw === "string" && raw.trim().startsWith("{")) {
      try {
        const parsed = JSON.parse(raw);
        if (isPlainObject(parsed)) return parsed;
      } catch {}
    }
    return null;
  }

  function signatures(raw, fallbackTypes) {
    const obj = parseSignatureObject(raw);
    if (obj) {
      const merged = {};
      for (const [key, val] of Object.entries(obj)) {
        const cat = normalizeType(key);
        if (!cat) continue;
        const list = names(val);
        merged[cat] = [...(merged[cat] || []), ...list].slice(0, maxSignatures);
      }
      const ordered = {};
      for (const cat of categoryOrder) {
        if (cat in merged) ordered[cat] = merged[cat];
      }
      for (const [cat, list] of Object.entries(merged)) {
        if (!(cat in ordered)) ordered[cat] = list;
      }
      return ordered;
    }
    const items = names(raw).slice(0, maxSignatures);
    const cats = types(fallbackTypes);
    if (!cats.length) return items.length ? { 游玩: items } : {};
    return { [cats[0]]: items };
  }

  function signaturesForTypes(raw, rawTypes) {
    const cats = types(rawTypes);
    const map = signatures(raw, cats);
    const result = {};
    for (const cat of cats) {
      result[cat] = Array.isArray(map[cat]) ? map[cat].slice(0, maxSignatures) : [];
    }
    return result;
  }

  function signatureGroups(raw, rawTypes) {
    const cats = types(rawTypes);
    const map = signatures(raw, cats);
    return cats.map(cat => ({
      type: cat,
      label: labels[cat] || "推荐体验",
      items: Array.isArray(map[cat]) ? map[cat] : []
    }));
  }

  function allSignatureNames(raw, rawTypes) {
    return signatureGroups(raw, rawTypes).flatMap(group => group.items);
  }

  function cardTags(rawTags, rawSignature, rawTypes) {
    const result = [];
    const featureTag = tags(rawTags)[0];
    if (featureTag) {
      result.push({ kind: "feature", text: featureTag });
    }
    const firstGroup = signatureGroups(rawSignature, rawTypes)[0];
    const categoryTag = firstGroup && firstGroup.items[0];
    if (categoryTag) {
      result.push({ kind: "category", text: categoryTag, type: firstGroup.type, label: firstGroup.label });
    }
    return result;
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
    if ("type" in poi) {
      const nextTypes = types(poi.type);
      if (nextTypes.length || Array.isArray(poi.type)) set("type", nextTypes);
    }
    if ("tags" in poi) set("tags", tags(poi.tags));
    if ("signature" in poi) {
      const cats = "type" in poi ? types(poi.type) : [];
      if (parseSignatureObject(poi.signature)) {
        set("signature", cats.length ? signaturesForTypes(poi.signature, cats) : signatures(poi.signature));
      } else if ("type" in poi) {
        set("signature", cats.length ? signaturesForTypes(poi.signature, cats) : signatures(poi.signature));
      } else {
        set("signature", names(poi.signature).slice(0, maxSignatures));
      }
    }
    const range = timeRange(poi.openTime);
    if (range) set("openTime", range);
    const amount = priceOf(poi);
    if (amount != null) {
      set("ticketPrice", amount);
      if ("ticket" in poi) set("ticket", priceText(amount));
    }
    return changed;
  }

  return {
    allDay,
    categoryOrder,
    labels,
    maxSignatures,
    names,
    tags,
    normalizeType,
    types,
    hasScenic,
    typeLabel,
    formatTypes,
    signatures,
    signaturesForTypes,
    signatureGroups,
    allSignatureNames,
    cardTags,
    timeRange,
    priceOf,
    priceText,
    migrate
  };
})();
