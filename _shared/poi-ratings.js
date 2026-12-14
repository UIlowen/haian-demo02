// 点位评分只在发布带星评论时写入。历史均分和评论数来自首页列表。
window.PoiRatings = (() => {
  const key = "ha_poi_ratings_v1";
  const overridesKey = "ha_poi_overrides";
  const seeds = {
    s1: { rating: 4.8, count: 186 },
    s2: { rating: 4.7, count: 142 },
    s3: { rating: 4.6, count: 98 },
    s4: { rating: 4.9, count: 127 },
    s5: { rating: 4.5, count: 115 },
    s6: { rating: 4.4, count: 89 },
    s7: { rating: 4.9, count: 203 },
    s8: { rating: 4.7, count: 156 },
    s9: { rating: 4.8, count: 163 },
    s10: { rating: 4.6, count: 145 },
    m1: { rating: 4.9, count: 237 },
    m2: { rating: 4.8, count: 198 },
    m3: { rating: 4.7, count: 215 },
    m4: { rating: 4.8, count: 167 },
    m5: { rating: 4.6, count: 94 },
    m6: { rating: 4.5, count: 83 },
    m7: { rating: 4.7, count: 156 },
    m8: { rating: 4.3, count: 72 },
    m9: { rating: 4.9, count: 76 },
    m10: { rating: 4.7, count: 108 },
    m11: { rating: 4.4, count: 67 },
    m12: { rating: 4.6, count: 91 }
  };

  function readMap(name) {
    try {
      const data = JSON.parse(localStorage.getItem(name));
      return data && typeof data === "object" && !Array.isArray(data) ? data : {};
    } catch {
      return {};
    }
  }

  function canonicalId(id) {
    if (id === "scenic_lxh") return "s1";
    if (id === "merchant_hghy") return "m1";
    return id;
  }

  function get(id, ratings = readMap(key), overrides = readMap(overridesKey)) {
    id = canonicalId(id);
    const saved = ratings[id];
    if (Number.isSafeInteger(saved?.count) && saved.count > 0 &&
        Number.isFinite(saved.rating) && saved.rating >= 1 && saved.rating <= 5) {
      return saved;
    }

    // 旧版发布数据可能只有评分。保留展示，缺少历史条数时不为它虚构权重。
    const seed = seeds[id];
    const legacy = overrides[id];
    const rating = Number(legacy?.rating);
    const count = Number(legacy?.commentCount);
    return {
      rating: rating >= 1 && rating <= 5 ? rating : seed?.rating ?? null,
      count: Number.isSafeInteger(count) && count > 0 ? count : seed?.count ?? 0
    };
  }

  // 每次渲染只读取一次存储，整页使用同一批数据。
  function attach(items, overrides = readMap(overridesKey)) {
    const ratings = readMap(key);
    return items.map(item => {
      const { rating, count } = get(item.id, ratings, overrides);
      return { ...item, rating, commentCount: count };
    });
  }

  function add(id, stars) {
    if (!id || !Number.isInteger(stars) || stars < 1 || stars > 5) {
      throw new Error("无效的点位或星级");
    }
    id = canonicalId(id);
    const ratings = readMap(key);
    const old = get(id, ratings);
    const count = old.count + 1;
    // 保留完整精度，只有显示时才四舍五入。
    const rating = old.rating == null ? stars : (old.rating * old.count + stars) / count;
    const next = { rating, count };
    ratings[id] = next;
    localStorage.setItem(key, JSON.stringify(ratings));
    return next;
  }

  function onChange(refresh) {
    window.addEventListener("storage", event => {
      if (event.key === key || event.key === overridesKey || event.key === null) refresh();
    });
    window.addEventListener("pageshow", event => {
      if (event.persisted) refresh();
    });
  }

  return { get, attach, add, onChange };
})();
