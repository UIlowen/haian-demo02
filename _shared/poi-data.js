// 移动端列表、搜索、地图与详情共用的点位种子及后台发布覆盖。
window.PoiData = (() => {
  const overridesKey = "ha_poi_overrides";
  const seeds = [
    // 游玩类型（景点详情）
    { id: "s1", name: "里下河稻梦田园", region: "曲塘镇", type: "游玩", subCategory: "农业观光", distance: 2.1, thumb: "https://picsum.photos/id/1040/800/600", address: "曲塘镇江桥村八组", tags: ["亲子游", "稻田观光"], openTime: "08:30-17:30", phone: "0513-88621088", ticket: "免费", signature: ["千亩稻田栈道", "亲子农耕体验", "稻香观景塔"], reviewSummary: "万亩稻浪与水乡栈道相映，非常适合周末亲子打卡。", lng: 120.3641, lat: 32.5742, desc: "里下河稻梦田园位于曲塘镇江桥村，集生态稻田景观、农耕亲子体验、夜游灯光栈道于一体，是海安美丽乡村农文旅融合示范点位。" },
    { id: "s2", name: "老坝港水乡栈道", region: "李堡镇", type: "游玩", subCategory: "自然景观", distance: 5.4, thumb: "https://picsum.photos/id/1011/800/600", address: "李堡镇老坝港闸口东侧", tags: ["水乡慢行", "日落打卡"], openTime: "全天开放", phone: "0513-88293102", ticket: "免费", signature: ["滨水木栈道", "古闸口观潮", "日落摄影点"], reviewSummary: "傍晚微风拂面，沿着水乡木栈道散步特别惬意。", lng: 120.5210, lat: 32.5280, desc: "依托老坝港水乡河网打造的亲水木栈道，四季景致各异，适合家庭徒步与风光摄影。" },
    { id: "s3", name: "古盐运文化遗址园", region: "雅周镇", type: "游玩", subCategory: "文化遗址", distance: 8.7, thumb: "https://picsum.photos/id/1063/800/600", address: "雅周镇盐运河畔", tags: ["历史研学", "盐运遗风"], openTime: "09:00-17:00", phone: "0513-88452219", ticket: "¥20", signature: ["古盐仓遗址", "盐运史料馆", "非遗拓印体验"], reviewSummary: "历史底蕴深厚，讲解细致，带孩子研学很有收获。", lng: 120.4200, lat: 32.5100, desc: "系统展示海安古盐运河商贸历史与江海农耕文化，是青少年研学和文化寻访重要基地。" },
    { id: "s4", name: "墩头湿地观鸟带", region: "墩头镇", type: "游玩", subCategory: "自然景观", distance: 6.2, thumb: "https://picsum.photos/id/1025/800/600", address: "墩头镇幸福河沿岸", tags: ["生态观鸟", "湿地摄影"], openTime: "07:30-18:00", phone: "0513-88531166", ticket: "¥30", signature: ["白鹭观鸟台", "芦苇荡科普线", "生态望远镜租借"], reviewSummary: "生态环境极佳，清晨能看到成群白鹭掠过水面。", lng: 120.4100, lat: 32.5900, desc: "里下河原生湿地生态保护带，每年春秋候鸟栖息，配备科普标识牌与观鸟掩体。" },
    { id: "s5", name: "白甸荷塘慢行线", region: "白甸镇", type: "游玩", subCategory: "自然景观", distance: 4.8, thumb: "https://picsum.photos/id/1039/800/600", address: "白甸镇刘西村荷塘段", tags: ["赏荷骑行", "乡村慢游"], openTime: "全天开放", phone: "0513-88712045", ticket: "免费", signature: ["十里荷塘骑行", "荷花摄影亭", "采莲舟体验"], reviewSummary: "夏秋荷塘连片盛开，骑行步道平坦舒适。", lng: 120.3500, lat: 32.5800, desc: "串联白甸镇百亩荷塘与农家院落的乡村慢行绿道，夏季荷花盛开，骑行体验极佳。" },
    { id: "s6", name: "南莫古街记忆馆", region: "南莫镇", type: "游玩", subCategory: "文化遗址", distance: 7.3, thumb: "https://picsum.photos/id/1015/800/600", address: "南莫镇古街中段18号", tags: ["红色旅游", "老街记忆"], openTime: "09:00-16:30", phone: "0513-88581930", ticket: "免费", signature: ["青砖老街漫步", "红色记忆展厅", "老手艺活态展示"], reviewSummary: "保留了原汁原味的老街风貌与红色故事，静谧耐逛。", lng: 120.4900, lat: 32.5350, desc: "保留清末民初建筑风貌的古街记忆馆，集中展现南莫传统手工艺与市井生活记忆。" },
    { id: "s7", name: "海安滨河夜游线", region: "海安街道", type: "游玩", subCategory: "自然景观", distance: 1.9, thumb: "https://picsum.photos/id/1018/800/600", address: "海安街道通榆河风光带", tags: ["夜游灯光", "花鼓演艺"], openTime: "18:30-22:00", phone: "0513-88816520", ticket: "¥38", signature: ["通榆河光影秀", "水岸花鼓快闪", "画舫夜游"], reviewSummary: "夜景灯光璀璨夺目，偶遇海安花鼓表演太惊艳了。", lng: 120.4700, lat: 32.5500, desc: "海安城区核心滨河夜间文旅走廊，融合景观亮化、河岸步道与非遗花鼓光影演绎。" },
    { id: "s8", name: "曲塘农耕体验园", region: "曲塘镇", type: "游玩", subCategory: "农业观光", distance: 3.6, thumb: "https://picsum.photos/id/1020/800/600", address: "曲塘镇双新村农庄路", tags: ["亲子游", "农事研学"], openTime: "08:30-17:30", phone: "13912286610", ticket: "¥25", signature: ["插秧割稻体验", "传统水车互动", "土灶野炊"], reviewSummary: "农事体验项目丰富，小朋友玩得不亦乐乎。", lng: 120.3700, lat: 32.5650, desc: "面向亲子与学校研学团队的现代农耕实践园，可沉浸式体验四季农事与乡村手作。" },
    { id: "s9", name: "老坝港湿地游船", region: "李堡镇", type: "游玩", subCategory: "自然景观", distance: 10.3, thumb: "https://picsum.photos/id/1015/800/600", address: "李堡镇老坝港码头", tags: ["画舫游船", "滩涂风光"], openTime: "09:00-17:00", phone: "0513-88296688", ticket: "¥45", signature: ["湿地生态游船", "滩涂赶海科普", "河鲜观景码头"], reviewSummary: "乘船穿行湿地水道，视野开阔，导游风趣专业。", lng: 120.5150, lat: 32.5250, desc: "乘生态画舫穿行于老坝港湿地水道，全程约 40 分钟，尽览江海湿地风光。" },
    { id: "s10", name: "曲塘农趣采摘园", region: "曲塘镇", type: "游玩", subCategory: "农业观光", distance: 4.6, thumb: "https://picsum.photos/id/1025/800/600", address: "曲塘镇万庄村果园路", tags: ["果蔬采摘", "田园亲子"], openTime: "08:00-18:00", phone: "13815203391", ticket: "¥15", signature: ["四季鲜果采摘", "有机蔬菜大棚", "果园萌宠互动"], reviewSummary: "现摘草莓和梨子清甜多汁，老板热情实在。", lng: 120.3750, lat: 32.5600, desc: "生态绿色果蔬种植基地，春夏秋冬均有当季鲜果采摘，深受周边亲子家庭欢迎。" },
    // 美食类型（商户详情）
    { id: "m1", name: "海安花鼓宴·乡味餐厅", region: "海安街道", type: "美食", distance: 1.4, thumb: "https://picsum.photos/id/1080/800/600", address: "海安街道人民中路52号", tags: ["非遗主题", "地道河鲜"], openTime: "10:30-21:00", phone: "0513-88829901", ticket: "", signature: ["红烧河豚", "花鼓宴双人套餐", "江海米酒炖鸡"], reviewSummary: "菜品新鲜地道，花鼓主题氛围足，家庭聚餐首选。", lng: 120.4433, lat: 32.5402, desc: "融合海安花鼓文化元素的本土名菜餐厅，精选里下河生态河鲜与乡土食材。" },
    { id: "m2", name: "曲塘早茶社", region: "曲塘镇", type: "美食", distance: 2.4, thumb: "https://picsum.photos/id/292/800/600", address: "曲塘镇中心街26号", tags: ["百年早茶", "手作点心"], openTime: "06:00-13:30", phone: "0513-88625518", ticket: "", signature: ["蟹黄汤包", "烫干丝", "鱼汤面"], reviewSummary: "汤包皮薄汁鲜，清晨来一碗鱼汤面幸福感拉满。", lng: 120.3850, lat: 32.5550, desc: "曲塘镇人气早茶名店，坚持手工现做点心与慢熬鱼汤，体验地道苏中早茶文化。" },
    { id: "m3", name: "海味轻食厨房", region: "海安街道", type: "美食", distance: 1.1, thumb: "https://picsum.photos/id/431/800/600", address: "海安街道青年路33号", tags: ["江海轻食", "精致简餐"], openTime: "10:00-21:30", phone: "13626285512", ticket: "", signature: ["海鲜时蔬沙拉", "文蛤蒸蛋套餐", "低卡紫菜饭团"], reviewSummary: "食材新鲜清爽不油腻，年轻游客和白领都很喜欢。", lng: 120.4680, lat: 32.5450, desc: "主打江海新鲜食材与低脂健康理念的现代轻食餐厅，适合年轻游客快速就餐。" },
    { id: "m4", name: "老坝港河鲜馆", region: "李堡镇", type: "美食", distance: 5.8, thumb: "https://picsum.photos/id/1070/800/600", address: "李堡镇海滨路18号", tags: ["码头直供", "现捞现做"], openTime: "10:30-20:30", phone: "0513-88297712", ticket: "", signature: ["清蒸梅童鱼", "红烧昂刺鱼", "紫菜河虾煲"], reviewSummary: "河鲜海味都是当日码头直供，鲜掉眉毛性价比高。", lng: 120.5180, lat: 32.5260, desc: "紧邻老坝港渔码头，每日渔船直供鲜活海河鲜，原汁原味呈现江海风味。" },
    // 购物类型（商户详情）
    { id: "m5", name: "江海米酒文创铺", region: "曲塘镇", type: "购物", distance: 3.2, thumb: "https://picsum.photos/id/1060/800/600", address: "曲塘镇文化街12号", tags: ["古法酿造", "伴手礼"], openTime: "09:00-19:30", phone: "0513-88623409", ticket: "", signature: ["古法江海米酒", "花鼓文创礼盒", "桂花甜酒酿"], reviewSummary: "米酒醇香回甘，文创礼盒包装精美很适合送人。", lng: 120.3800, lat: 32.5700, desc: "汇集曲塘传统酿造米酒与海安非遗文创周边，支持现场品鉴与全国快递寄送。" },
    { id: "m6", name: "里下河稻香铺", region: "白甸镇", type: "购物", distance: 5.1, thumb: "https://picsum.photos/id/312/800/600", address: "白甸镇农贸市场旁", tags: ["地理标志", "新米直供"], openTime: "08:30-18:30", phone: "13962778823", ticket: "", signature: ["海安软米礼袋", "现磨米粉", "生态鸭蛋"], reviewSummary: "当季新米煮出来满屋飘香，口感软糯有嚼劲。", lng: 120.3600, lat: 32.5750, desc: "海安地理标志优质大米直营展销店，产地直发，品质可溯源。" },
    { id: "m7", name: "海安土特产超市", region: "海安街道", type: "购物", distance: 1.8, thumb: "https://picsum.photos/id/1018/800/600", address: "海安街道中坝南路88号", tags: ["一站购齐", "农旅优选"], openTime: "08:30-21:00", phone: "0513-88851268", ticket: "", signature: ["海安桑果糕", "海安大米", "麻虾酱"], reviewSummary: "本地农特产品类齐全价格公道，支持全国快递。", lng: 120.4610, lat: 32.5410, desc: "海安各镇街名优农特产一站式展销超市，明码标价，适合返程采购伴手礼。" },
    { id: "m8", name: "雅周农家工坊", region: "雅周镇", type: "购物", distance: 7.2, thumb: "https://picsum.photos/id/1065/800/600", address: "雅周镇农创路6号", tags: ["手工手作", "乡村好物"], openTime: "09:00-17:30", phone: "13584621190", ticket: "", signature: ["手工挂面", "土榨菜籽油", "腌渍萝卜干"], reviewSummary: "纯手工古法制作，能现场看到晾晒与压榨过程。", lng: 120.4230, lat: 32.5120, desc: "依托村集体合作社打造的农创工坊，可参观传统酿造工艺并选购手作农产。" },
    // 住宿类型（商户详情）
    { id: "m9", name: "水岸民宿·泊心里", region: "角斜镇", type: "住宿", distance: 9.5, thumb: "https://picsum.photos/id/1031/800/600", address: "角斜镇滨湖路8号", tags: ["临湖观景", "静谧禅意"], openTime: "24小时营业", phone: "0513-88246690", ticket: "", signature: ["乡村温泉", "临湖露台下午茶", "农家早餐定制"], reviewSummary: "推窗见湖心旷神怡，管家服务贴心周到。", lng: 120.5100, lat: 32.5200, desc: "枕水而居的精品乡村度假民宿，推窗见湖景，提供茶室、露营草坪与亲子活动空间。" },
    { id: "m10", name: "花鼓水巷客栈", region: "雅周镇", type: "住宿", distance: 6.8, thumb: "https://picsum.photos/id/1043/800/600", address: "雅周镇水巷路15号", tags: ["水乡院落", "非遗文化"], openTime: "24小时营业", phone: "0513-88458821", ticket: "", signature: ["花鼓文化主题房", "庭院围炉煮茶", "水乡汉服体验"], reviewSummary: "白墙黛瓦小院很有韵味，晚上听水声入眠很放松。", lng: 120.4250, lat: 32.5150, desc: "位于雅周水巷古韵街区，白墙黛瓦，闹中取静，适合家庭周末短途度假。" },
    { id: "m11", name: "南莫里巷民宿", region: "南莫镇", type: "住宿", distance: 8.2, thumb: "https://picsum.photos/id/1016/800/600", address: "南莫镇里巷7号", tags: ["古巷静居", "高性价比"], openTime: "24小时营业", phone: "13773784402", ticket: "", signature: ["古街早茶代购", "私享天井茶室", "亲子绘本角"], reviewSummary: "藏在古巷里的宝藏小院，干净整洁性价比很高。", lng: 120.4850, lat: 32.5300, desc: "由老宅改造而成的江南庭院民宿，院内绿植雅致，步行可达南莫古街记忆馆。" },
    { id: "m12", name: "墩头湖畔客栈", region: "墩头镇", type: "住宿", distance: 6.5, thumb: "https://picsum.photos/id/1032/800/600", address: "墩头镇湖景路22号", tags: ["湿地湖景", "垂钓休闲"], openTime: "24小时营业", phone: "0513-88536618", ticket: "", signature: ["湖畔垂钓平台", "湿地观鸟向导", "现炖湖鱼晚餐"], reviewSummary: "紧邻观鸟湿地，清晨看湖景喝茶非常治愈。", lng: 120.4120, lat: 32.5880, desc: "紧邻墩头湿地观鸟带，清晨可听鸟鸣，傍晚可赏湖面落日，深受摄影爱好者青睐。" }
  ];

  const seedMap = {};
  seeds.forEach((item) => { seedMap[item.id] = item; });

  function hashText(key) {
    let hash = 2166136261;
    for (const char of String(key)) hash = Math.imul(hash ^ char.charCodeAt(0), 16777619);
    return hash >>> 0;
  }

  function loadOverrides() {
    try {
      const raw = localStorage.getItem(overridesKey);
      if (!raw) return {};
      const parsed = JSON.parse(raw);
      return parsed && typeof parsed === "object" && !Array.isArray(parsed) ? parsed : {};
    } catch (e) {
      return {};
    }
  }

  function normalizeTags(val, fallback) {
    if (Array.isArray(val)) return PoiFields.tags(val);
    if (typeof val === "string" && val.trim()) {
      return PoiFields.tags(val);
    }
    return fallback;
  }

  function resolveOverrideTicket(ov) {
    if (!ov || typeof ov !== "object") return undefined;
    const amount = PoiFields.priceOf(ov);
    if (amount != null) return PoiFields.priceText(amount);
    if (ov.ticket !== undefined && ov.ticket !== null) return String(ov.ticket);
    if (ov.ticketPrice !== undefined && ov.ticketPrice !== null) return String(ov.ticketPrice);
    return undefined;
  }

  function finiteNumber(value) {
    return value !== undefined && value !== null && value !== "" && Number.isFinite(Number(value));
  }

  function regionCenter(region) {
    let lat = 0, lng = 0, count = 0;
    seeds.forEach((item) => {
      if (item.region !== region || !finiteNumber(item.lat) || !finiteNumber(item.lng)) return;
      lat += Number(item.lat);
      lng += Number(item.lng);
      count += 1;
    });
    if (count) return { lat: lat / count, lng: lng / count };
    let allLat = 0, allLng = 0;
    seeds.forEach((item) => {
      if (!finiteNumber(item.lat) || !finiteNumber(item.lng)) return;
      allLat += Number(item.lat);
      allLng += Number(item.lng);
      count += 1;
    });
    return count ? { lat: allLat / count, lng: allLng / count } : { lat: 32.545, lng: 120.458 };
  }

  function defaultCoord(id, region) {
    const center = regionCenter(region);
    const h1 = hashText(`${id}:lat`);
    const h2 = hashText(`${id}:lng`);
    const lat = center.lat + ((h1 % 1000) / 1000 - 0.5) * 0.024;
    const lng = center.lng + ((h2 % 1000) / 1000 - 0.5) * 0.032;
    return {
      lat: Number(lat.toFixed(4)),
      lng: Number(lng.toFixed(4))
    };
  }

  function resolveCoord(source, id, region) {
    if (source && finiteNumber(source.lng) && finiteNumber(source.lat)) {
      return { lng: Number(source.lng), lat: Number(source.lat) };
    }
    return defaultCoord(id, region);
  }

  function getEffectiveList() {
    const overrides = loadOverrides();
    const seen = {};
    const result = [];

    seeds.forEach((item) => {
      seen[item.id] = true;
      const ov = overrides[item.id];
      if (!ov || typeof ov !== "object") {
        result.push(Object.assign({}, item));
        return;
      }
      if (ov.enabled === false || ov.deleted === true) return;
      const merged = Object.assign({}, item);
      if (ov.name) merged.name = String(ov.name);
      if (ov.region) merged.region = String(ov.region);
      const mergedTypes = PoiFields.types(ov.type || merged.type);
      merged.type = mergedTypes.length ? mergedTypes : PoiFields.types(item.type);
      if ("subCategory" in ov) {
        merged.subCategory = PoiFields.hasScenic(merged.type) && ov.subCategory ? String(ov.subCategory) : "";
      } else if (!PoiFields.hasScenic(merged.type)) {
        merged.subCategory = "";
      }
      if (ov.thumb) merged.thumb = String(ov.thumb);
      if (ov.address) merged.address = String(ov.address);
      if (ov.openTime) merged.openTime = String(ov.openTime);
      if (ov.phone) merged.phone = String(ov.phone);
      const ovTicket = resolveOverrideTicket(ov);
      if (ovTicket !== undefined) merged.ticket = ovTicket;
      if (ov.reviewSummary) merged.reviewSummary = String(ov.reviewSummary);
      if (ov.distance !== undefined && ov.distance !== null && !Number.isNaN(Number(ov.distance))) {
        merged.distance = Number(ov.distance);
      }
      merged.tags = normalizeTags(ov.tags, merged.tags);
      merged.signature = ov.signature != null
        ? PoiFields.signaturesForTypes(ov.signature, merged.type)
        : PoiFields.signaturesForTypes(merged.signature, merged.type);
      if (ov.desc != null) merged.desc = String(ov.desc);
      const coord = resolveCoord(ov, item.id, merged.region);
      if (finiteNumber(ov.lng) && finiteNumber(ov.lat)) {
        merged.lng = Number(ov.lng);
        merged.lat = Number(ov.lat);
      } else if (!finiteNumber(merged.lng) || !finiteNumber(merged.lat)) {
        merged.lng = coord.lng;
        merged.lat = coord.lat;
      }
      result.push(merged);
    });

    Object.keys(overrides).forEach((id) => {
      if (seen[id]) return;
      const ov = overrides[id];
      if (!ov || typeof ov !== "object" || ov.enabled === false || ov.deleted === true || !ov.name) return;
      const parsedTypes = PoiFields.types(ov.type);
      const poiTypes = parsedTypes.length ? parsedTypes : ["游玩"];
      const isScenicPoi = PoiFields.hasScenic(poiTypes);
      const poiRegion = ov.region ? String(ov.region) : "海安街道";
      const ovTicket = resolveOverrideTicket(ov);
      const coord = resolveCoord(ov, id, poiRegion);
      result.push({
        id,
        name: String(ov.name),
        region: poiRegion,
        type: poiTypes,
        subCategory: isScenicPoi ? (ov.subCategory ? String(ov.subCategory) : "特色景点") : "",
        distance: (ov.distance !== undefined && ov.distance !== null && !Number.isNaN(Number(ov.distance))) ? Number(ov.distance) : 3.5,
        thumb: ov.thumb ? String(ov.thumb) : "https://picsum.photos/id/1043/800/600",
        address: ov.address ? String(ov.address) : (poiRegion + "精选点位"),
        tags: normalizeTags(ov.tags, []),
        openTime: ov.openTime ? String(ov.openTime) : "08:30-17:30",
        phone: ov.phone ? String(ov.phone) : "",
        ticket: ovTicket !== undefined ? ovTicket : (isScenicPoi ? "免费" : ""),
        signature: PoiFields.signaturesForTypes(ov.signature, poiTypes),
        reviewSummary: ov.reviewSummary ? String(ov.reviewSummary) : (ov.desc ? String(ov.desc) : ""),
        desc: ov.desc != null ? String(ov.desc) : (ov.reviewSummary ? String(ov.reviewSummary) : ""),
        lng: coord.lng,
        lat: coord.lat
      });
    });

    return window.PoiRatings ? PoiRatings.attach(result, overrides) : result;
  }

  function getSeed(id) {
    return seedMap[id] || null;
  }

  function getEffectivePoi(id) {
    return getEffectiveList().find((item) => item.id === id) || null;
  }

  function buildDetailLink(item, from = "") {
    const itemTypes = PoiFields.types(item.type);
    const isScenic = PoiFields.hasScenic(itemTypes);
    const itemType = isScenic ? "scenic" : "merchant";
    const targetPage = isScenic ? "../scenic-detail-390x844/index.html" : "../merchant-detail-390x844/index.html";
    const params = new URLSearchParams({
      id: String(item.id || ""),
      type: itemType,
      name: String(item.name || ""),
      region: String(item.region || ""),
      bizType: itemTypes.join("|"),
      subCategory: isScenic ? String(item.subCategory || "") : "",
      distance: String(Number(item.distance || 0).toFixed(1)),
      tags: (item.tags || []).join("|"),
      openTime: String(item.openTime || ""),
      phone: String(item.phone || ""),
      ticket: String(item.ticket || ""),
      signature: JSON.stringify(PoiFields.signaturesForTypes(item.signature, itemTypes)),
      reviewSummary: String(item.reviewSummary || ""),
      desc: String(item.desc || ""),
      thumb: String(item.thumb || ""),
      address: String(item.address || "")
    });
    if (from) params.set("from", from);
    return `${targetPage}?${params.toString()}`;
  }

  function getMapPois(from = "") {
    return getEffectiveList().map((item) => {
      const itemTypes = PoiFields.types(item.type);
      const isScenic = PoiFields.hasScenic(itemTypes);
      const coord = resolveCoord(item, item.id, item.region);
      return {
        id: item.id,
        name: item.name,
        region: item.region,
        type: isScenic ? "scenic" : "merchant",
        address: item.address,
        lat: coord.lat,
        lng: coord.lng,
        tags: Array.isArray(item.tags) ? item.tags : [],
        link: buildDetailLink(item, from)
      };
    });
  }

  const commentAuthors = [
    "陈女士", "徐先生", "王先生", "周女士", "李先生", "孙女士",
    "赵先生", "钱女士", "吴先生", "郑先生", "王女士", "冯先生",
    "褚女士", "卫先生", "蒋女士", "沈先生", "韩女士", "杨女士"
  ];

  function getSeedComments(id, poi) {
    const info = poi || getEffectivePoi(id) || { id, name: id, region: "", type: "游玩", tags: [], signature: [] };
    const types = PoiFields.types(info.type);
    const isScenic = PoiFields.hasScenic(types);
    const mainType = isScenic
      ? "游玩"
      : (types.find((t) => ["美食", "购物", "住宿"].includes(t)) || types[0] || "美食");
    const tags = Array.isArray(info.tags) ? info.tags : PoiFields.tags(info.tags);
    const signatures = PoiFields.allSignatureNames(info.signature, types);
    const name = String(info.name || id);
    const region = String(info.region || "海安");
    const subCategory = String(info.subCategory || "");

    const defaultTag = isScenic
      ? (subCategory || "风景")
      : (mainType === "美食" ? "地道口味" : mainType === "购物" ? "本地好物" : "舒适住宿");
    const tag0 = tags[0] || defaultTag;
    const tag1 = tags[1] || tag0;
    const sig0 = signatures[0] || tag0;
    const sig1 = signatures[1] || tag1;
    const sig2 = signatures[2] || sig1;

    let texts;
    if (isScenic) {
      texts = [
        `${name}的${sig0}很值得体验，${tag0}名副其实，周末来逛一圈心情都变好了。`,
        `${region}这边环境不错，${sig1}特别适合拍照，${tag1}也很有特色。`,
        `${subCategory ? subCategory + "氛围" : "整体体验"}很好，${sig2}值得慢慢看，推荐给带娃和爱拍照的朋友。`
      ];
    } else if (mainType === "美食") {
      texts = [
        `${name}的${sig0}味道很正，${tag0}氛围足，上菜速度也快。`,
        `冲着${sig1}来的，没有失望，${tag0}和${tag1}都很合口味。`,
        `${region}本地风味，${sig2}很下饭，适合家庭聚餐或朋友小聚。`
      ];
    } else if (mainType === "购物") {
      texts = [
        `${name}的${sig0}做工精致，${tag0}，买回去当伴手礼很合适。`,
        `${sig1}品质不错，${tag0}和${tag1}选择挺多，价格也实在。`,
        `${region}逛到的宝藏店铺，${sig2}很有本地特色，店员讲解也耐心。`
      ];
    } else if (mainType === "住宿") {
      texts = [
        `入住${name}体验很好，${sig0}很加分，${tag0}让人放松。`,
        `${region}的${tag0}民宿，${sig1}做得贴心，房间干净整洁。`,
        `${sig2}很适合度假节奏，晚上安静，早上还能感受${tag1}。`
      ];
    } else {
      texts = [
        `${name}的${sig0}体验不错，${tag0}值得一试。`,
        `${region}的${tag0}点位，${sig1}给人印象深刻。`,
        `${sig2}很有特色，整体体验舒心，会推荐给朋友。`
      ];
    }

    const hash = hashText(id);
    const starPatterns = [[5, 5, 4], [5, 4, 5], [4, 5, 5]];
    const stars = starPatterns[hash % starPatterns.length];
    const minutes = [2 + (hash % 7), 8 + ((hash >> 3) % 12), 24 + ((hash >> 6) % 36)];

    return texts.map((text, index) => ({
      id: index + 1,
      user: commentAuthors[(hash + index * 5) % commentAuthors.length],
      time: `${minutes[index]}分钟前`,
      stars: stars[index],
      text,
      reply: index === 0 ? `官方回复：感谢分享，欢迎再来${name}。` : ""
    }));
  }

  return {
    overridesKey,
    seeds,
    getSeed,
    getEffectiveList,
    getEffectivePoi,
    buildDetailLink,
    getMapPois,
    getSeedComments
  };
})();
