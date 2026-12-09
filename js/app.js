/**
 * L'HÉRITAGE COFFEE ROASTERS - 前端核心互動邏輯
 * 包含：官網展示、名茶線上選購（多規格）、購物袋抽屜、試跑結帳流程與 Web Audio 聲景
 */

document.addEventListener("DOMContentLoaded", () => {
  // 初始化語系系統
  if (typeof I18nManager !== "undefined") {
    I18nManager.init();
    I18nManager.applyStaticTranslations();
  }
  initLanguageSwitcher();

  // 載入資料
  let siteData = StorageManager.loadData();
  let currentCategory = "all";
  let searchQuery = "";

  // 1. 初始化頁面各版塊
  initHeroAndPhilosophy(siteData);
  initBrewingMethods(siteData);
  initSeasonalSpecials(siteData);
  initInteriorSpaces(siteData);
  renderMenuList();

  // 初始化茶包專區與購物車狀態
  initTeaProducts(siteData);
  updateCartBadge();
  setupCartDrawerEvents();
  setupCheckoutEvents();

  // 初始化開站 12 秒聖誕雪花特效、可視化日曆與一鍵回頂部按鈕
  initOpeningSnowfall();
  initReservationCalendar();
  initBackToTopBtn();

  // 監聽資料變更（當後台 CRUD 修改時即時刷新前台）
  window.addEventListener("lheritage_data_updated", (e) => {
    siteData = e.detail;
    renderMenuList();
    initSeasonalSpecials(siteData);
    initTeaProducts(siteData);
    initInteriorSpaces(siteData);
    if (typeof refreshAdminTables === "function") {
      refreshAdminTables();
    }
  });

  // 監聽語言切換事件，即時重新渲染全站動態內容
  window.addEventListener("lheritage_lang_changed", () => {
    initHeroAndPhilosophy(siteData);
    initBrewingMethods(siteData);
    initSeasonalSpecials(siteData);
    initInteriorSpaces(siteData);
    renderMenuList();
    initTeaProducts(siteData);
    renderReservationCalendar();
    renderCartDrawer();
    const soundBtn = document.getElementById("ambientSoundBtn");
    if (soundBtn && typeof I18nManager !== "undefined") {
      const textEl = soundBtn.querySelector(".sound-text");
      if (textEl) {
        textEl.textContent = isPlayingAmbient ? I18nManager.t("soundBtnPlaying") : I18nManager.t("soundBtnIdle");
      }
    }
  });

  // 監聽購物車變更
  window.addEventListener("lheritage_cart_updated", () => {
    updateCartBadge();
    renderCartDrawer();
  });

  // 2. 菜單分類篩選與搜尋
  const filterTabs = document.querySelectorAll(".menu-tab-btn");
  filterTabs.forEach(tab => {
    tab.addEventListener("click", () => {
      filterTabs.forEach(t => t.classList.remove("active"));
      tab.classList.add("active");
      currentCategory = tab.dataset.category;
      renderMenuList();
    });
  });

  const searchInput = document.getElementById("menuSearchInput");
  if (searchInput) {
    searchInput.addEventListener("input", (e) => {
      searchQuery = e.target.value.trim().toLowerCase();
      renderMenuList();
    });
  }

  // 3. 渲染菜單品項列表
  function renderMenuList() {
    const grid = document.getElementById("menuGrid");
    if (!grid) return;

    const rawItems = siteData.menuItems || [];
    const defaultMenuMap = {};
    (DEFAULT_COFFEE_DATA.menuItems || []).forEach(d => { defaultMenuMap[d.id] = d; });

    let items = rawItems.map(item =>
      typeof I18nManager !== "undefined"
        ? I18nManager.translateItem("menuItems", item, defaultMenuMap[item.id])
        : item
    );

    // 依類別篩選
    if (currentCategory !== "all") {
      if (currentCategory === "seasonal") {
        items = items.filter(i => i.isSeasonal || i.category === "seasonal");
      } else {
        items = items.filter(i => i.category === currentCategory && !i.isSeasonal);
      }
    }

    // 依搜尋字串篩選
    if (searchQuery) {
      items = items.filter(i => {
        const text = `${i.name} ${i.enName || ''} ${i.desc || ''} ${(i.notes || []).join(' ')} ${i.origin || ''}`.toLowerCase();
        return text.includes(searchQuery);
      });
    }

    if (items.length === 0) {
      const emptyTitle = typeof I18nManager !== "undefined" ? I18nManager.t("menuEmptyTitle") : "未尋得符合條件的私人典藏品項";
      const emptyDesc = typeof I18nManager !== "undefined" ? I18nManager.t("menuEmptyDesc") : "請嘗試不同關鍵字，或洽詢私人侍豆師客製推薦。";
      grid.innerHTML = `
        <div style="grid-column: 1 / -1; text-align: center; padding: 60px 20px; color: var(--text-secondary);">
          <div style="font-size: 2rem; margin-bottom: 12px; color: var(--gold-primary);">❖</div>
          <p style="font-size: 1.1rem; margin-bottom: 8px;">${emptyTitle}</p>
          <p style="font-size: 0.85rem; color: var(--text-muted);">${emptyDesc}</p>
        </div>
      `;
      return;
    }

    const originPrefix = typeof I18nManager !== "undefined" ? I18nManager.t("menuOriginPrefix") : "產地：";
    const originDefault = typeof I18nManager !== "undefined" ? I18nManager.t("menuOriginDefault") : "嚴選私家特調";
    const detailBtnText = typeof I18nManager !== "undefined" ? I18nManager.t("menuDetailBtn") : "品鑑詳情";

    grid.innerHTML = items.map(item => {
      const notesHtml = (item.notes || []).map(note => `<span class="menu-card-tag">${note}</span>`).join("");
      const badgeHtml = item.badge ? `<div class="menu-card-badge">${item.badge}</div>` : "";
      return `
        <div class="menu-card" data-item-id="${item.id}">
          <div class="menu-card-img-wrap">
            <img src="${item.image || 'https://images.unsplash.com/photo-1498804103079-a6351b050096?auto=format&fit=crop&w=800&q=80'}" alt="${item.name}" class="menu-card-img" loading="lazy">
          </div>
          <div class="menu-card-content">
            ${badgeHtml}
            <div class="menu-card-header">
              <div class="menu-card-title-group">
                <h3>${item.name}</h3>
                <div class="menu-card-en">${item.enName || ''}</div>
              </div>
              <div class="menu-card-price">NT$ ${Number(item.price).toLocaleString()}</div>
            </div>
            <p class="menu-card-desc">${item.desc || ''}</p>
            <div class="menu-card-tags">${notesHtml}</div>
            <div class="menu-card-footer">
              <span style="font-size: 0.76rem; color: var(--text-muted);">${item.origin ? originPrefix + item.origin.split(' ')[0] : originDefault}</span>
              <button class="btn-view-details" onclick="openProductModal('${item.id}')">
                ${detailBtnText} <span>→</span>
              </button>
            </div>
          </div>
        </div>
      `;
    }).join("");
  }

  // 4. 開店旨意與價值觀
  function initHeroAndPhilosophy(data) {
    const valuesContainer = document.getElementById("philosophyValues");
    if (valuesContainer && data.philosophy && data.philosophy.values) {
      const values = typeof I18nManager !== "undefined"
        ? I18nManager.translatePhilosophyValues(data.philosophy.values)
        : data.philosophy.values;
      valuesContainer.innerHTML = values.map(v => `
        <div class="value-card">
          <div class="value-icon">❖</div>
          <div class="value-info">
            <h4>${v.title}</h4>
            <p>${v.desc}</p>
          </div>
        </div>
      `).join("");
    }
  }

  // 5. 製做方法 (Brewing Methods)
  function initBrewingMethods(data) {
    const container = document.getElementById("craftMethodsGrid");
    if (!container || !data.brewingMethods) return;

    const paramPrefix = typeof I18nManager !== "undefined" ? I18nManager.t("craftParamPrefix") : "❖ 萃取工藝規範：";

    container.innerHTML = data.brewingMethods.map(rawM => {
      const m = typeof I18nManager !== "undefined"
        ? I18nManager.translateItem("brewingMethods", rawM)
        : rawM;
      return `
        <div class="craft-card">
          <div class="craft-img-wrap">
            <img src="${m.image}" alt="${m.name}" loading="lazy">
            <div class="craft-tag-badge">${m.tag}</div>
          </div>
          <div class="craft-body">
            <div class="craft-en-name">${m.enName}</div>
            <h3 class="craft-name">${m.name}</h3>
            <p class="craft-desc">${m.desc}</p>
            <div class="craft-parameters">${paramPrefix}${m.parameters}</div>
          </div>
        </div>
      `;
    }).join("");
  }

  // 6. 特別季節限定商品 (Seasonal Specials)
  function initSeasonalSpecials(data) {
    const container = document.getElementById("seasonalBannerContent");
    if (!container) return;

    const rawSeasonal = (data.menuItems || []).find(i => i.isSeasonal) || (DEFAULT_COFFEE_DATA.menuItems.find(i => i.isSeasonal));
    if (!rawSeasonal) return;

    const defaultSeasonal = (DEFAULT_COFFEE_DATA.menuItems || []).find(i => i.id === rawSeasonal.id);
    const seasonalItem = typeof I18nManager !== "undefined"
      ? I18nManager.translateItem("menuItems", rawSeasonal, defaultSeasonal)
      : rawSeasonal;

    const originLabel = typeof I18nManager !== "undefined" ? I18nManager.t("seasonalSpecOrigin") : "嚴選風土與工藝";
    const notesLabel = typeof I18nManager !== "undefined" ? I18nManager.t("seasonalSpecNotes") : "熟成風味基調";
    const bookBtnLabel = typeof I18nManager !== "undefined" ? I18nManager.t("seasonalBookBtn") : "即刻預訂席位品鑑";

    container.innerHTML = `
      <div>
        <div class="seasonal-badge-large">${seasonalItem.badge || '冬季奢華限定'}</div>
        <h3 class="seasonal-headline">${seasonalItem.name}</h3>
        <p class="seasonal-story">${seasonalItem.desc}</p>
        <div class="seasonal-specs">
          <div class="spec-item">
            <span class="spec-label">${originLabel}</span>
            <span class="spec-val">${seasonalItem.origin || '頂級高海拔微批次'}</span>
          </div>
          <div class="spec-item">
            <span class="spec-label">${notesLabel}</span>
            <span class="spec-val">${(seasonalItem.notes || []).join(' ｜ ')}</span>
          </div>
        </div>
        <div style="display: flex; align-items: center; gap: 20px; flex-wrap: wrap;">
          <span style="font-family: var(--font-display-en); font-size: 1.8rem; font-weight: 700; color: var(--gold-light);">
            NT$ ${Number(seasonalItem.price).toLocaleString()}
          </span>
          <button class="btn-luxury btn-primary-gold" onclick="prefillReservationById('${seasonalItem.id}')">
            ${bookBtnLabel}
          </button>
        </div>
      </div>
      <div class="seasonal-banner-img-box">
        <img src="${seasonalItem.image}" alt="${seasonalItem.name}" class="seasonal-banner-img" loading="lazy">
      </div>
    `;
  }

  // 7. 店內設計 (Interior Spaces)
  function initInteriorSpaces(data) {
    const container = document.getElementById("interiorGrid");
    if (!container || !data.interiorSpaces) return;

    const defaultSpacesMap = {};
    (DEFAULT_COFFEE_DATA.interiorSpaces || []).forEach(d => { defaultSpacesMap[d.id] = d; });

    container.innerHTML = data.interiorSpaces.map(rawSpace => {
      const space = typeof I18nManager !== "undefined"
        ? I18nManager.translateItem("interiorSpaces", rawSpace, defaultSpacesMap[rawSpace.id])
        : rawSpace;
      return `
        <div class="interior-card">
          <div class="interior-img-box">
            <img src="${space.image}" alt="${space.title}" loading="lazy">
          </div>
          <div class="interior-info">
            <div class="interior-en">${space.enTitle}</div>
            <h3 class="interior-title">${space.title}</h3>
            <p class="interior-desc">${space.desc}</p>
            <div class="interior-highlight">
              <span>❖</span>
              <span>${space.highlight}</span>
            </div>
          </div>
        </div>
      `;
    }).join("");
  }

  // 8. 預約訂位表單送出處理
  const reservationForm = document.getElementById("reservationForm");
  if (reservationForm) {
    reservationForm.addEventListener("submit", (e) => {
      e.preventDefault();

      const newRes = {
        name: document.getElementById("resName").value.trim(),
        phone: document.getElementById("resPhone").value.trim(),
        email: document.getElementById("resEmail").value.trim(),
        salon: document.getElementById("resSalon").value,
        guests: Number(document.getElementById("resGuests").value),
        date: document.getElementById("resDate").value,
        time: document.getElementById("resTime").value,
        notes: document.getElementById("resNotes").value.trim()
      };

      if (!newRes.name || !newRes.phone || !newRes.date || !newRes.time) {
        showToast("請完整填寫尊榮預約資訊。");
        return;
      }

      const saved = StorageManager.addReservation(newRes);
      const salonSelect = document.getElementById("resSalon");
      const timeSelect = document.getElementById("resTime");
      const salonLabel = salonSelect && salonSelect.selectedIndex >= 0 ? salonSelect.options[salonSelect.selectedIndex].text : saved.salon;
      const timeLabel = timeSelect && timeSelect.selectedIndex >= 0 ? timeSelect.options[timeSelect.selectedIndex].text : saved.time;

      openInvitationModal({
        ...saved,
        displaySalon: salonLabel,
        displayTime: timeLabel
      });

      showToast(`❖ 預約已送出！單號：${saved.id}，已為您呈獻尊榮沙龍邀請函。`);
      reservationForm.reset();
      initReservationCalendar();
    });
  }

  // 9. 背景放鬆黑膠氛圍音樂產生器 (Web Audio API)
  initAmbientSoundPlayer();

  // 10. 導航列滾動吸附效果
  window.addEventListener("scroll", () => {
    const header = document.querySelector(".site-header");
    if (window.scrollY > 50) {
      header.style.background = "rgba(14, 10, 7, 0.95)";
      header.style.boxShadow = "0 10px 30px rgba(0, 0, 0, 0.7)";
    } else {
      header.style.background = "rgba(18, 13, 9, 0.88)";
      header.style.boxShadow = "none";
    }
  });
});

