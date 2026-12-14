// 移动端列表与后台统计共用的运营商电子围栏模拟数据。
window.PoiTraffic = (() => {
  const stayDivisor = 600;
  // 按点位 ID 配置日均有效客流（人次）和平均驻留时长（分钟）。
  const profiles = {
    s1: [1720, 176], s2: [1130, 85], s3: [705, 113], s4: [920, 132], s5: [560, 90],
    s6: [435, 68], s7: [1460, 103], s8: [1050, 189], s9: [810, 65], s10: [685, 121],
    // 餐饮、购物、住宿
    m1: [365, 82], m2: [420, 46], m3: [185, 35], m4: [268, 96],
    m5: [138, 32], m6: [210, 24], m7: [525, 38], m8: [96, 55],
    m9: [58, 745], m10: [74, 652], m11: [36, 792], m12: [48, 685]
  };

  function statsPeriod(range, now) {
    // 以本地日历日期计算，周一为周首，按周四归属年份确定 ISO 周次。
    const dayMs = 86400000;
    const end = Date.UTC(now.getFullYear(), now.getMonth(), now.getDate());
    const weekly = range === "week";
    const days = weekly ? now.getDay() || 7 : now.getDate();
    const start = end - (days - 1) * dayMs;
    const thursday = start + 3 * dayMs;
    const year = new Date(thursday).getUTCFullYear();
    const week = 1 + Math.floor((thursday - Date.UTC(year, 0, 1)) / (7 * dayMs));
    const label = weekly ? `${year}年第${week}周` : `${now.getFullYear()}年${now.getMonth() + 1}月`;
    const dates = Array.from({ length: days }, (_, i) => new Date(start + i * dayMs).toISOString().slice(0, 10));
    return { dates, label, span: `${dates[0]} 至 ${dates[days - 1]}`, type: weekly ? "周报" : "月报" };
  }

  // 同一点位同一天的模拟值固定，周、月共用日数据，排序和刷新不会改变数值。
  function sample(key) {
    let hash = 2166136261;
    for (const char of key) hash = Math.imul(hash ^ char.charCodeAt(0), 16777619);
    return (hash >>> 0) / 4294967296;
  }

  function dailyStats(dates) {
    return dates.map((date) => {
      const weekend = [0, 6].includes(new Date(date).getUTCDay());
      const traffic = (weekend ? 1.32 : 0.86) * (0.90 + 0.2 * sample(date + "flow"));
      return { date, weekend, traffic, views: 0, favs: 0, flow: 0 };
    });
  }

  // 按有效客流加权驻留时长，同时为后台累计各日客流。
  function aggregate(id, daily) {
    // 新增点位在接入运营商围栏数据前没有客流，热度为 0。
    if (!Object.hasOwn(profiles, id)) return { flow: 0, stay: 0, heat: 0 };
    const [baseFlow, baseStay] = profiles[id];
    let flow = 0, minutes = 0;
    for (const day of daily) {
      const key = day.date + id;
      const arrivals = Math.round(baseFlow * day.traffic * (0.76 + 0.48 * sample(key + "arrivals")));
      flow += arrivals;
      minutes += arrivals * Math.round(baseStay * (0.86 + 0.24 * sample(key + "stay") + (day.weekend ? 0.08 : 0)));
      day.flow += arrivals;
    }
    const stay = flow ? Math.round(minutes / flow) : 0;
    const heat = Math.round(flow * (stayDivisor + stay) / stayDivisor);
    return { flow, stay, heat };
  }

  return { stayDivisor, statsPeriod, sample, dailyStats, aggregate };
})();
