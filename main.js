(() => {
  'use strict';
  const cfg = window.NEARME_LANDING_CONFIG || {};
  const languageKey = 'nearme_language'; // EXACT SAME KEY as NearMe Mini App's i18n.js
  const supported = new Set(['en-US', 'zh-CN']);
  const query = new URLSearchParams(window.location.search);
  const mode = query.get('preview') || '';
  const picker = document.getElementById('languageScreen');
  const landing = document.getElementById('landingScreen');
  const langLabel = document.getElementById('languageLabel');
  const toast = document.getElementById('toast');
  let activeLanguage = 'en-US';
  let toastTimer = null;

  const translations = {
    'en-US': {
      afterdark:'NEARME AFTER DARK ✦', city_kl:'Kuala Lumpur', city_penang:'Penang', city_johor:'Johor Bahru', city_kk:'Kota Kinabalu', city_kuching:'Kuching',
      nav_categories:'Categories', nav_locations:'Locations', nav_how:'How it works', nav_how_short:'About', nav_open:'Open App ↗',
      hero_badge:'MALAYSIA NIGHTLIFE & LIFESTYLE', hero_line1:'Great places.', hero_line2:'Right around you.',
      hero_desc:'Discover nightlife, KTV, lounges, wellness and lifestyle experiences — nearby or anywhere in Malaysia.',
      open_telegram:'Explore on Telegram', browse_categories:'Browse categories', hero_feature1:'Browse by state & city', hero_feature2:'Explore nearby',
      mock_welcome:'Hello, explorer', mock_hero:'DISCOVER YOUR SCENE', mock_scene:'Find your next favorite spot.', mock_malaysia:'Explore Malaysia', mock_category:'Explore by category',
      nav_discover:'Discover', nav_saved:'Saved', nav_map:'Map', nav_community:'Community', phone_flexible:'Discover across Malaysia', phone_lifestyle:'Your next experience',
      category_kicker:'EXPLORE BY CATEGORY', category_title:'What are you looking for?', category_desc:'From lively nights to a relaxing escape, find your kind of place.',
      cat_nightlife:'Nightlife', cat_nightlife_desc:'Clubs & nightlife', cat_ktv:'KTV & Karaoke', cat_ktv_desc:'Sing & celebrate',
      cat_lounges:'Lounges', cat_lounges_desc:'Take it easy', cat_bars:'Pubs & Bars', cat_bars_desc:'Meet & unwind',
      cat_music:'Live Music', cat_music_desc:'Feel the rhythm', cat_wellness:'Wellness', cat_wellness_desc:'Relax & recharge',
      cat_cafe:'Cafés', cat_cafe_desc:'Coffee & catch-ups', cat_lifestyle:'Lifestyle', cat_lifestyle_desc:'More local experiences',
      category_cta_note:'All categories are available inside the Mini App.', category_cta:'Start exploring',
      location_kicker:'EXPLORE MALAYSIA', location_title1:'Near you.', location_title2:'Or anywhere next.',
      location_desc:"Planning a weekend in another city? Browse by state and area, or find places around you when you're out.",
      select_state:'Choose a state or federal territory', state_all:'All Malaysia', location_cta:'Open NearMe to explore',
      selected_area:(s) => s ? `Selected: ${s}. Browse actual listings in the Mini App.` : 'Select a state to preview a destination, then open the Mini App to browse listings.',
      how_kicker:'THE NEARME EXPERIENCE', how_title:'Your next plan starts here.', how_desc:"A simple way to discover what's happening around Malaysia.",
      step1_title:'Choose your area', step1_desc:'Start nearby or browse another city.', step2_title:'Find your scene', step2_desc:'Explore places by category and interest.', step3_title:'Open in Telegram', step3_desc:'View listings and find out more inside NearMe.',
      closing_kicker:'READY TO EXPLORE?', closing_title:'Discover more with NearMe.', closing_desc:"Your gateway to Malaysia's nightlife and lifestyle discoveries.",
      business_title:'Own a business?', business_desc:"Bring your venue or service to NearMe's discovery platform.", business_cta:'Advertise with NearMe',
      footer_brand:'Malaysia Nightlife & Lifestyle Discovery', footer_legal:'For adult audiences. Advertised listings are subject to review.', privacy:'Privacy notice',
      preview_link:'Preview mode: set your actual Telegram Mini App link in config.js first.', advertiser_link:'Preview mode: set your advertiser contact link in config.js first.',
    },
    'zh-CN': {
      afterdark:'NEARME 夜生活 ✦', city_kl:'吉隆坡', city_penang:'槟城', city_johor:'新山', city_kk:'亚庇', city_kuching:'古晋',
      nav_categories:'分类', nav_locations:'地区', nav_how:'使用方式', nav_how_short:'关于', nav_open:'打开应用 ↗',
      hero_badge:'马来西亚夜生活与生活指南', hero_line1:'精彩好去处。', hero_line2:'就在您身边。',
      hero_desc:'探索马来西亚的夜生活、KTV、酒廊、养生休闲和本地生活体验。无论在附近或计划前往其他城市，都能轻松发现。',
      open_telegram:'在 Telegram 探索', browse_categories:'浏览分类', hero_feature1:'按州属及城市浏览', hero_feature2:'探索附近好去处',
      mock_welcome:'您好，探索者', mock_hero:'发现您的精彩生活', mock_scene:'寻找下一家心仪商家。', mock_malaysia:'探索马来西亚', mock_category:'按分类探索',
      nav_discover:'发现', nav_saved:'收藏', nav_map:'地图', nav_community:'社区', phone_flexible:'探索全马好去处', phone_lifestyle:'下一站精彩体验',
      category_kicker:'按分类探索', category_title:'您正在寻找什么？', category_desc:'从热闹夜生活到轻松休闲，发现适合您的好去处。',
      cat_nightlife:'夜生活', cat_nightlife_desc:'夜店与娱乐', cat_ktv:'KTV 与卡拉 OK', cat_ktv_desc:'尽情欢唱',
      cat_lounges:'酒廊', cat_lounges_desc:'惬意放松', cat_bars:'酒吧与酒馆', cat_bars_desc:'轻松聚会',
      cat_music:'现场音乐', cat_music_desc:'享受现场音乐', cat_wellness:'养生休闲', cat_wellness_desc:'放松身心',
      cat_cafe:'咖啡馆', cat_cafe_desc:'咖啡与相聚', cat_lifestyle:'生活体验', cat_lifestyle_desc:'更多本地选择',
      category_cta_note:'所有分类均可在 NearMe Mini App 内浏览。', category_cta:'开始探索',
      location_kicker:'探索马来西亚', location_title1:'身边好去处。', location_title2:'全马任您探索。',
      location_desc:'计划到其他城市度周末？可按州属及地区浏览，或在外出时探索附近的好去处。',
      select_state:'选择州属或联邦直辖区', state_all:'全马地区', location_cta:'打开 NearMe 探索',
      selected_area:(s) => s ? `已选择：${s}。请前往 Mini App 浏览实际商家。` : '选择州属预览目的地，再进入 Mini App 浏览商家资料。',
      how_kicker:'NearMe 体验', how_title:'精彩计划，从这里开始。', how_desc:'简单探索马来西亚各地的夜生活与生活体验。',
      step1_title:'选择地区', step1_desc:'从您附近开始，或浏览其他城市。', step2_title:'寻找喜爱的体验', step2_desc:'按类别与兴趣探索适合自己的地方。', step3_title:'通过 Telegram 打开', step3_desc:'进入 NearMe 查看商家资料及更多详情。',
      closing_kicker:'准备好探索了吗？', closing_title:'与 NearMe 发现更多精彩。', closing_desc:'开启马来西亚夜生活与本地生活探索之旅。',
      business_title:'您是商家吗？', business_desc:'让您的场所或服务加入 NearMe 商家展示平台。', business_cta:'在 NearMe 投放广告',
      footer_brand:'马来西亚夜生活与生活指南', footer_legal:'面向成年用户。广告商家资料须经过审核。', privacy:'隐私声明',
      preview_link:'预览模式：请先在 config.js 填入真实的 Telegram Mini App 链接。', advertiser_link:'预览模式：请先在 config.js 填入商家广告咨询链接。',
    }
  };

  const states = [
    ['Johor','柔佛'],['Kedah','吉打'],['Kelantan','吉兰丹'],['Melaka','马六甲'],
    ['Negeri Sembilan','森美兰'],['Pahang','彭亨'],['Perak','霹雳'],['Perlis','玻璃市'],
    ['Pulau Pinang','槟城'],['Sabah','沙巴'],['Sarawak','砂拉越'],['Selangor','雪兰莪'],
    ['Terengganu','登嘉楼'],['Wilayah Persekutuan Kuala Lumpur','吉隆坡联邦直辖区'],
    ['Wilayah Persekutuan Putrajaya','布城联邦直辖区'],['Wilayah Persekutuan Labuan','纳闽联邦直辖区']
  ];
  const pickerState = document.getElementById('statePicker');

  function storageGet() { try { return localStorage.getItem(languageKey); } catch (_) { return null; } }
  function storageSet(v) { try { localStorage.setItem(languageKey, v); } catch (_) {} }
  function isSafeHttpUrl(input) {
    if (typeof input !== 'string' || !input.trim()) return false;
    try { const u = new URL(input); return u.protocol === 'https:' && u.username === '' && u.password === ''; } catch (_) { return false; }
  }
  function notice(message) {
    clearTimeout(toastTimer); toast.textContent = message; toast.hidden = false;
    toastTimer = setTimeout(() => { toast.hidden = true; }, 4400);
  }
  function renderStateOptions() {
    const previous = pickerState.value;
    const t = translations[activeLanguage];
    pickerState.replaceChildren();
    const all = document.createElement('option'); all.value=''; all.textContent = t.state_all; pickerState.append(all);
    states.forEach(([en,zh]) => {
      const el = document.createElement('option'); el.value = en; el.textContent = activeLanguage === 'zh-CN' ? zh : en;
      pickerState.append(el);
    });
    pickerState.value = previous;
    refreshStateText();
  }
  function refreshStateText() {
    const i = states.findIndex(x => x[0] === pickerState.value);
    const selected = i < 0 ? '' : states[i][activeLanguage === 'zh-CN' ? 1 : 0];
    document.getElementById('selectedLocationText').textContent = translations[activeLanguage].selected_area(selected);
  }
  function setLanguage(lang, persist = true) {
    if (!supported.has(lang)) return;
    activeLanguage = lang; document.documentElement.lang = lang;
    const dict = translations[lang];
    document.querySelectorAll('[data-t]').forEach(el => {
      const value = dict[el.dataset.t];
      if (typeof value === 'string') el.textContent = value;
    });
    langLabel.textContent = lang === 'zh-CN' ? '简体中文' : 'English';
    document.title = lang === 'zh-CN' ? 'NearMe · 马来西亚夜生活与生活指南' : 'NearMe · Malaysia Nightlife & Lifestyle Discovery';
    renderStateOptions();
    if (persist) storageSet(lang);
  }
  function showLanding() {
    picker.hidden=true;landing.hidden=false;window.scrollTo({top:0,behavior:'instant'});
  }
  function showPicker() {
    landing.hidden=true;picker.hidden=false;window.scrollTo({top:0,behavior:'instant'});
    const first = picker.querySelector('[data-choose]'); if (first) first.focus({preventScroll:true});
  }
  document.querySelectorAll('[data-choose]').forEach(button => {
    button.addEventListener('click', () => { setLanguage(button.dataset.choose); showLanding(); });
  });
  document.getElementById('changeLanguage').addEventListener('click', showPicker);
  pickerState.addEventListener('change', refreshStateText);
  document.querySelectorAll('[data-link]').forEach(anchor => {
    const key = anchor.dataset.link;
    const url = key === 'advertiser' ? cfg.advertiserUrl : cfg.telegramMiniAppUrl;
    if (isSafeHttpUrl(url)) anchor.href = url;
    anchor.addEventListener('click', e => {
      if (!isSafeHttpUrl(url)) {
        e.preventDefault(); notice(translations[activeLanguage][key === 'advertiser' ? 'advertiser_link' : 'preview_link']);
      }
    });
  });
  const privacy = document.getElementById('privacyLink');
  if (isSafeHttpUrl(cfg.privacyUrl)) { privacy.href=cfg.privacyUrl; privacy.hidden=false; }
  document.getElementById('introYear').textContent = new Date().getFullYear();
  document.getElementById('currentYear').textContent = new Date().getFullYear();
  setLanguage('en-US', false);
  const saved = storageGet();
  if (mode === 'language') showPicker();
  else if (mode === 'en' || mode === 'zh') { setLanguage(mode === 'zh' ? 'zh-CN' : 'en-US', false); showLanding(); }
  else if (supported.has(saved)) { setLanguage(saved,false); showLanding(); }
  else showPicker();
})();