// ================= 開站 12 秒聖誕雪花飄落特效 =================
function initOpeningSnowfall() {
  const canvas = document.getElementById("openingSnowCanvas");
  if (!canvas) return;
  const ctx = canvas.getContext("2d");
  if (!ctx) return;

  const resize = () => {
    canvas.width = window.innerWidth;
    canvas.height = window.innerHeight;
  };
  resize();
  window.addEventListener("resize", resize);

  // 建立 85 顆不同景深與大小之雪花（象牙雪白為主、點綴少量淡香檳金）
  const flakes = Array.from({ length: 85 }, () => {
    const size = 1.4 + Math.random() * 3.4;
    return {
      x: Math.random() * canvas.width,
      y: -Math.random() * canvas.height * 0.9,
      r: size,
      speedY: 0.7 + (size * 0.36) + Math.random() * 0.6,
      swayAmp: 0.35 + Math.random() * 0.85,
      swayFreq: 0.8 + Math.random() * 1.4,
      phase: Math.random() * Math.PI * 2,
      alpha: 0.4 + Math.random() * 0.5,
      isGold: Math.random() > 0.82
    };
  });

  const TOTAL_MS = 12500; // 約 12.5 秒完整結束（介於 10-15 秒）
  const FADE_START_MS = 10000; // 第 10 秒開始優雅淡出
  let startTime = null;
  let lastTime = null;
  let fadeTriggered = false;
  let rafId = null;

  const drawFlake = (f) => {
    ctx.beginPath();
    ctx.arc(f.x, f.y, f.r, 0, Math.PI * 2);
    const grad = ctx.createRadialGradient(f.x, f.y, 0, f.x, f.y, f.r * 1.8);
    if (f.isGold) {
      grad.addColorStop(0, `rgba(235, 208, 145, ${f.alpha})`);
      grad.addColorStop(1, "rgba(235, 208, 145, 0)");
    } else {
      grad.addColorStop(0, `rgba(255, 253, 249, ${f.alpha})`);
      grad.addColorStop(1, "rgba(247, 243, 235, 0)");
    }
    ctx.fillStyle = grad;
    ctx.fill();
  };

  const animate = (ts) => {
    if (startTime === null) {
      startTime = ts;
      lastTime = ts;
    }
    const elapsed = ts - startTime;
    const dt = Math.min(0.05, (ts - lastTime) / 1000);
    lastTime = ts;

    ctx.clearRect(0, 0, canvas.width, canvas.height);

    flakes.forEach((f) => {
      f.y += f.speedY * dt * 60;
      f.phase += f.swayFreq * dt;
      f.x += Math.sin(f.phase) * f.swayAmp * dt * 35;

      // 第 9.5 秒前若落到底部則回到頂端繼續飄落；之後自然落出畫面不再生新雪花
      if (f.y > canvas.height + 12) {
        if (elapsed < 9500) {
          f.y = -10;
          f.x = Math.random() * canvas.width;
        }
      }
      if (f.x < -10) f.x = canvas.width + 10;
      if (f.x > canvas.width + 10) f.x = -10;

      drawFlake(f);
    });

    if (elapsed >= FADE_START_MS && !fadeTriggered) {
      fadeTriggered = true;
      canvas.classList.add("fade-out");
    }

    if (elapsed < TOTAL_MS) {
      rafId = requestAnimationFrame(animate);
    } else {
      cancelAnimationFrame(rafId);
      window.removeEventListener("resize", resize);
      canvas.style.display = "none";
    }
  };

  rafId = requestAnimationFrame(animate);
}

// ================= 多國語言切換控制 =================
function initLanguageSwitcher() {
  const switcher = document.getElementById("langSwitcher");
  const triggerBtn = document.getElementById("langTriggerBtn");
  if (!switcher || !triggerBtn) return;

  triggerBtn.addEventListener("click", (e) => {
    e.stopPropagation();
    switcher.classList.toggle("open");
  });

  document.addEventListener("click", (e) => {
    if (!switcher.contains(e.target)) {
      switcher.classList.remove("open");
    }
  });
}

window.changeSiteLanguage = function(langCode) {
  if (typeof I18nManager === "undefined") return;
  I18nManager.setLanguage(langCode);
  const switcher = document.getElementById("langSwitcher");
  if (switcher) switcher.classList.remove("open");

  const langObj = SUPPORTED_LANGUAGES.find(l => l.code === langCode);
  const langName = langObj ? langObj.label : langCode;
  showToast(`${I18nManager.t("toastLangSwitched")}${langName}`);
};

// ================= 一鍵回到頂部懸浮按鈕 =================
function initBackToTopBtn() {
  const btn = document.getElementById("backToTopBtn");
  if (!btn) return;

  window.addEventListener("scroll", () => {
    if (window.scrollY > 350) {
      btn.classList.add("visible");
    } else {
      btn.classList.remove("visible");
    }
  });

  btn.addEventListener("click", () => {
    window.scrollTo({
      top: 0,
      behavior: "smooth"
    });
  });
}

// ================= 可視化古典日曆選擇器 (Visual Calendar Widget) =================
let calendarCurrentYear = new Date().getFullYear();
let calendarCurrentMonth = new Date().getMonth(); // 0-based
let selectedReservationDate = "";

function initReservationCalendar() {
  const calendarContainer = document.getElementById("reservationCalendarWidget");
  if (!calendarContainer) return;

  // 預設選中日期：明天
  const targetDate = new Date();
  targetDate.setDate(targetDate.getDate() + 1);
  const yyyy = targetDate.getFullYear();
  const mm = String(targetDate.getMonth() + 1).padStart(2, '0');
  const dd = String(targetDate.getDate()).padStart(2, '0');
  selectedReservationDate = `${yyyy}-${mm}-${dd}`;

  calendarCurrentYear = targetDate.getFullYear();
  calendarCurrentMonth = targetDate.getMonth();

  const hiddenInput = document.getElementById("resDate");
  if (hiddenInput) {
    hiddenInput.value = selectedReservationDate;
  }

  renderReservationCalendar();
}

function renderReservationCalendar() {
  const container = document.getElementById("reservationCalendarWidget");
  if (!container) return;

  const hasI18n = typeof I18nManager !== "undefined";
  const monthNames = hasI18n ? I18nManager.t("calMonths") : ["一月", "二月", "三月", "四月", "五月", "六月", "七月", "八月", "九月", "十月", "十一月", "十二月"];
  const monthNamesEn = hasI18n ? I18nManager.t("calMonthsEn") : ["JANUARY", "FEBRUARY", "MARCH", "APRIL", "MAY", "JUNE", "JULY", "AUGUST", "SEPTEMBER", "OCTOBER", "NOVEMBER", "DECEMBER"];
  const weekDays = hasI18n ? I18nManager.t("calWeekdays") : ["日", "一", "二", "三", "四", "五", "六"];
  const prevLabel = hasI18n ? I18nManager.t("calPrevMonth") : "◀ 上個月";
  const nextLabel = hasI18n ? I18nManager.t("calNextMonth") : "下個月 ▶";
  const limitLabel = hasI18n ? I18nManager.t("calLimitBadge") : "每日僅限量接待 4 席";

  // 當月第一天星期幾 (0 = 週日)
  const firstDayIndex = new Date(calendarCurrentYear, calendarCurrentMonth, 1).getDay();
  // 當月總天數
  const totalDaysInMonth = new Date(calendarCurrentYear, calendarCurrentMonth + 1, 0).getDate();
  // 上個月總天數
  const prevMonthDays = new Date(calendarCurrentYear, calendarCurrentMonth, 0).getDate();

  const today = new Date();
  today.setHours(0, 0, 0, 0);

  let daysHtml = "";

  // 1. 上月補齊格子
  for (let i = firstDayIndex - 1; i >= 0; i--) {
    daysHtml += `<div class="calendar-day-cell disabled"><span>${prevMonthDays - i}</span></div>`;
  }

  // 2. 當月所有日期
  for (let day = 1; day <= totalDaysInMonth; day++) {
    const thisDate = new Date(calendarCurrentYear, calendarCurrentMonth, day);
    const dateStr = `${calendarCurrentYear}-${String(calendarCurrentMonth + 1).padStart(2, '0')}-${String(day).padStart(2, '0')}`;
    
    const isPast = thisDate < today;
    const isToday = thisDate.getTime() === today.getTime();
    const isSelected = dateStr === selectedReservationDate;

    let cellClasses = ["calendar-day-cell"];
    if (isPast) cellClasses.push("disabled");
    if (isToday) cellClasses.push("today");
    if (isSelected) cellClasses.push("selected");

    const clickAttr = isPast ? "" : `onclick="selectCalendarDate('${dateStr}')"`;

    daysHtml += `
      <div class="${cellClasses.join(' ')}" ${clickAttr} title="${dateStr}">
        <span>${day}</span>
      </div>
    `;
  }

  // 3. 次月補齊格子
  const totalRendered = firstDayIndex + totalDaysInMonth;
  const remaining = (7 - (totalRendered % 7)) % 7;
  for (let j = 1; j <= remaining; j++) {
    daysHtml += `<div class="calendar-day-cell disabled"><span>${j}</span></div>`;
  }

  // 格式化提示文字
  let formattedHint = hasI18n ? I18nManager.t("calSelectPrompt") : "請直接點選可預約日期";
  if (selectedReservationDate) {
    const parts = selectedReservationDate.split('-');
    const selD = new Date(Number(parts[0]), Number(parts[1]) - 1, Number(parts[2]));
    const prefix = hasI18n ? I18nManager.t("calSelectedPrefix") : "❖ 已選擇預約日期：";
    const lang = hasI18n ? I18nManager.currentLang : "zh-TW";
    if (lang === "zh-TW") {
      formattedHint = `${prefix}${parts[0]} 年 ${parts[1]} 月 ${parts[2]} 日（週${weekDays[selD.getDay()]}）`;
    } else {
      formattedHint = `${prefix}${selectedReservationDate} (${weekDays[selD.getDay()]})`;
    }
  }

  const monthTitleText = monthNamesEn[calendarCurrentMonth]
    ? `${calendarCurrentYear} ${monthNames[calendarCurrentMonth]} ｜ ${monthNamesEn[calendarCurrentMonth]}`
    : `${monthNames[calendarCurrentMonth]} ${calendarCurrentYear}`;

  container.innerHTML = `
    <div class="calendar-nav-bar">
      <button type="button" class="calendar-nav-btn" onclick="navigateCalendarMonth(-1)">${prevLabel}</button>
      <div class="calendar-month-title">
        ${monthTitleText}
      </div>
      <button type="button" class="calendar-nav-btn" onclick="navigateCalendarMonth(1)">${nextLabel}</button>
    </div>

    <div class="calendar-weekdays-row">
      ${weekDays.map(d => `<div>${d}</div>`).join("")}
    </div>

    <div class="calendar-grid-days">
      ${daysHtml}
    </div>

    <div class="calendar-selected-hint">
      <span id="calendarSelectedDisplay">${formattedHint}</span>
      <span style="font-size: 0.72rem; color: var(--gold-light);">${limitLabel}</span>
    </div>
  `;
}

window.navigateCalendarMonth = function(delta) {
  calendarCurrentMonth += delta;
  if (calendarCurrentMonth < 0) {
    calendarCurrentMonth = 11;
    calendarCurrentYear--;
  } else if (calendarCurrentMonth > 11) {
    calendarCurrentMonth = 0;
    calendarCurrentYear++;
  }
  renderReservationCalendar();
};

window.selectCalendarDate = function(dateStr) {
  selectedReservationDate = dateStr;
  const hiddenInput = document.getElementById("resDate");
  if (hiddenInput) {
    hiddenInput.value = dateStr;
  }
  renderReservationCalendar();
  showToast(`已選定預約日期：${dateStr}`);
};

// ================= 莊園名茶多規格商品渲染與購物車引擎 =================
const activeProductSelections = {};

function renderSpecProductGrid({ containerId, dataKey, cardClass, defaultBadge, specLabelKey, addBtnKey }) {
  const container = document.getElementById(containerId);
  if (!container) return;

  const siteData = StorageManager.loadData();
  const rawProducts = siteData[dataKey] || DEFAULT_COFFEE_DATA[dataKey] || [];
  const hasI18n = typeof I18nManager !== "undefined";
  const specLabelText = hasI18n ? I18nManager.t(specLabelKey) : "❖ 請選擇典藏禮遇規格";
  const addCartText = hasI18n ? I18nManager.t(addBtnKey) : "加入典藏購物袋";

  const defaultProdMap = {};
  (DEFAULT_COFFEE_DATA[dataKey] || []).forEach(d => { defaultProdMap[d.id] = d; });

  container.innerHTML = rawProducts.map(rawProd => {
    const prod = hasI18n ? I18nManager.translateItem(dataKey, rawProd, defaultProdMap[rawProd.id]) : rawProd;

    if (!activeProductSelections[prod.id]) {
      activeProductSelections[prod.id] = {
        specId: prod.specs[0].id,
        qty: 1
      };
    }

    const currentSelection = activeProductSelections[prod.id];
    const currentSpec = prod.specs.find(s => s.id === currentSelection.specId) || prod.specs[0];

    const notesHtml = (prod.notes || []).map(n => `<span class="menu-card-tag">${n}</span>`).join("");

    const specsHtml = prod.specs.map(spec => {
      const isActive = spec.id === currentSelection.specId ? "active" : "";
      return `
        <button type="button" class="spec-pill-btn ${isActive}" onclick="selectProductSpec('${dataKey}', '${prod.id}', '${spec.id}')">
          <div>
            <div>${spec.name}</div>
            <div style="font-size: 0.72rem; color: var(--text-muted);">${spec.desc || ''}</div>
          </div>
          <div class="spec-pill-price">NT$ ${Number(spec.price).toLocaleString()}</div>
        </button>
      `;
    }).join("");

    return `
      <div class="${cardClass}" id="prodCard_${prod.id}">
        <div class="tea-card-img-wrap">
          <img src="${prod.image}" alt="${prod.name}" class="tea-card-img" loading="lazy">
          <div class="craft-tag-badge" style="background: rgba(18, 13, 9, 0.9); border-color: var(--gold-primary);">
            ${prod.badge || defaultBadge}
          </div>
        </div>

        <div class="tea-card-body">
          <div class="tea-card-header">
            <div class="tea-card-en">${prod.enName || ''}</div>
            <h3 class="tea-card-title">${prod.name}</h3>
          </div>

          <p class="tea-card-desc">${prod.desc}</p>
          ${notesHtml ? `<div class="menu-card-tags" style="margin-bottom: 16px;">${notesHtml}</div>` : ''}

          <!-- 規格選擇器 -->
          <div class="tea-spec-section">
            <div class="tea-spec-label">
              <span>${specLabelText}</span>
              <span id="prodCurrentPrice_${prod.id}" style="color: var(--gold-light); font-weight: 700; font-family: var(--font-display-en);">
                NT$ ${Number(currentSpec.price).toLocaleString()}
              </span>
            </div>
            <div class="spec-pills-list" id="prodSpecList_${prod.id}">
              ${specsHtml}
            </div>
          </div>

          <!-- 數量增減與加入購物車按鈕 -->
          <div class="tea-action-bar">
            <div class="qty-stepper">
              <button type="button" class="qty-btn" onclick="changeProductCardQty('${prod.id}', -1)">−</button>
              <span class="qty-val" id="prodQtyVal_${prod.id}">${currentSelection.qty}</span>
              <button type="button" class="qty-btn" onclick="changeProductCardQty('${prod.id}', 1)">+</button>
            </div>
            <button type="button" class="btn-add-cart" onclick="addSpecProductToCart('${dataKey}', '${prod.id}')">
              <span>🛍</span>
              <span>${addCartText}</span>
            </button>
          </div>
        </div>
      </div>
    `;
  }).join("");
}

function initTeaProducts() {
  renderSpecProductGrid({
    containerId: "teaGrid",
    dataKey: "teaProducts",
    cardClass: "tea-card",
    defaultBadge: "莊園名茶",
    specLabelKey: "teaSpecLabel",
    addBtnKey: "teaAddToCart"
  });
}

// 切換特定商品規格
window.selectProductSpec = function(dataKey, prodId, specId) {
  const data = StorageManager.loadData();
  const prod = (data[dataKey] || DEFAULT_COFFEE_DATA[dataKey] || []).find(t => t.id === prodId);
  if (!prod) return;

  if (!activeProductSelections[prodId]) {
    activeProductSelections[prodId] = { specId, qty: 1 };
  } else {
    activeProductSelections[prodId].specId = specId;
  }

  const spec = prod.specs.find(s => s.id === specId);
  if (!spec) return;

  const priceDisplay = document.getElementById(`prodCurrentPrice_${prodId}`);
  if (priceDisplay) {
    priceDisplay.textContent = `NT$ ${Number(spec.price).toLocaleString()}`;
  }

  const specList = document.getElementById(`prodSpecList_${prodId}`);
  if (specList) {
    const buttons = specList.querySelectorAll(".spec-pill-btn");
    buttons.forEach((btn, idx) => {
      btn.classList.toggle("active", prod.specs[idx].id === specId);
    });
  }
};

// 增減特定商品選購數量
window.changeProductCardQty = function(prodId, delta) {
  if (!activeProductSelections[prodId]) {
    activeProductSelections[prodId] = { specId: "", qty: 1 };
  }
  let currentQty = activeProductSelections[prodId].qty + delta;
  if (currentQty < 1) currentQty = 1;
  if (currentQty > 99) currentQty = 99;
  activeProductSelections[prodId].qty = currentQty;

  const qtyDisplay = document.getElementById(`prodQtyVal_${prodId}`);
  if (qtyDisplay) {
    qtyDisplay.textContent = currentQty;
  }
};

// 點擊加入典藏購物袋
window.addSpecProductToCart = function(dataKey, prodId) {
  const data = StorageManager.loadData();
  const rawProd = (data[dataKey] || DEFAULT_COFFEE_DATA[dataKey] || []).find(t => t.id === prodId);
  if (!rawProd) return;

  const defaultProd = (DEFAULT_COFFEE_DATA[dataKey] || []).find(d => d.id === rawProd.id);
  const prod = typeof I18nManager !== "undefined" ? I18nManager.translateItem(dataKey, rawProd, defaultProd) : rawProd;
  const selection = activeProductSelections[prodId] || { specId: prod.specs[0].id, qty: 1 };
  const spec = prod.specs.find(s => s.id === selection.specId) || prod.specs[0];
  const qty = selection.qty || 1;

  StorageManager.addToCart(prod, spec, qty);
  showToast(`❖ ${prod.name} (${spec.name}) × ${qty}`);
  openCartDrawer();
};

// ================= 預約成功儀式感邀請函彈窗 =================
window.openInvitationModal = function(res) {
  const modal = document.getElementById("invitationModal");
  if (!modal || !res) return;

  const hasI18n = typeof I18nManager !== "undefined";
  const guestsUnit = hasI18n ? I18nManager.t("invGuestsUnit") : " 位貴賓";
  const notesFallback = hasI18n ? I18nManager.t("invNotesNone") : "將由首席侍豆師現場依您的心境客製推薦";

  const setElText = (id, val) => {
    const el = document.getElementById(id);
    if (el) el.textContent = val;
  };

  setElText("invGuestTitleName", res.name);
  setElText("invDetailId", res.id);
  setElText("invDetailName", res.name);
  setElText("invDetailSalon", res.displaySalon || res.salon);
  setElText("invDetailGuests", `${res.guests}${guestsUnit}`);
  setElText("invDetailDate", res.date);
  setElText("invDetailTime", res.displayTime || res.time);
  setElText("invDetailPhone", res.phone);
  setElText("invDetailNotes", res.notes ? res.notes : notesFallback);

  modal.classList.add("active");
};

window.closeInvitationModal = function() {
  const modal = document.getElementById("invitationModal");
  if (modal) modal.classList.remove("active");
};

// 更新導航列購物袋數量徽章
function updateCartBadge() {
  const cart = StorageManager.getCart();
  const totalCount = cart.reduce((sum, item) => sum + item.qty, 0);
  const badge = document.getElementById("cartCountBadge");
  if (badge) {
    badge.textContent = totalCount;
    badge.style.display = totalCount > 0 ? "inline-flex" : "none";
  }
}

// 購物袋抽屜開關事件設定
function setupCartDrawerEvents() {
  const drawerOverlay = document.getElementById("cartDrawerOverlay");
  const cartBtn = document.getElementById("navCartBtn");
  const closeBtn = document.getElementById("cartDrawerCloseBtn");

  if (cartBtn) {
    cartBtn.addEventListener("click", () => {
      openCartDrawer();
    });
  }

  if (closeBtn) {
    closeBtn.addEventListener("click", () => {
      closeCartDrawer();
    });
  }

  if (drawerOverlay) {
    drawerOverlay.addEventListener("click", (e) => {
      if (e.target === drawerOverlay) {
        closeCartDrawer();
      }
    });
  }
}

window.openCartDrawer = function() {
  const overlay = document.getElementById("cartDrawerOverlay");
  if (!overlay) return;
  renderCartDrawer();
  overlay.classList.add("active");
};

window.closeCartDrawer = function() {
  const overlay = document.getElementById("cartDrawerOverlay");
  if (overlay) overlay.classList.remove("active");
};

// 渲染購物袋內容
function renderCartDrawer() {
  const listContainer = document.getElementById("cartItemsList");
  const subtotalDisplay = document.getElementById("cartSubtotalAmount");
  const totalDisplay = document.getElementById("cartTotalAmount");
  const checkoutBtn = document.getElementById("proceedToCheckoutBtn");
  if (!listContainer) return;

  const cart = StorageManager.getCart();

  if (cart.length === 0) {
    const hasI18n = typeof I18nManager !== "undefined";
    const emptyTitle = hasI18n ? I18nManager.t("cartEmptyTitle") : "典藏購物袋目前尚無商品";
    const emptyDesc = hasI18n ? I18nManager.t("cartEmptyDesc") : "請挑選傳承古樹名茶包或頂級禮盒，由專屬管家為您安排精緻包裝。";
    const browseBtn = hasI18n ? I18nManager.t("cartBrowseTeaBtn") : "瀏覽莊園名茶";
    listContainer.innerHTML = `
      <div style="text-align: center; padding: 60px 20px; color: var(--text-secondary);">
        <div style="font-size: 2.4rem; color: var(--gold-primary); margin-bottom: 12px;">🛍</div>
        <p style="font-size: 1.05rem; color: var(--text-primary); margin-bottom: 8px;">${emptyTitle}</p>
        <p style="font-size: 0.85rem; color: var(--text-muted); line-height: 1.7; margin-bottom: 24px;">
          ${emptyDesc}
        </p>
        <button class="btn-luxury btn-outline-gold" onclick="closeCartDrawer(); document.getElementById('teaSection').scrollIntoView({behavior:'smooth'})">
          ${browseBtn}
        </button>
      </div>
    `;
    if (subtotalDisplay) subtotalDisplay.textContent = "NT$ 0";
    if (totalDisplay) totalDisplay.textContent = "NT$ 0";
    if (checkoutBtn) {
      checkoutBtn.disabled = true;
      checkoutBtn.style.opacity = "0.5";
      checkoutBtn.style.cursor = "not-allowed";
    }
    return;
  }

  if (checkoutBtn) {
    checkoutBtn.disabled = false;
    checkoutBtn.style.opacity = "1";
    checkoutBtn.style.cursor = "pointer";
  }

  let totalAmount = 0;

  listContainer.innerHTML = cart.map(item => {
    const itemSubtotal = item.price * item.qty;
    totalAmount += itemSubtotal;

    return `
      <div class="cart-item-card">
        <img src="${item.image}" alt="${item.productName}" class="cart-item-thumb">
        <div class="cart-item-info">
          <div class="cart-item-title">${item.productName}</div>
          <div class="cart-item-spec">${item.specName}</div>
          <div class="cart-item-price-bar">
            <div class="cart-item-price">NT$ ${Number(item.price).toLocaleString()}</div>
            <div style="display: flex; align-items: center; gap: 10px;">
              <div class="qty-stepper" style="transform: scale(0.85); transform-origin: right center;">
                <button type="button" class="qty-btn" onclick="updateCartItemQtyAction('${item.cartItemId}', -1)">−</button>
                <span class="qty-val">${item.qty}</span>
                <button type="button" class="qty-btn" onclick="updateCartItemQtyAction('${item.cartItemId}', 1)">+</button>
              </div>
              <span class="cart-item-remove-btn" onclick="removeCartItemAction('${item.cartItemId}')">✕</span>
            </div>
          </div>
        </div>
      </div>
    `;
  }).join("");

  if (subtotalDisplay) subtotalDisplay.textContent = `NT$ ${totalAmount.toLocaleString()}`;
  if (totalDisplay) totalDisplay.textContent = `NT$ ${totalAmount.toLocaleString()}`;
}

window.updateCartItemQtyAction = function(cartItemId, delta) {
  StorageManager.updateCartQty(cartItemId, delta);
};

window.removeCartItemAction = function(cartItemId) {
  StorageManager.removeFromCart(cartItemId);
  showToast("已從典藏購物袋移除商品。");
};

// ================= 試跑結帳流程 (Checkout Simulation) =================
function setupCheckoutEvents() {
  const checkoutForm = document.getElementById("checkoutForm");
  if (checkoutForm) {
    checkoutForm.addEventListener("submit", handleCheckoutSubmission);
  }
}

window.openCheckoutModal = function() {
  const cart = StorageManager.getCart();
  if (cart.length === 0) {
    showToast("購物袋內尚無商品，無法進行結帳。");
    return;
  }

  closeCartDrawer();
  const modal = document.getElementById("checkoutModal");
  if (!modal) return;

  // 重置回表單填寫頁
  document.getElementById("checkoutFormView").style.display = "block";
  document.getElementById("checkoutSuccessView").style.display = "none";

  // 渲染訂單商品明細摘要
  const reviewContainer = document.getElementById("checkoutOrderReviewItems");
  const checkoutTotalDisplay = document.getElementById("checkoutTotalDisplay");

  let total = 0;
  reviewContainer.innerHTML = cart.map(item => {
    const itemSub = item.price * item.qty;
    total += itemSub;
    return `
      <div style="display: flex; justify-content: space-between; align-items: center; padding: 10px 0; border-bottom: 1px dashed rgba(197, 160, 89, 0.15); font-size: 0.88rem;">
        <div>
          <div style="color: var(--text-primary); font-weight: 600;">${item.productName}</div>
          <div style="color: var(--gold-primary); font-size: 0.78rem;">${item.specName} × ${item.qty}</div>
        </div>
        <div style="font-family: var(--font-display-en); color: var(--gold-light);">
          NT$ ${itemSub.toLocaleString()}
        </div>
      </div>
    `;
  }).join("");

  if (checkoutTotalDisplay) {
    checkoutTotalDisplay.textContent = `NT$ ${total.toLocaleString()}`;
  }

  modal.classList.add("active");
};

window.closeCheckoutModal = function() {
  const modal = document.getElementById("checkoutModal");
  if (modal) modal.classList.remove("active");
};

// 處理結帳送出與憑證產生
function handleCheckoutSubmission(e) {
  e.preventDefault();

  const cart = StorageManager.getCart();
  if (cart.length === 0) return;

  const totalAmount = cart.reduce((sum, i) => sum + i.price * i.qty, 0);

  const orderData = {
    customerName: document.getElementById("chkName").value.trim(),
    phone: document.getElementById("chkPhone").value.trim(),
    email: document.getElementById("chkEmail").value.trim(),
    address: document.getElementById("chkAddress").value.trim(),
    deliverySlot: document.getElementById("chkDeliverySlot").value,
    paymentMethod: document.querySelector('input[name="paymentMethod"]:checked').value,
    giftWrap: document.getElementById("chkGiftWrap").checked,
    notes: document.getElementById("chkNotes").value.trim(),
    items: cart.map(item => ({
      productId: item.productId,
      productName: item.productName,
      specName: item.specName,
      price: item.price,
      qty: item.qty
    })),
    totalAmount: totalAmount,
    status: "待出貨 (Processing)"
  };

  // 儲存至 LocalStorage 訂單資料庫
  const savedOrder = StorageManager.addOrder(orderData);

  // 切換至尊榮收據憑證頁面
  document.getElementById("checkoutFormView").style.display = "none";
  const successView = document.getElementById("checkoutSuccessView");
  successView.style.display = "block";

  document.getElementById("receiptOrderId").textContent = savedOrder.id;
  document.getElementById("receiptCustomerName").textContent = savedOrder.customerName;
  document.getElementById("receiptPaymentMethod").textContent = savedOrder.paymentMethod;
  document.getElementById("receiptTotalAmount").textContent = `NT$ ${savedOrder.totalAmount.toLocaleString()}`;
  document.getElementById("receiptAddress").textContent = savedOrder.address;

  showToast(`❖ 訂單試跑結帳成功！單號：${savedOrder.id}，專屬管家已開始安排配茶禮盒。`);
}

// 商品詳情彈窗開啟
window.openProductModal = function(itemId) {
  const data = StorageManager.loadData();
  const rawItem = (data.menuItems || []).find(i => i.id === itemId);
  if (!rawItem) return;

  const defaultItem = (DEFAULT_COFFEE_DATA.menuItems || []).find(d => d.id === rawItem.id);
  const hasI18n = typeof I18nManager !== "undefined";
  const item = hasI18n ? I18nManager.translateItem("menuItems", rawItem, defaultItem) : rawItem;

  const modal = document.getElementById("productModal");
  const modalContent = document.getElementById("productModalBody");
  if (!modal || !modalContent) return;

  const notesHtml = (item.notes || []).map(n => `<span class="menu-card-tag" style="font-size: 0.85rem; padding: 4px 10px;">${n}</span>`).join("");
  const originLabel = hasI18n ? I18nManager.t("modalOriginLabel") : "❖ 風土產區與處理法";
  const notesLabel = hasI18n ? I18nManager.t("modalNotesLabel") : "風味品鑑筆記 (Tasting Notes)";
  const reserveBtnLabel = hasI18n ? I18nManager.t("modalReserveBtn") : "立即預約此款席位";

  modalContent.innerHTML = `
    <div style="display: grid; grid-template-columns: 1fr 1.2fr; gap: 32px; align-items: start;">
      <div style="border: 1px solid var(--border-gold); padding: 8px; background: rgba(0,0,0,0.3);">
        <img src="${item.image}" alt="${item.name}" style="width: 100%; height: 380px; object-fit: cover;">
      </div>
      <div>
        ${item.badge ? `<div class="menu-card-badge" style="margin-bottom: 8px;">${item.badge}</div>` : ''}
        <div style="font-family: var(--font-display-en); font-size: 0.85rem; color: var(--gold-primary); letter-spacing: 0.1em; margin-bottom: 4px;">${item.enName || ''}</div>
        <h2 style="font-size: 1.8rem; margin-bottom: 12px; color: var(--text-primary);">${item.name}</h2>
        <div style="font-family: var(--font-display-en); font-size: 1.8rem; font-weight: 700; color: var(--gold-light); margin-bottom: 20px;">
          NT$ ${Number(item.price).toLocaleString()}
        </div>
        
        <p style="font-size: 0.96rem; color: var(--text-secondary); line-height: 1.9; margin-bottom: 24px; text-align: justify;">
          ${item.desc}
        </p>

        <div style="background: rgba(30, 20, 14, 0.6); border-left: 3px solid var(--gold-primary); padding: 14px 18px; margin-bottom: 20px; font-size: 0.88rem;">
          <div style="color: var(--gold-light); margin-bottom: 4px;">${originLabel}</div>
          <div style="color: var(--text-primary);">${item.origin || '微批次莊園直供'} ｜ ${item.process || '經典工藝熟成'}</div>
        </div>

        <div style="margin-bottom: 28px;">
          <div style="font-size: 0.82rem; color: var(--gold-primary); margin-bottom: 8px; letter-spacing: 0.08em;">${notesLabel}</div>
          <div style="display: flex; gap: 8px; flex-wrap: wrap;">${notesHtml}</div>
        </div>

        <div style="display: flex; gap: 14px;">
          <button class="btn-luxury btn-primary-gold" onclick="closeProductModal(); prefillReservationById('${item.id}')" style="flex: 1;">
            ${reserveBtnLabel}
          </button>
        </div>
      </div>
    </div>
  `;

  modal.classList.add("active");
};

// 關閉商品詳情彈窗
window.closeProductModal = function() {
  const modal = document.getElementById("productModal");
  if (modal) modal.classList.remove("active");
};

// 依品項 ID 安全預填預約備註（避免英文/法文單引號造成字串跳脫問題）
window.prefillReservationById = function(itemId) {
  const data = StorageManager.loadData();
  const rawItem = (data.menuItems || []).find(i => i.id === itemId);
  if (!rawItem) return;
  const defaultItem = (DEFAULT_COFFEE_DATA.menuItems || []).find(d => d.id === rawItem.id);
  const item = typeof I18nManager !== "undefined"
    ? I18nManager.translateItem("menuItems", rawItem, defaultItem)
    : rawItem;
  prefillReservation(item.name);
};

// 點擊預訂跳轉並帶入備註
window.prefillReservation = function(itemName) {
  const notesField = document.getElementById("resNotes");
  const prefix = typeof I18nManager !== "undefined" ? I18nManager.t("prefillNotePrefix") : "希望優先預訂品鑑專屬品項：";
  if (notesField) {
    notesField.value = `${prefix}【${itemName}】`;
  }
  const reservationSection = document.getElementById("reservation");
  if (reservationSection) {
    reservationSection.scrollIntoView({ behavior: "smooth" });
  }
};

// 提示訊息通知 (Toast)
window.showToast = function(msg) {
  let toast = document.getElementById("toastNotice");
  if (!toast) {
    toast = document.createElement("div");
    toast.id = "toastNotice";
    toast.className = "toast-notice";
    document.body.appendChild(toast);
  }
  toast.innerHTML = `<span>❖</span><span>${msg}</span>`;
  toast.classList.add("show");
  setTimeout(() => {
    toast.classList.remove("show");
  }, 4000);
};

// 放鬆黑膠 / 暖爵士音效合成器 (Web Audio API)
let audioCtx = null;
let isPlayingAmbient = false;
let ambientInterval = null;

function initAmbientSoundPlayer() {
  const soundBtn = document.getElementById("ambientSoundBtn");
  if (!soundBtn) return;

  soundBtn.addEventListener("click", () => {
    const playingText = typeof I18nManager !== "undefined" ? I18nManager.t("soundBtnPlaying") : "沉浸氛圍中";
    const idleText = typeof I18nManager !== "undefined" ? I18nManager.t("soundBtnIdle") : "放鬆黑膠氛圍";
    if (!isPlayingAmbient) {
      startAmbientAudio();
      soundBtn.classList.add("playing");
      soundBtn.querySelector(".sound-text").textContent = playingText;
      showToast("❖ 已啟動私人會所放鬆音樂與暖黑膠聲景");
    } else {
      stopAmbientAudio();
      soundBtn.classList.remove("playing");
      soundBtn.querySelector(".sound-text").textContent = idleText;
      showToast("已靜音音樂氛圍");
    }
  });
}

function startAmbientAudio() {
  try {
    const AudioContext = window.AudioContext || window.webkitAudioContext;
    if (!audioCtx) audioCtx = new AudioContext();
    if (audioCtx.state === 'suspended') audioCtx.resume();

    isPlayingAmbient = true;

    // 建立微弱粉紅噪音模擬黑膠唱片溫潤微粒沙沙聲 (Vinyl crackle)
    const bufferSize = audioCtx.sampleRate * 2;
    const noiseBuffer = audioCtx.createBuffer(1, bufferSize, audioCtx.sampleRate);
    const output = noiseBuffer.getChannelData(0);
    let b0 = 0, b1 = 0, b2 = 0;
    for (let i = 0; i < bufferSize; i++) {
      const white = Math.random() * 2 - 1;
      b0 = 0.99886 * b0 + white * 0.0555179;
      b1 = 0.99332 * b1 + white * 0.0750759;
      b2 = 0.96900 * b2 + white * 0.1538520;
      output[i] = (b0 + b1 + b2) * 0.007; // 極低音量背景溫柔沙沙聲
    }

    const whiteNoise = audioCtx.createBufferSource();
    whiteNoise.buffer = noiseBuffer;
    whiteNoise.loop = true;

    const noiseFilter = audioCtx.createBiquadFilter();
    noiseFilter.type = 'lowpass';
    noiseFilter.frequency.value = 1000;

    const noiseGain = audioCtx.createGain();
    noiseGain.gain.value = 0.12;

    whiteNoise.connect(noiseFilter);
    noiseFilter.connect(noiseGain);
    noiseGain.connect(audioCtx.destination);
    whiteNoise.start(0);

    window._ambientNoiseSource = whiteNoise;

    // 爵士和弦音符（低音溫暖電鋼琴 Rhodes 風格撥奏）
    // DbMaj9 / Fm7 / Bbm9 / AbMaj7
    const chords = [
      [138.59, 174.61, 207.65, 261.63, 311.13], // DbMaj9
      [174.61, 207.65, 261.63, 311.13, 392.00], // Fm9
      [116.54, 174.61, 207.65, 277.18, 349.23], // Bbm9
      [103.83, 164.81, 207.65, 261.63, 329.63]  // AbMaj7
    ];

    let chordIdx = 0;
    function playChord() {
      if (!isPlayingAmbient || !audioCtx) return;
      const notes = chords[chordIdx % chords.length];
      chordIdx++;

      notes.forEach((freq, i) => {
        const osc = audioCtx.createOscillator();
        const gain = audioCtx.createGain();
        osc.type = 'sine';
        osc.frequency.setValueAtTime(freq, audioCtx.currentTime + i * 0.08);

        gain.gain.setValueAtTime(0, audioCtx.currentTime + i * 0.08);
        gain.gain.linearRampToValueAtTime(0.025, audioCtx.currentTime + i * 0.08 + 0.3);
        gain.gain.exponentialRampToValueAtTime(0.0001, audioCtx.currentTime + i * 0.08 + 4.2);

        osc.connect(gain);
        gain.connect(audioCtx.destination);

        osc.start(audioCtx.currentTime + i * 0.08);
        osc.stop(audioCtx.currentTime + i * 0.08 + 4.5);
      });
    }

    playChord();
    ambientInterval = setInterval(playChord, 5000);
  } catch (e) {
    console.warn("無法啟動 AudioContext", e);
  }
}

function stopAmbientAudio() {
  isPlayingAmbient = false;
  if (ambientInterval) clearInterval(ambientInterval);
  if (window._ambientNoiseSource) {
    try { window._ambientNoiseSource.stop(); } catch(e) {}
  }
}
