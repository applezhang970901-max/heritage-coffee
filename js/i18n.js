/**
 * L'HÉRITAGE COFFEE ROASTERS - 多國語言本地化系統 (i18n)
 * 支援語系：繁體中文 (zh-TW)、English (en)、日本語 (ja)、한국어 (ko)、Français (fr)、Español (es)
 */

const SUPPORTED_LANGUAGES = [
  { code: "zh-TW", short: "繁中", label: "繁體中文", native: "繁體中文 (TW)" },
  { code: "en", short: "EN", label: "English", native: "English" },
  { code: "ja", short: "日本語", label: "Japanese", native: "日本語" },
  { code: "ko", short: "한국어", label: "Korean", native: "한국어" },
  { code: "fr", short: "FR", label: "Français", native: "Français" },
  { code: "es", short: "ES", label: "Español", native: "Español" }
];

const I18N_UI = {
  "zh-TW": {
    pageTitle: "L'HÉRITAGE COFFEE ROASTERS ｜ 傳承・私人咖啡典藏館",
    navPhilosophy: "開店旨意",
    navCraft: "萃取工藝",
    navSeasonal: "季節限定",
    navMenu: "典藏菜單",
    navTea: "典藏名茶",
    navInterior: "店內設計",
    navReservation: "席位預約",
    soundBtnIdle: "放鬆黑膠氛圍",
    soundBtnPlaying: "沉浸氛圍中",
    cartBtnLabel: "購物袋",
    reserveBtnNav: "預約席位",
    adminBtnNav: "⚙ 典藏管家",
    backToTopTitle: "一鍵回到頂部",

    heroSubtitle: "ESTABLISHED 1928 ｜ PRIVATE CONNOISSEUR SALON",
    heroTitle: "時間沉澱的奢華",
    heroTagline: "“Timeless Quiet Luxury for Discerning Souls”",
    heroDesc: "隱蔽於大安青田林蔭深處的古典私邸。以百年莊園微批次生豆、波爾多橡木桶熟成、古董活塞手藝與東方名茶絲囊，為追求心靈純粹的極少數名仕，呈獻一段與時光溫柔相敬的感官儀式。",
    heroCtaMenu: "探索典藏菜單",
    heroCtaTea: "選購莊園茶包",

    philPretitle: "OUR PHILOSOPHY & HERITAGE",
    philTitle: "開店旨意・喧囂之外的靜謐庇護所",
    philSubtitle: "真正的奢華從來不是高調的喧鬧，而是對歲月、風土與精準匠心的絕對敬畏。",
    philBadgeLabel: "FOUR GENERATIONS",
    philP1: "在這個被演算法與速食文化追趕的時代，多數事物都在追求規模與速度，我們卻選擇放慢腳步。L'HÉRITAGE 隱蔽於靜謐林蔭的庭園深處，傳承家族四代尋豆與杯測手藝，專為追求極致品味的智者打造一座遠離世俗擾攘的感官庇護所。",
    philP2: "我們堅拒工業化的流水線作業，每年僅由莊園主理人親赴中南美洲高海拔微型莊園，親自挑選全球產量不足 0.1% 的百年老樹原生種生豆。每一批咖啡豆皆於法國波爾多一級酒莊橡木桶中沉靜熟成，再經由資深匠人指尖的溫控炭火細膩烘焙。",
    philP3: "在這裡，我們不談翻桌率，只專注於您握在手中的那一盞溫熱。老橡木的沉香、黃銅微光的流轉、黑膠唱片的柔和音紋，與唇齒間綻放的頂級藝伎花香交織成一首無聲的詩。這不僅是一杯咖啡，更是獻給少數懂得品味的靈魂一段與時間相敬的優雅停頓。",

    craftPretitle: "ARTISANAL EXTRACTION",
    craftTitle: "製做方法・極致萃取的手藝哲學",
    craftSubtitle: "微批次莊園豆的靈魂是脆弱而高貴的。我們採用四種傳承古典的萃取工藝，精確拿捏水溫、秒數與壓力，將風土層次極致釋放。",
    craftParamPrefix: "❖ 萃取工藝規範：",

    seasonalPretitle: "WINTER SOLSTICE EDITION",
    seasonalTitle: "特別季節限定・冬至波本黑金典藏",
    seasonalSubtitle: "順應節氣更迭的專屬限期鉅獻。單一橡木桶窖藏陳釀，不含酒精卻蘊含醉人黑櫻桃與煙燻波本香氣，每日僅限 10 席。",
    seasonalSpecOrigin: "嚴選風土與工藝",
    seasonalSpecNotes: "熟成風味基調",
    seasonalBookBtn: "即刻預訂席位品鑑",

    menuPretitle: "CURATED TASTING MENU",
    menuTitle: "典藏菜單・咖啡與私廚法式甜點",
    menuSubtitle: "每一款咖啡皆標註完整產區、海拔、處理法與風味筆記；每一道甜點皆為自家主廚當日限量現點現做，交織出最無懈可擊的風味二重奏。",
    tabAll: "全部典藏品項",
    tabCoffee: "頂級珍稀咖啡",
    tabDessert: "法式私廚甜點",
    tabSeasonal: "特別季節限定",
    searchPlaceholder: "搜尋風味筆記、產區、品項名稱（如：藝伎、黑松露、藍山）...",
    menuEmptyTitle: "未尋得符合條件的私人典藏品項",
    menuEmptyDesc: "請嘗試不同關鍵字，或洽詢私人侍豆師客製推薦。",
    menuOriginPrefix: "產地：",
    menuOriginDefault: "嚴選私家特調",
    menuDetailBtn: "品鑑詳情",

    teaPretitle: "HERITAGE ARTISANAL TEAS",
    teaTitle: "莊園名茶・東方風雅典藏茶包",
    teaSubtitle: "採摘百年古樹原葉，以日本頂級純絲囊袋精緻封存。多款原木禮盒與密封金罐規格，線上選購由專屬管家提供手寫火漆封蠟直送到府。",
    teaSpecLabel: "❖ 請選擇典藏禮遇規格",
    teaAddToCart: "加入典藏購物袋",

    interiorPretitle: "SPATIAL ARCHITECTURE",
    interiorTitle: "店內設計・安頓身心的老錢美學",
    interiorSubtitle: "頂天立地百年橡木書牆、西班牙 Nero Marquina 墨黑大理石吧台與英倫 Chesterfield 揉皮單椅。捨棄喧嘩的冷白強光，以低照度黃銅暖光包裹每一寸私密視界。",

    resPretitle: "BESPOKE RESERVATION",
    resTitle: "私密席位預約・專屬管家接待",
    resSubtitle: "為確保每位名仕享有絕對純粹的寧靜與客製化侍豆體驗，本館全面採預約制接待，每日名額極其珍稀。",
    resNameLabel: "貴賓尊姓大名 *",
    resNamePlaceholder: "例如：林先生 / 陳董事長",
    resPhoneLabel: "聯絡專線電話 *",
    resEmailLabel: "電子信箱 (用於傳送確認信)",
    resSalonLabel: "預約賞味空間 *",
    resGuestsLabel: "到訪貴賓人數 *",
    resDateLabel: "預約日期（請直接點選下方日曆選擇到訪日期） *",
    resTimeLabel: "預約時段 *",
    resNotesLabel: "品味偏好或特殊需求備註",
    resNotesPlaceholder: "例如：希望優先品鑑冬至限定波本藝伎、過敏食材、商務對談需安排絕密廂房...",
    resNotice: "❖ 預約須知：送出預約後，專屬侍豆管家將於 2 小時內透過電話與您確認席位細節。若需更改時段，敬請提前 24 小時專線告知。",
    resSubmitBtn: "確認提交尊榮預約申請",
    salonOpt1: "百年英倫橡木圖書沙龍 (The Oak Library)",
    salonOpt2: "黑白根大理石手沖鑑賞席 (The Marble Bar)",
    salonOpt3: "法式私人庭園溫室花廳 (The Glass Conservatory)",
    salonOpt4: "極私密名仕雪茄與鑑賞廂房 (The Sovereign Lounge)",
    guestOpt1: "1 位貴賓 (專屬沉思)",
    guestOpt2: "2 位貴賓 (私密品飲)",
    guestOpt4: "3-4 位貴賓 (沙龍雅集)",
    guestOpt6: "5-6 位貴賓 (包場專案)",
    timeOpt1: "13:30 - 15:30 (午後暖陽)",
    timeOpt2: "15:30 - 17:30 (法式午茶)",
    timeOpt3: "17:30 - 19:30 (黃昏靜謐)",
    timeOpt4: "19:30 - 21:00 (夜間夜曲)",

    calPrevMonth: "◀ 上個月",
    calNextMonth: "下個月 ▶",
    calWeekdays: ["日", "一", "二", "三", "四", "五", "六"],
    calMonths: ["一月", "二月", "三月", "四月", "五月", "六月", "七月", "八月", "九月", "十月", "十一月", "十二月"],
    calMonthsEn: ["JANUARY", "FEBRUARY", "MARCH", "APRIL", "MAY", "JUNE", "JULY", "AUGUST", "SEPTEMBER", "OCTOBER", "NOVEMBER", "DECEMBER"],
    calSelectPrompt: "請直接點選可預約日期",
    calSelectedPrefix: "❖ 已選擇預約日期：",
    calLimitBadge: "每日僅限量接待 4 席",

    footerDesc: "時間沉澱的奢華，只為少數懂得靜謐的靈魂。<br>以古典手藝淬鍊全球頂級莊園微批次咖啡與名茶絲囊。",
    footerPhone: "專屬會所專線：+886 2 2708 9988",
    footerNavTitle: "導覽章節",
    footerInfoTitle: "會所資訊",
    footerAddr: "台北市大安區青田街私邸 18 號",
    footerHours: "週二至週日 13:00 - 21:00",
    footerClosed: "週一為莊園微批次烘豆閉館日",
    footerBookingOnly: "全面採預約接待制",
    footerAdminTitle: "管理與專題",
    footerAdminPortal: "⚙ 私廚後台 (CRUD)",
    footerResetData: "🔄 恢復原廠老錢設定",
    footerExportData: "💾 匯出資料備份 (JSON)",
    footerCourse: "自然科學與人工智慧 期末專題",

    cartDrawerTitle: "典藏禮遇購物袋",
    cartSubtotalLabel: "商品小計",
    cartShippingLabel: "尊榮禮遇配送",
    cartShippingValue: "黑貓冷鏈免費直送 (NT$ 0)",
    cartTotalLabel: "結帳總額",
    cartCheckoutBtn: "前往貴賓結帳禮遇",
    cartEmptyTitle: "典藏購物袋目前尚無商品",
    cartEmptyDesc: "請挑選傳承古樹名茶包或頂級禮盒，由專屬管家為您安排精緻包裝。",
    cartBrowseTeaBtn: "瀏覽莊園名茶",

    chkPretitle: "VIP CHECKOUT & DELIVERY",
    chkTitle: "尊榮訂購與配送禮遇結帳",
    chkSec1Title: "1. 貴賓收件資訊",
    chkNameLabel: "收件貴賓姓名 *",
    chkPhoneLabel: "專屬聯繫電話 *",
    chkEmailLabel: "電子信箱 (用於發送出貨與單號憑證)",
    chkAddressLabel: "指定配送私邸地址 *",
    chkSlotLabel: "期望送達時段",
    chkSlot1: "上午時段 (09:00 - 12:00 專人冷鏈)",
    chkSlot2: "午後時段 (14:00 - 18:00 私邸親啟)",
    chkSlot3: "不指定時段 (管家專線聯繫確認)",
    chkSec2Title: "2. 頂級尊榮支付方式（試跑模擬）",
    chkPay1Title: "American Express Centurion 黑卡禮遇",
    chkPay1Desc: "專屬禮賓秘書後台直接授權簽帳",
    chkPay2Title: "Apple Pay / Touch ID 快速感應",
    chkPay2Desc: "生物識別極速安全驗證",
    chkPay3Title: "私人家族辦公室專屬月結帳戶",
    chkPay3Desc: "會所專屬簽帳禮遇，按月結算",
    chkPay4Title: "加密資產信託支付 (Crypto)",
    chkPay4Desc: "合規信託結算，極度私密",
    chkGiftWrap: "附贈英倫胡桃木手作提袋與手寫火漆封蠟感謝信函",
    chkNotesLabel: "訂單備註需求",
    chkReviewTitle: "訂單明細審核",
    chkDeliveryLabel: "配送方式",
    chkDeliveryVal: "黑貓全程冷鏈 (免費)",
    chkPackLabel: "包裝工藝",
    chkPackVal: "手工火漆封蠟 (贈禮)",
    chkPayableLabel: "應付總額",
    chkSubmitBtn: "❖ 確認授權付款並生成尊榮訂單",
    chkSandboxNote: "本流程為沙盒安全模擬試跑結帳，資料將即時儲存至後台訂單管理庫。",
    receiptPretitle: "ORDER CONFIRMATION RECEIPT",
    receiptTitle: "尊榮訂單已正式成立",
    receiptGreetingPre: "尊敬的 ",
    receiptGreetingPost: " 閣下，感謝您對 L'HÉRITAGE 莊園名茶的青睞。您的訂單已由典藏管家完成授權驗證，我們已安排專業茶師為您進行手工防潮封裝與火漆封印。",
    receiptPayLabel: "支付方式：",
    receiptTotalLabel: "實付總額：",
    receiptAddrLabel: "配送私邸：",
    receiptDoneBtn: "完成並繼續探索典藏",
    receiptViewAdminBtn: "前往後台檢視此筆訂單 (CRUD)",

    modalOriginLabel: "❖ 風土產區與處理法",
    modalNotesLabel: "風味品鑑筆記 (Tasting Notes)",
    modalReserveBtn: "立即預約此款席位",
    prefillNotePrefix: "希望優先預訂品鑑專屬品項：",
    toastLangSwitched: "❖ 已切換顯示語言："
  },

  "en": {
    pageTitle: "L'HÉRITAGE COFFEE ROASTERS ｜ Private Heritage Coffee Salon",
    navPhilosophy: "Philosophy",
    navCraft: "Craftsmanship",
    navSeasonal: "Seasonal",
    navMenu: "Menu",
    navTea: "Artisanal Teas",
    navInterior: "Interior",
    navReservation: "Reservation",
    soundBtnIdle: "Vinyl Ambience",
    soundBtnPlaying: "Playing Jazz",
    cartBtnLabel: "Bag",
    reserveBtnNav: "Reserve",
    adminBtnNav: "⚙ Concierge",
    backToTopTitle: "Back to Top",

    heroSubtitle: "ESTABLISHED 1928 ｜ PRIVATE CONNOISSEUR SALON",
    heroTitle: "Luxury Distilled by Time",
    heroTagline: "“Timeless Quiet Luxury for Discerning Souls”",
    heroDesc: "Tucked within the tranquil tree-lined courtyard of Qingtian Street. With century-old estate micro-lots, Bordeaux oak cask aging, vintage lever extraction, and hand-stitched silk tea sachets, we curate an unhurried sanctuary for the discerning few.",
    heroCtaMenu: "Explore the Menu",
    heroCtaTea: "Shop Artisanal Teas",

    philPretitle: "OUR PHILOSOPHY & HERITAGE",
    philTitle: "Our Philosophy · A Quiet Sanctuary Beyond the Noise",
    philSubtitle: "True luxury is never loud ostentation; it is an enduring reverence for time, terroir, and unhurried mastery.",
    philBadgeLabel: "FOUR GENERATIONS",
    philP1: "In an era driven by algorithms and instant gratification, we choose stillness. Hidden behind ancient pines in a private courtyard, L'HÉRITAGE inherits four generations of estate sourcing and cupping artistry—a sensory refuge far removed from urban haste.",
    philP2: "We reject industrial uniformity. Each year our master roaster journeys to high-altitude micro-estates across Central America and Africa, securing less than 0.1% of the world's centennial heirloom harvests, aged patiently in Bordeaux Grand Cru oak casks before slow binchotan charcoal roasting.",
    philP3: "Here, table turnover does not exist; only the warmth of the porcelain in your hand matters. Aged oak, soft brass glow, warm vinyl crackle, and delicate Geisha florals compose a silent poem—an intimate pause in honor of time itself.",

    craftPretitle: "ARTISANAL EXTRACTION",
    craftTitle: "Brewing Methods · Philosophy of Precision Craft",
    craftSubtitle: "Micro-lot heirloom beans possess a delicate nobility. Four classical extraction rituals calibrate temperature, time, and pressure to unveil every nuance of terroir.",
    craftParamPrefix: "❖ Extraction Protocol: ",

    seasonalPretitle: "WINTER SOLSTICE EDITION",
    seasonalTitle: "Seasonal Limited · Winter Bourbon Black Gold Reserve",
    seasonalSubtitle: "A rare winter solstice release aged inside single-cask bourbon oak—alcohol-free yet brimming with smoked oak and black cherry elegance. Strictly 10 servings daily.",
    seasonalSpecOrigin: "Terroir & Aging",
    seasonalSpecNotes: "Tasting Profile",
    seasonalBookBtn: "Reserve Private Tasting",

    menuPretitle: "CURATED TASTING MENU",
    menuTitle: "Curated Menu · Rare Coffees & French Pâtisserie",
    menuSubtitle: "Every cup details exact altitude, varietal, and processing; every pastry is crafted fresh to order by our resident pâtissier for an unforgettable pairing.",
    tabAll: "All Selections",
    tabCoffee: "Rare Estate Coffees",
    tabDessert: "French Pâtisserie",
    tabSeasonal: "Seasonal Limited",
    searchPlaceholder: "Search tasting notes, origin, or name (e.g., Geisha, Truffle, Blue Mountain)...",
    menuEmptyTitle: "No Matching Estate Selections Found",
    menuEmptyDesc: "Please try another keyword or consult our private coffee sommelier.",
    menuOriginPrefix: "Origin: ",
    menuOriginDefault: "House Reserve",
    menuDetailBtn: "Tasting Notes",

    teaPretitle: "HERITAGE ARTISANAL TEAS",
    teaTitle: "Estate Teas · Silk Sachet & Wooden Box Collection",
    teaSubtitle: "Hand-plucked centennial tea leaves sealed in biodegradable Japanese silk sachets. Choose your preferred box or gold canister edition for white-glove delivery.",
    teaSpecLabel: "❖ Select Presentation & Edition",
    teaAddToCart: "Add to Private Bag",

    interiorPretitle: "SPATIAL ARCHITECTURE",
    interiorTitle: "Interior Design · Old Money Serenity",
    interiorSubtitle: "Floor-to-ceiling walnut bookshelves, Spanish Nero Marquina marble bar, and British Chesterfield leather armchairs—bathed in low-glare warm brass light.",

    resPretitle: "BESPOKE RESERVATION",
    resTitle: "Private Salon Reservation · Concierge Service",
    resSubtitle: "To preserve absolute serenity and bespoke tableside brewing, admission is strictly by prior appointment.",
    resNameLabel: "Guest Full Name *",
    resNamePlaceholder: "e.g., Mr. Sterling / Lady Evelyn",
    resPhoneLabel: "Private Telephone *",
    resEmailLabel: "Email Address (for confirmation)",
    resSalonLabel: "Preferred Salon *",
    resGuestsLabel: "Party Size *",
    resDateLabel: "Preferred Date (Select from Calendar Below) *",
    resTimeLabel: "Preferred Seating *",
    resNotesLabel: "Tasting Preferences & Special Requests",
    resNotesPlaceholder: "e.g., Reserve Winter Solstice Bourbon Geisha, dietary notes, or private chauffeur parking...",
    resNotice: "❖ Concierge Policy: Upon submission, our head sommelier will confirm your seating within 2 hours. Kindly notify us 24 hours ahead for any schedule changes.",
    resSubmitBtn: "Submit Bespoke Reservation",
    salonOpt1: "The Antique Oak Library",
    salonOpt2: "Nero Marquina Extraction Bar",
    salonOpt3: "The Private Glass Conservatory",
    salonOpt4: "The Sovereign Private Lounge",
    guestOpt1: "1 Guest (Quiet Contemplation)",
    guestOpt2: "2 Guests (Intimate Tasting)",
    guestOpt4: "3–4 Guests (Salon Gathering)",
    guestOpt6: "5–6 Guests (Private Charter)",
    timeOpt1: "13:30 - 15:30 (Afternoon Sun)",
    timeOpt2: "15:30 - 17:30 (French Tea Hour)",
    timeOpt3: "17:30 - 19:30 (Twilight Calm)",
    timeOpt4: "19:30 - 21:00 (Evening Nocturne)",

    calPrevMonth: "◀ Prev",
    calNextMonth: "Next ▶",
    calWeekdays: ["Su", "Mo", "Tu", "We", "Th", "Fr", "Sa"],
    calMonths: ["January", "February", "March", "April", "May", "June", "July", "August", "September", "October", "November", "December"],
    calMonthsEn: ["", "", "", "", "", "", "", "", "", "", "", ""],
    calSelectPrompt: "Select an available date",
    calSelectedPrefix: "❖ Selected Date: ",
    calLimitBadge: "Limited to 4 seatings daily",

    footerDesc: "Luxury distilled by time, crafted solely for discerning souls.<br>Rare estate micro-lot coffees and heritage silk tea sachets.",
    footerPhone: "Private Concierge: +886 2 2708 9988",
    footerNavTitle: "Navigation",
    footerInfoTitle: "Salon Details",
    footerAddr: "No. 18, Qingtian St., Da'an Dist., Taipei",
    footerHours: "Tue – Sun 13:00 – 21:00",
    footerClosed: "Closed Mondays for Estate Roasting",
    footerBookingOnly: "By Appointment Only",
    footerAdminTitle: "Management",
    footerAdminPortal: "⚙ Concierge Portal (CRUD)",
    footerResetData: "🔄 Restore Default Data",
    footerExportData: "💾 Export Backup (JSON)",
    footerCourse: "AI & Natural Science Final Project",

    cartDrawerTitle: "Private Selection Bag",
    cartSubtotalLabel: "Subtotal",
    cartShippingLabel: "White-Glove Courier",
    cartShippingValue: "Complimentary Cold-Chain (NT$ 0)",
    cartTotalLabel: "Total Amount",
    cartCheckoutBtn: "Proceed to VIP Checkout",
    cartEmptyTitle: "Your Private Bag is Empty",
    cartEmptyDesc: "Select our centennial estate tea sachets or walnut gift boxes for white-glove delivery.",
    cartBrowseTeaBtn: "Browse Estate Teas",

    chkPretitle: "VIP CHECKOUT & DELIVERY",
    chkTitle: "Bespoke Order & Courier Settlement",
    chkSec1Title: "1. Recipient & Estate Address",
    chkNameLabel: "Recipient Name *",
    chkPhoneLabel: "Telephone *",
    chkEmailLabel: "Email (for digital receipt)",
    chkAddressLabel: "Private Residence Address *",
    chkSlotLabel: "Preferred Delivery Window",
    chkSlot1: "Morning (09:00 - 12:00 Dedicated Courier)",
    chkSlot2: "Afternoon (14:00 - 18:00 Hand Delivery)",
    chkSlot3: "Concierge Coordination (By Phone)",
    chkSec2Title: "2. Settlement Method (Sandbox Simulation)",
    chkPay1Title: "American Express Centurion Concierge",
    chkPay1Desc: "Direct concierge back-office authorization",
    chkPay2Title: "Apple Pay / Biometric Express",
    chkPay2Desc: "Encrypted instant authentication",
    chkPay3Title: "Private Family Office Monthly Ledger",
    chkPay3Desc: "House charge settled monthly",
    chkPay4Title: "Private Crypto Vault Settlement",
    chkPay4Desc: "Discreet compliant custody transfer",
    chkGiftWrap: "Include English walnut carry bag & hand-written wax-sealed letter",
    chkNotesLabel: "Courier & Gift Notes",
    chkReviewTitle: "Order Summary",
    chkDeliveryLabel: "Courier Service",
    chkDeliveryVal: "Complimentary Cold-Chain",
    chkPackLabel: "Presentation",
    chkPackVal: "Hand Wax-Sealed Gift Wrap",
    chkPayableLabel: "Total Payable",
    chkSubmitBtn: "❖ Authorize & Issue Bespoke Order",
    chkSandboxNote: "Sandbox checkout simulation—orders are persisted immediately to the Concierge CRUD portal.",
    receiptPretitle: "ORDER CONFIRMATION RECEIPT",
    receiptTitle: "Bespoke Order Confirmed",
    receiptGreetingPre: "Esteemed ",
    receiptGreetingPost: ", thank you for choosing L'HÉRITAGE. Our tea master has initiated humidity-controlled packaging and royal wax sealing for your collection.",
    receiptPayLabel: "Settlement:",
    receiptTotalLabel: "Total Paid:",
    receiptAddrLabel: "Destination:",
    receiptDoneBtn: "Continue Exploring",
    receiptViewAdminBtn: "View Order in Concierge Portal (CRUD)",

    modalOriginLabel: "❖ Terroir & Processing",
    modalNotesLabel: "Tasting Notes",
    modalReserveBtn: "Reserve Seating for This Selection",
    prefillNotePrefix: "Preferred tasting selection: ",
    toastLangSwitched: "❖ Language switched to: "
  },

  "ja": {
    pageTitle: "L'HÉRITAGE COFFEE ROASTERS ｜ 伝承・プライベート珈琲サロン",
    navPhilosophy: "創業の理念",
    navCraft: "抽出美学",
    navSeasonal: "季節限定",
    navMenu: "メニュー",
    navTea: "銘茶コレクション",
    navInterior: "空間デザイン",
    navReservation: "席のご予約",
    soundBtnIdle: "レコード音楽",
    soundBtnPlaying: "再生中・ジャズ",
    cartBtnLabel: "バッグ",
    reserveBtnNav: "ご予約",
    adminBtnNav: "⚙ 管理コンシェルジュ",
    backToTopTitle: "トップへ戻る",

    heroSubtitle: "ESTABLISHED 1928 ｜ PRIVATE CONNOISSEUR SALON",
    heroTitle: "時が醸す、静謐の贅沢",
    heroTagline: "“Timeless Quiet Luxury for Discerning Souls”",
    heroDesc: "大安・青田の並木道奥に佇む隠れ家私邸。百年古樹のマイクロロット生豆、ボルドー・オーク樽熟成、ヴィンテージ・レバー抽出、そして東洋銘茶のシルクサシェが、真の審美眼を持つ方へ至福の静寂をお届けします。",
    heroCtaMenu: "メニューを拝見",
    heroCtaTea: "銘茶を購入する",

    philPretitle: "OUR PHILOSOPHY & HERITAGE",
    philTitle: "創業の理念・喧騒を離れた静謐な聖域",
    philSubtitle: "真のラグジュアリーとは誇示することではなく、歳月・風土・匠の技への深い敬意である。",
    philBadgeLabel: "FOUR GENERATIONS",
    philP1: "アルゴリズムとスピードに追われる現代において、私たちはあえて歩みを緩めることを選びました。四代にわたり受け継がれた豆選びとカッピングの技により、L'HÉRITAGEは世俗の喧騒から切り離された感覚の聖域を創り上げました。",
    philP2: "工業的な大量生産を拒み、毎年オーナー自らが中南米・アフリカの高地農園へ赴き、世界生産量の0.1%にも満たない百年古樹のマイクロロットを厳選。ボルドー格付けシャトーのオーク樽で熟成させた後、紀州備長炭で丁寧に焙煎します。",
    philP3: "回転率という概念はなく、ただお客様の手に握られた一杯の温もりに集中します。古木と真鍮の温かな光、レコードの柔らかな音色、そして華やかなゲイシャの香りが織りなす無言の詩をお楽しみください。",

    craftPretitle: "ARTISANAL EXTRACTION",
    craftTitle: "抽出製法・一滴に宿る匠の哲学",
    craftSubtitle: "希少なマイクロロットの魂は繊細かつ気高きもの。四つの古典的抽出技術により、湯温・時間・圧力を極限まで制御します。",
    craftParamPrefix: "❖ 抽出プロトコル：",

    seasonalPretitle: "WINTER SOLSTICE EDITION",
    seasonalTitle: "季節限定・冬至バーボン樽熟成ブラックゴールド",
    seasonalSubtitle: "二十四節気に寄り添う冬季特別限定。1998年シングルカスクのバーボン樽で熟成させ、ノンアルコールながら芳醇な樽香と黒チェリーの余韻を湛えた一日10杯限定の逸品です。",
    seasonalSpecOrigin: "厳選された風土と熟成",
    seasonalSpecNotes: "熟成フレーバー",
    seasonalBookBtn: "特別席を予約する",

    menuPretitle: "CURATED TASTING MENU",
    menuTitle: "典蔵メニュー・極上珈琲とフランス菓子",
    menuSubtitle: "すべての珈琲に産地・標高・精製法・テイスティングノートを明記。パティシエが注文を受けてから仕上げる特製デセールとの極上のマリアージュをご堪能ください。",
    tabAll: "すべて表示",
    tabCoffee: "希少シングルオリジン",
    tabDessert: "特製フランス菓子",
    tabSeasonal: "季節限定コレクション",
    searchPlaceholder: "フレーバー、産地、銘柄を検索（例：ゲイシャ、黒トリュフ、ブルーマウンテン）...",
    menuEmptyTitle: "該当する典蔵品が見つかりませんでした",
    menuEmptyDesc: "別のキーワードをお試しいただくか、専属ソムリエまでご相談ください。",
    menuOriginPrefix: "産地：",
    menuOriginDefault: "自家厳選ブレンド",
    menuDetailBtn: "詳細を見る",

    teaPretitle: "HERITAGE ARTISANAL TEAS",
    teaTitle: "荘園銘茶・絹サシェ＆木箱ギフトコレクション",
    teaSubtitle: "樹齢百年の古樹茶葉を日本製の生分解性ピュアシルクバッグに封入。お好みのギフト仕様をお選びいただき、蝋封の手紙を添えてお届けします。",
    teaSpecLabel: "❖ 仕様・ギフトパッケージを選択",
    teaAddToCart: "ショッピングバッグに追加",

    interiorPretitle: "SPATIAL ARCHITECTURE",
    interiorTitle: "空間設計・心を解き放つオールドマネー美学",
    interiorSubtitle: "天井まで届くウォルナットの本棚、スペイン産ネロマルキーナ大理石カウンター、英国チェスターフィールドの革張りソファが織りなす静謐な私的空間。",

    resPretitle: "BESPOKE RESERVATION",
    resTitle: "プライベート席ご予約・コンシェルジュ案内",
    resSubtitle: "極上の静寂とパーソナルな抽出体験をお約束するため、完全予約制にて限られたお客様のみをお迎えしております。",
    resNameLabel: "お名前 *",
    resNamePlaceholder: "例：佐藤 様 / 林 代表取締役",
    resPhoneLabel: "お電話番号 *",
    resEmailLabel: "メールアドレス（確認書送付用）",
    resSalonLabel: "ご希望のサロン空間 *",
    resGuestsLabel: "ご来店人数 *",
    resDateLabel: "ご予約日（下のカレンダーよりお選びください） *",
    resTimeLabel: "ご希望時間帯 *",
    resNotesLabel: "お好み・特別なご要望",
    resNotesPlaceholder: "例：冬至限定ゲイシャの取り置き希望、アレルギー食材、専用車でのご来館など...",
    resNotice: "❖ ご予約規定：送信後2時間以内に専属コンシェルジュよりお電話にて詳細を確認いたします。変更は24時間前までにご連絡ください。",
    resSubmitBtn: "予約リクエストを送信する",
    salonOpt1: "百年英国オーク図書サロン (The Oak Library)",
    salonOpt2: "ネロマルキーナ大理石ハンドドリップ席 (The Marble Bar)",
    salonOpt3: "フランス式プライベート温室庭園 (The Glass Conservatory)",
    salonOpt4: "完全個室・名士シガー＆鑑賞ルーム (The Sovereign Lounge)",
    guestOpt1: "1名様（静寂の思索）",
    guestOpt2: "2名様（プライベート・テイスティング）",
    guestOpt4: "3〜4名様（サロン雅集）",
    guestOpt6: "5〜6名様（貸切プラン）",
    timeOpt1: "13:30 - 15:30（午後の陽だまり）",
    timeOpt2: "15:30 - 17:30（アフタヌーンティー）",
    timeOpt3: "17:30 - 19:30（黄昏の静寂）",
    timeOpt4: "19:30 - 21:00（夜のノクターン）",

    calPrevMonth: "◀ 前月",
    calNextMonth: "翌月 ▶",
    calWeekdays: ["日", "月", "火", "水", "木", "金", "土"],
    calMonths: ["1月", "2月", "3月", "4月", "5月", "6月", "7月", "8月", "9月", "10月", "11月", "12月"],
    calMonthsEn: ["JANUARY", "FEBRUARY", "MARCH", "APRIL", "MAY", "JUNE", "JULY", "AUGUST", "SEPTEMBER", "OCTOBER", "NOVEMBER", "DECEMBER"],
    calSelectPrompt: "ご希望の日付をクリックしてください",
    calSelectedPrefix: "❖ 選択されたご予約日：",
    calLimitBadge: "1日限定4組様まで",

    footerDesc: "時が醸す、静謐の贅沢。選ばれし魂のために。<br>世界最高峰のマイクロロット珈琲と希少茶葉シルクサシェ。",
    footerPhone: "コンシェルジュ直通：+886 2 2708 9988",
    footerNavTitle: "ナビゲーション",
    footerInfoTitle: "サロン案内",
    footerAddr: "台北市大安区青田街私邸18号",
    footerHours: "火〜日 13:00 - 21:00",
    footerClosed: "月曜定休（自家焙煎日）",
    footerBookingOnly: "完全予約制",
    footerAdminTitle: "管理・プロジェクト",
    footerAdminPortal: "⚙ 管理コンシェルジュ (CRUD)",
    footerResetData: "🔄 初期データにリセット",
    footerExportData: "💾 データ出力 (JSON)",
    footerCourse: "自然科学とAI 期末プロジェクト",

    cartDrawerTitle: "ショッピングバッグ",
    cartSubtotalLabel: "小計",
    cartShippingLabel: "特別配送サービス",
    cartShippingValue: "クール便送料無料 (NT$ 0)",
    cartTotalLabel: "合計金額",
    cartCheckoutBtn: "VIPお会計手続きへ進む",
    cartEmptyTitle: "バッグに商品が入っておりません",
    cartEmptyDesc: "古樹銘茶のシルクサシェや木箱ギフトをお選びください。",
    cartBrowseTeaBtn: "銘茶コレクションを見る",

    chkPretitle: "VIP CHECKOUT & DELIVERY",
    chkTitle: "ご注文・配送先のご確認（テスト決済）",
    chkSec1Title: "1. お届け先情報",
    chkNameLabel: "お受取人様氏名 *",
    chkPhoneLabel: "ご連絡先お電話 *",
    chkEmailLabel: "メールアドレス（控え送付用）",
    chkAddressLabel: "お届け先ご住所 *",
    chkSlotLabel: "ご希望配達時間帯",
    chkSlot1: "午前中 (09:00 - 12:00 冷蔵便)",
    chkSlot2: "午後 (14:00 - 18:00 手渡し配送)",
    chkSlot3: "コンシェルジュにお任せ（電話確認）",
    chkSec2Title: "2. お支払い方法（シミュレーション）",
    chkPay1Title: "American Express Centurion ブラックカード",
    chkPay1Desc: "専属コンシェルジュによる直接承認決済",
    chkPay2Title: "Apple Pay / 生体認証クイック決済",
    chkPay2Desc: "暗号化された即時認証",
    chkPay3Title: "ファミリーオフィス月末一括請求",
    chkPay3Desc: "会員様限定の月次口座決済",
    chkPay4Title: "暗号資産プライベート信託決済",
    chkPay4Desc: "厳格なプライバシー保護決済",
    chkGiftWrap: "英国ウォルナット製手提げ袋・蝋封付き直筆メッセージカードを添える",
    chkNotesLabel: "配送・ギフトに関するご要望",
    chkReviewTitle: "ご注文内容の確認",
    chkDeliveryLabel: "配送方法",
    chkDeliveryVal: "専用クール宅急便（無料）",
    chkPackLabel: "ラッピング",
    chkPackVal: "手作業・蝋封ギフト仕様",
    chkPayableLabel: "お支払い総額",
    chkSubmitBtn: "❖ 決済を承認して注文を確定する",
    chkSandboxNote: "テスト決済シミュレーションです。確定後すぐに管理画面へ反映されます。",
    receiptPretitle: "ORDER CONFIRMATION RECEIPT",
    receiptTitle: "ご注文が正式に確定いたしました",
    receiptGreetingPre: "",
    receiptGreetingPost: " 様、この度は L'HÉRITAGE をお選びいただき誠にありがとうございます。専属の茶師が防湿密封および蝋封の準備を開始いたしました。",
    receiptPayLabel: "お支払い方法：",
    receiptTotalLabel: "合計金額：",
    receiptAddrLabel: "お届け先：",
    receiptDoneBtn: "探索を続ける",
    receiptViewAdminBtn: "管理画面で注文を確認 (CRUD)",

    modalOriginLabel: "❖ 産地・精製方法",
    modalNotesLabel: "テイスティングノート",
    modalReserveBtn: "この銘柄の席を予約する",
    prefillNotePrefix: "ご希望の特別銘柄：",
    toastLangSwitched: "❖ 表示言語を切り替えました："
  },

  "ko": {
    pageTitle: "L'HÉRITAGE COFFEE ROASTERS ｜ 프라이빗 헤리티지 커피 살롱",
    navPhilosophy: "브랜드 철학",
    navCraft: "추출 공예",
    navSeasonal: "시즌 한정",
    navMenu: "시그니처 메뉴",
    navTea: "명차 티백",
    navInterior: "공간 미학",
    navReservation: "프라이빗 예약",
    soundBtnIdle: "바이닐 사운드",
    soundBtnPlaying: "재즈 감상 중",
    cartBtnLabel: "쇼핑백",
    reserveBtnNav: "예약하기",
    adminBtnNav: "⚙ 컨시어지 관리",
    backToTopTitle: "맨 위로 이동",

    heroSubtitle: "ESTABLISHED 1928 ｜ PRIVATE CONNOISSEUR SALON",
    heroTitle: "시간이 빚어낸 고요한 사치",
    heroTagline: "“Timeless Quiet Luxury for Discerning Souls”",
    heroDesc: "다안구 칭톈제 숲속 고즈넉한 저택에 숨겨진 프라이빗 살롱. 100년 고목 마이크로랏 생두, 보르도 오크통 숙성, 앤티크 레버 추출과 최고급 실크 티백으로 소수의 안목 있는 분들을 위한 평온한 의식을 선사합니다.",
    heroCtaMenu: "메뉴 살펴보기",
    heroCtaTea: "명차 티백 구매",

    philPretitle: "OUR PHILOSOPHY & HERITAGE",
    philTitle: "브랜드 철학 · 소음 너머의 고요한 안식처",
    philSubtitle: "진정한 럭셔리는 요란한 과시가 아닌, 세월과 테루아, 그리고 장인정신에 대한 깊은 경의에서 비롯됩니다.",
    philBadgeLabel: "FOUR GENERATIONS",
    philP1: "알고리즘과 속도가 지배하는 시대 속에서 우리는 기꺼이 걸음을 늦춥니다. 4대에 걸친 원두 선별과 커핑의 유산을 이어받아, 세속의 번잡함에서 벗어난 감각의 피난처를 완성했습니다.",
    philP2: "대량 생산을 거부하고 매년 마스터 로스터가 직접 중남미와 아프리카 고산지대 농장을 방문해 전 세계 생산량 0.1% 미만의 백년 고목 원두만을 엄선합니다. 보르도 그랑 크뤼 오크통 숙성과 비장탄 저온 로스팅을 거쳐 탄생합니다.",
    philP3: "이곳에는 테이블 회전율이라는 개념이 없습니다. 오직 손끝에 전해지는 따뜻한 온기와 오래된 오크 나무 향, 은은한 황동 불빛, 바이닐 레코드의 선율만이 조화로운 시를 빚어냅니다.",

    craftPretitle: "ARTISANAL EXTRACTION",
    craftTitle: "추출 공예 · 한 방울의 완벽을 향한 철학",
    craftSubtitle: "희귀 원두의 섬세한 영혼을 깨우기 위해 네 가지 고전적 추출 의식으로 온도, 시간, 압력을 정밀하게 조율합니다.",
    craftParamPrefix: "❖ 추출 프로토콜: ",

    seasonalPretitle: "WINTER SOLSTICE EDITION",
    seasonalTitle: "시즌 스페셜 · 동지 버번 캐스크 블랙 골드",
    seasonalSubtitle: "절기에 맞춰 선보이는 겨울 한정 걸작. 1998년 싱글 배럴 버번 오크통에서 숙성해 알코올 없이도 깊은 스모키 우드와 블랙 체리 향을 품었으며, 하루 단 10잔만 허락됩니다.",
    seasonalSpecOrigin: "엄선된 테루아 & 숙성",
    seasonalSpecNotes: "테이스팅 노트",
    seasonalBookBtn: "시음 좌석 예약하기",

    menuPretitle: "CURATED TASTING MENU",
    menuTitle: "큐레이션 메뉴 · 희귀 커피 & 프렌치 디저트",
    menuSubtitle: "모든 커피는 산지와 해발고도, 가공법이 상세히 기록되며, 주문 즉시 파티시에가 완성하는 수제 디저트와 완벽한 마리아주를 이룹니다.",
    tabAll: "전체 메뉴",
    tabCoffee: "최고급 싱글 오리진",
    tabDessert: "프렌치 수제 디저트",
    tabSeasonal: "시즌 한정 에디션",
    searchPlaceholder: "테이스팅 노트, 산지, 메뉴명 검색 (예: 게이샤, 트러플, 블루마운틴)...",
    menuEmptyTitle: "검색 조건과 일치하는 메뉴가 없습니다",
    menuEmptyDesc: "다른 검색어를 입력하시거나 프라이빗 소믈리에에게 문의해 주세요.",
    menuOriginPrefix: "산지: ",
    menuOriginDefault: "하우스 시그니처",
    menuDetailBtn: "상세 테이스팅",

    teaPretitle: "HERITAGE ARTISANAL TEAS",
    teaTitle: "명차 컬렉션 · 실크 티백 온라인 부티크",
    teaSubtitle: "백년 고목에서 손으로 딴 찻잎을 일본산 최고급 생분해 실크 티백에 담았습니다. 원목 선물함이나 골드 캐니스터 등 원하는 사양을 선택해 밀랍 봉인 배송으로 받아보세요.",
    teaSpecLabel: "❖ 에디션 및 패키지 사양 선택",
    teaAddToCart: "쇼핑백에 담기",

    interiorPretitle: "SPATIAL ARCHITECTURE",
    interiorTitle: "공간 미학 · 마음을 안식시키는 올드머니 인테리어",
    interiorSubtitle: "천장까지 닿는 월넛 서가, 스페인산 네로 마르퀴나 대리석 바, 영국 체스터필드 가죽 암체어가 은은한 황동 조명 아래 깊은 평온함을 선사합니다.",

    resPretitle: "BESPOKE RESERVATION",
    resTitle: "프라이빗 좌석 예약 · 전담 집사 응대",
    resSubtitle: "완벽한 고요함과 맞춤형 테이블 브루잉 경험을 위해 본 살롱은 하루 소수 인원만 100% 사전 예약제로 모십니다.",
    resNameLabel: "성함 (존함) *",
    resNamePlaceholder: "예: 김 대표 / 박 여사님",
    resPhoneLabel: "연락처 *",
    resEmailLabel: "이메일 (예약 확정서 발송용)",
    resSalonLabel: "희망 살롱 공간 *",
    resGuestsLabel: "방문 인원 *",
    resDateLabel: "예약 날짜 (아래 달력에서 직접 선택해 주세요) *",
    resTimeLabel: "희망 시간대 *",
    resNotesLabel: "취향 및 특별 요청 사항",
    resNotesPlaceholder: "예: 동지 한정 게이샤 우선 배정, 알레르기 정보, 의전 차량 주차 등...",
    resNotice: "❖ 예약 안내: 신청 후 2시간 이내에 전담 컨시어지가 유선으로 최종 일정을 확정해 드립니다. 변경 시 24시간 전까지 연락 부탁드립니다.",
    resSubmitBtn: "프라이빗 예약 신청하기",
    salonOpt1: "백년 영국 오크 라이브러리 살롱 (The Oak Library)",
    salonOpt2: "네로 마르퀴나 대리석 핸드드립 바 (The Marble Bar)",
    salonOpt3: "프렌치 프라이빗 가든 온실 (The Glass Conservatory)",
    salonOpt4: "VIP 시가 & 프라이빗 라운지 (The Sovereign Lounge)",
    guestOpt1: "1인 (고요한 사색)",
    guestOpt2: "2인 (프라이빗 티타임)",
    guestOpt4: "3–4인 (살롱 모임)",
    guestOpt6: "5–6인 (프라이빗 대관)",
    timeOpt1: "13:30 - 15:30 (오후의 햇살)",
    timeOpt2: "15:30 - 17:30 (프렌치 티타임)",
    timeOpt3: "17:30 - 19:30 (황혼의 정적)",
    timeOpt4: "19:30 - 21:00 (저녁 녹턴)",

    calPrevMonth: "◀ 이전 달",
    calNextMonth: "다음 달 ▶",
    calWeekdays: ["일", "월", "화", "수", "목", "금", "토"],
    calMonths: ["1월", "2월", "3월", "4월", "5월", "6월", "7월", "8월", "9월", "10월", "11월", "12월"],
    calMonthsEn: ["JANUARY", "FEBRUARY", "MARCH", "APRIL", "MAY", "JUNE", "JULY", "AUGUST", "SEPTEMBER", "OCTOBER", "NOVEMBER", "DECEMBER"],
    calSelectPrompt: "예약 가능한 날짜를 선택해 주세요",
    calSelectedPrefix: "❖ 선택된 예약 날짜: ",
    calLimitBadge: "하루 4팀 한정 운영",

    footerDesc: "시간이 빚어낸 고요한 사치, 오직 소수의 안목 있는 영혼을 위하여.<br>최상급 마이크로랏 커피와 희귀 명차 실크 티백 컬렉션.",
    footerPhone: "프라이빗 컨시어지: +886 2 2708 9988",
    footerNavTitle: "바로가기",
    footerInfoTitle: "살롱 정보",
    footerAddr: "타이베이시 다안구 칭톈제 프라이빗 저택 18호",
    footerHours: "화–일 13:00 - 21:00",
    footerClosed: "매주 월요일 정기 휴무 (로스팅 데이)",
    footerBookingOnly: "100% 사전 예약제",
    footerAdminTitle: "관리 및 프로젝트",
    footerAdminPortal: "⚙ 컨시어지 관리자 (CRUD)",
    footerResetData: "🔄 초기 데이터 복원",
    footerExportData: "💾 데이터 백업 (JSON)",
    footerCourse: "자연과학과 인공지능 기말 프로젝트",

    cartDrawerTitle: "프라이빗 쇼핑백",
    cartSubtotalLabel: "상품 합계",
    cartShippingLabel: "VIP 전담 배송",
    cartShippingValue: "콜드체인 무료 직배송 (NT$ 0)",
    cartTotalLabel: "총 결제 금액",
    cartCheckoutBtn: "VIP 결제 진행하기",
    cartEmptyTitle: "쇼핑백이 비어 있습니다",
    cartEmptyDesc: "백년 고목 명차 티백이나 월넛 원목 선물세트를 담아보세요.",
    cartBrowseTeaBtn: "명차 컬렉션 보기",

    chkPretitle: "VIP CHECKOUT & DELIVERY",
    chkTitle: "VIP 주문 및 배송 결제 (테스트 시뮬레이션)",
    chkSec1Title: "1. 수령인 및 배송지 정보",
    chkNameLabel: "수령인 성함 *",
    chkPhoneLabel: "비상 연락처 *",
    chkEmailLabel: "이메일 (전자 영수증 발송용)",
    chkAddressLabel: "배송 받으실 저택 주소 *",
    chkSlotLabel: "희망 배송 시간대",
    chkSlot1: "오전 시간대 (09:00 - 12:00 콜드체인)",
    chkSlot2: "오후 시간대 (14:00 - 18:00 대면 전달)",
    chkSlot3: "시간 무관 (전담 집사 유선 조율)",
    chkSec2Title: "2. 결제 수단 선택 (모의 결제)",
    chkPay1Title: "American Express Centurion 블랙카드",
    chkPay1Desc: "전담 컨시어지 백오피스 즉시 승인",
    chkPay2Title: "Apple Pay / 생체 인증 간편결제",
    chkPay2Desc: "보안 암호화 빠른 결제",
    chkPay3Title: "프라이빗 패밀리 오피스 월말 정산",
    chkPay3Desc: "회원 전용 외상 계좌 월간 정산",
    chkPay4Title: "암호화폐 신탁 결제 (Crypto)",
    chkPay4Desc: "철저한 프라이버시 보장 신탁 정산",
    chkGiftWrap: "영국 월넛 쇼핑백 및 수기 밀랍 봉인 감사 카드 동봉",
    chkNotesLabel: "배송 및 포장 요청사항",
    chkReviewTitle: "주문 내역 확인",
    chkDeliveryLabel: "배송 서비스",
    chkDeliveryVal: "전담 콜드체인 (무료)",
    chkPackLabel: "패키징",
    chkPackVal: "수작업 밀랍 봉인 포장",
    chkPayableLabel: "최종 결제 금액",
    chkSubmitBtn: "❖ 결제 승인 및 주문서 발급",
    chkSandboxNote: "모의 결제 시뮬레이션으로, 완료 시 즉시 관리자 페이지에 주문이 저장됩니다.",
    receiptPretitle: "ORDER CONFIRMATION RECEIPT",
    receiptTitle: "VIP 주문이 성공적으로 접수되었습니다",
    receiptGreetingPre: "존경하는 ",
    receiptGreetingPost: " 님, L'HÉRITAGE 명차 컬렉션을 선택해 주셔서 감사합니다. 전담 티 마스터가 방습 밀봉 및 밀랍 인장 작업을 시작하였습니다.",
    receiptPayLabel: "결제 수단:",
    receiptTotalLabel: "결제 금액:",
    receiptAddrLabel: "배송 주소:",
    receiptDoneBtn: "계속 둘러보기",
    receiptViewAdminBtn: "관리자 페이지에서 주문 확인 (CRUD)",

    modalOriginLabel: "❖ 산지 및 가공 방식",
    modalNotesLabel: "테이스팅 노트 (Tasting Notes)",
    modalReserveBtn: "이 메뉴로 좌석 예약하기",
    prefillNotePrefix: "우선 시음 희망 메뉴: ",
    toastLangSwitched: "❖ 언어가 변경되었습니다: "
  },

  "fr": {
    pageTitle: "L'HÉRITAGE COFFEE ROASTERS ｜ Salon de Café Privé",
    navPhilosophy: "Philosophie",
    navCraft: "Savoir-Faire",
    navSeasonal: "Saisonnier",
    navMenu: "La Carte",
    navTea: "Thés d'Exception",
    navInterior: "Architecture",
    navReservation: "Réservation",
    soundBtnIdle: "Ambiance Vinyle",
    soundBtnPlaying: "Jazz en cours",
    cartBtnLabel: "Panier",
    reserveBtnNav: "Réserver",
    adminBtnNav: "⚙ Conciergerie",
    backToTopTitle: "Haut de page",

    heroSubtitle: "MAISON FONDÉE EN 1928 ｜ SALON DES CONNAISSEURS",
    heroTitle: "Le Luxe Distillé par le Temps",
    heroTagline: "“Timeless Quiet Luxury for Discerning Souls”",
    heroDesc: "Dissimulé au cœur des jardins ombragés de Qingtian Street. Micro-lots centenaires, vieillissement en fûts de chêne bordelais, extraction à levier d'époque et sachets de thé en soie pure : un sanctuaire hors du temps pour les âmes exigeantes.",
    heroCtaMenu: "Découvrir la Carte",
    heroCtaTea: "Boutique des Thés",

    philPretitle: "NOTRE PHILOSOPHIE & HÉRITAGE",
    philTitle: "Notre Philosophie · Un Sanctuaire Loin du Tumulte",
    philSubtitle: "Le véritable luxe n'est jamais tapageur ; il réside dans le respect absolu du temps, du terroir et du geste artisanal.",
    philBadgeLabel: "QUATRE GÉNÉRATIONS",
    philP1: "À l'ère de la vitesse et des algorithmes, nous cultivons la lenteur. Niché derrière de vieux pins, L'HÉRITAGE perpétue quatre générations de recherche botanique et de dégustation, offrant un refuge sensoriel à l'abri de l'agitation moderne.",
    philP2: "Nous refusons toute standardisation industrielle. Chaque année, notre maître torréfacteur sélectionne moins de 0,1 % des récoltes centenaires d'altitude. Chaque grain repose en fûts de chêne de Bordeaux avant une torréfaction lente au charbon Binchotan.",
    philP3: "Ici, nulle notion de rotation : seule compte la chaleur de la tasse entre vos mains. Boiseries anciennes, lueurs de laiton, craquement feutré du vinyle et notes florales de Geisha composent une poésie silencieuse.",

    craftPretitle: "EXTRACTION ARTISANALE",
    craftTitle: "Savoir-Faire · L'Art de l'Extraction Précise",
    craftSubtitle: "L'âme des micro-lots est noble et fragile. Quatre rituels d'extraction classiques calibrent température, durée et pression avec une exactitude horlogère.",
    craftParamPrefix: "❖ Protocole d'extraction : ",

    seasonalPretitle: "ÉDITION SOLSTICE D'HIVER",
    seasonalTitle: "Édition Limitée · Geisha Or Noir Vieilli en Fût Bourbon",
    seasonalSubtitle: "Cuvée hivernale exclusive vieillie en fût unique de Bourbon 1998 : sans alcool, mais riche en notes de chêne fumé et de cerise noire. Strictement 10 tasses par jour.",
    seasonalSpecOrigin: "Terroir & Affinage",
    seasonalSpecNotes: "Notes de Dégustation",
    seasonalBookBtn: "Réserver une Dégustation",

    menuPretitle: "LA CARTE DE DÉGUSTATION",
    menuTitle: "La Carte · Grands Crus & Haute Pâtisserie",
    menuSubtitle: "Chaque café précise son altitude, son cépage et sa méthode de traitement ; chaque pâtisserie est dressée minute par notre chef pâtissier.",
    tabAll: "Toute la Carte",
    tabCoffee: "Cafés Rares",
    tabDessert: "Haute Pâtisserie",
    tabSeasonal: "Édition Saisonnière",
    searchPlaceholder: "Rechercher notes aromatiques, origine ou nom (ex : Geisha, Truffe)...",
    menuEmptyTitle: "Aucune sélection ne correspond à votre recherche",
    menuEmptyDesc: "Veuillez essayer un autre mot-clé ou consulter notre sommelier.",
    menuOriginPrefix: "Origine : ",
    menuOriginDefault: "Sélection Maison",
    menuDetailBtn: "Notes de dégustation",

    teaPretitle: "THÉS DE PROPRIÉTÉ",
    teaTitle: "Boutique de Thés · Sachets de Soie & Coffrets Bois",
    teaSubtitle: "Feuilles entières de théiers centenaires scellées en sachets de soie japonaise biodégradable. Choisissez votre coffret en noyer ou boîte dorée, livrés avec sceau de cire.",
    teaSpecLabel: "❖ Choisissez votre Édition & Format",
    teaAddToCart: "Ajouter au Panier",

    interiorPretitle: "ARCHITECTURE INTÉRIEURE",
    interiorTitle: "Les Salons · L'Esthétique Quiet Luxury",
    interiorSubtitle: "Bibliothèque en noyer du sol au plafond, comptoir en marbre Nero Marquina d'Espagne et fauteuils Chesterfield en cuir patiné sous une lumière tamisée.",

    resPretitle: "RÉSERVATION SUR MESURE",
    resTitle: "Réservation Privée · Accueil par Majordome",
    resSubtitle: "Afin de préserver une quiétude absolue et un service personnalisé, le salon reçoit exclusivement sur rendez-vous.",
    resNameLabel: "Nom complet *",
    resNamePlaceholder: "ex : M. Laurent / Mme de Montfort",
    resPhoneLabel: "Téléphone privé *",
    resEmailLabel: "Adresse e-mail (confirmation)",
    resSalonLabel: "Salon souhaité *",
    resGuestsLabel: "Nombre de convives *",
    resDateLabel: "Date souhaitée (Sélectionnez sur le calendrier) *",
    resTimeLabel: "Créneau horaire *",
    resNotesLabel: "Préférences & Demandes particulières",
    resNotesPlaceholder: "ex : Réserver le Geisha Solstice d'Hiver, allergies, accès chauffeur privé...",
    resNotice: "❖ Politique de Conciergerie : Notre maître sommelier confirmera votre table sous 2 heures par téléphone. Toute modification doit être signalée 24 heures à l'avance.",
    resSubmitBtn: "Confirmer la Demande de Réservation",
    salonOpt1: "La Bibliothèque en Chêne Centenaire (The Oak Library)",
    salonOpt2: "Le Comptoir en Marbre Nero Marquina (The Marble Bar)",
    salonOpt3: "La Verrière Privée du Jardin (The Glass Conservatory)",
    salonOpt4: "Le Salon Souverain & Fumoir Privé (The Sovereign Lounge)",
    guestOpt1: "1 Convive (Contemplation)",
    guestOpt2: "2 Convives (Dégustation intime)",
    guestOpt4: "3–4 Convives (Réunion de salon)",
    guestOpt6: "5–6 Convives (Privatisation)",
    timeOpt1: "13:30 - 15:30 (Soleil d'après-midi)",
    timeOpt2: "15:30 - 17:30 (Heure du thé)",
    timeOpt3: "17:30 - 19:30 (Calme crépusculaire)",
    timeOpt4: "19:30 - 21:00 (Nocturne)",

    calPrevMonth: "◀ Préc.",
    calNextMonth: "Suiv. ▶",
    calWeekdays: ["Di", "Lu", "Ma", "Me", "Je", "Ve", "Sa"],
    calMonths: ["Janvier", "Février", "Mars", "Avril", "Mai", "Juin", "Juillet", "Août", "Septembre", "Octobre", "Novembre", "Décembre"],
    calMonthsEn: ["", "", "", "", "", "", "", "", "", "", "", ""],
    calSelectPrompt: "Sélectionnez une date disponible",
    calSelectedPrefix: "❖ Date sélectionnée : ",
    calLimitBadge: "Limité à 4 tables par jour",

    footerDesc: "Le luxe distillé par le temps, dédié aux âmes exigeantes.<br>Micro-lots de café d'exception et sachets de thé en soie.",
    footerPhone: "Conciergerie : +886 2 2708 9988",
    footerNavTitle: "Navigation",
    footerInfoTitle: "Le Salon",
    footerAddr: "N° 18, Rue Qingtian, Da'an, Taipei",
    footerHours: "Mar – Dim 13:00 – 21:00",
    footerClosed: "Fermé le lundi (Torréfaction)",
    footerBookingOnly: "Uniquement sur rendez-vous",
    footerAdminTitle: "Gestion & Projet",
    footerAdminPortal: "⚙ Portail Conciergerie (CRUD)",
    footerResetData: "🔄 Réinitialiser les données",
    footerExportData: "💾 Exporter (JSON)",
    footerCourse: "Projet Final IA & Sciences Naturelles",

    cartDrawerTitle: "Panier Privé",
    cartSubtotalLabel: "Sous-total",
    cartShippingLabel: "Livraison Prestige",
    cartShippingValue: "Chaîne du froid offerte (NT$ 0)",
    cartTotalLabel: "Total",
    cartCheckoutBtn: "Passer à la Caisse VIP",
    cartEmptyTitle: "Votre panier est vide",
    cartEmptyDesc: "Découvrez nos sachets de thé en soie et coffrets en noyer.",
    cartBrowseTeaBtn: "Découvrir les Thés",

    chkPretitle: "VIP CHECKOUT & DELIVERY",
    chkTitle: "Commande & Livraison Prestige (Simulation)",
    chkSec1Title: "1. Coordonnées de Livraison",
    chkNameLabel: "Nom du destinataire *",
    chkPhoneLabel: "Téléphone *",
    chkEmailLabel: "E-mail (reçu numérique)",
    chkAddressLabel: "Adresse de livraison *",
    chkSlotLabel: "Créneau de livraison",
    chkSlot1: "Matin (09:00 - 12:00 Coursier dédié)",
    chkSlot2: "Après-midi (14:00 - 18:00 Remise en main propre)",
    chkSlot3: "Coordination téléphonique par le majordome",
    chkSec2Title: "2. Mode de Règlement (Simulation)",
    chkPay1Title: "American Express Centurion",
    chkPay1Desc: "Autorisation directe par la conciergerie",
    chkPay2Title: "Apple Pay / Touch ID",
    chkPay2Desc: "Validation biométrique instantanée",
    chkPay3Title: "Compte Mensuel Family Office",
    chkPay3Desc: "Facturation mensuelle réservée aux membres",
    chkPay4Title: "Règlement Crypto Privé",
    chkPay4Desc: "Transfert fiduciaire confidentiel",
    chkGiftWrap: "Inclure le sac en noyer anglais et la lettre manuscrite cachetée à la cire",
    chkNotesLabel: "Instructions particulières",
    chkReviewTitle: "Récapitulatif de Commande",
    chkDeliveryLabel: "Livraison",
    chkDeliveryVal: "Chaîne du froid offerte",
    chkPackLabel: "Écrin",
    chkPackVal: "Sceau de cire artisanal",
    chkPayableLabel: "Total à Régler",
    chkSubmitBtn: "❖ Autoriser & Confirmer la Commande",
    chkSandboxNote: "Simulation sécurisée : la commande est aussitôt enregistrée dans le portail CRUD.",
    receiptPretitle: "CONFIRMATION DE COMMANDE",
    receiptTitle: "Votre Commande est Confirmée",
    receiptGreetingPre: "Cher(e) ",
    receiptGreetingPost: ", merci pour votre confiance envers L'HÉRITAGE. Notre maître de thé prépare dès à présent votre coffret hermétique scellé à la cire.",
    receiptPayLabel: "Règlement :",
    receiptTotalLabel: "Montant réglé :",
    receiptAddrLabel: "Adresse :",
    receiptDoneBtn: "Poursuivre la Visite",
    receiptViewAdminBtn: "Voir dans la Conciergerie (CRUD)",

    modalOriginLabel: "❖ Terroir & Procédé",
    modalNotesLabel: "Notes de Dégustation",
    modalReserveBtn: "Réserver une Table pour ce Cru",
    prefillNotePrefix: "Sélection souhaitée : ",
    toastLangSwitched: "❖ Langue sélectionnée : "
  },

  "es": {
    pageTitle: "L'HÉRITAGE COFFEE ROASTERS ｜ Salón Privado de Café",
    navPhilosophy: "Filosofía",
    navCraft: "Artesanía",
    navSeasonal: "De Temporada",
    navMenu: "La Carta",
    navTea: "Tés Selectos",
    navInterior: "Diseño Interior",
    navReservation: "Reservas",
    soundBtnIdle: "Vinilo Relajante",
    soundBtnPlaying: "Jazz Activo",
    cartBtnLabel: "Bolsa",
    reserveBtnNav: "Reservar",
    adminBtnNav: "⚙ Mayordomía",
    backToTopTitle: "Volver Arriba",

    heroSubtitle: "FUNDADO EN 1928 ｜ SALÓN PRIVADO DE CONOCEDORES",
    heroTitle: "Lujo Destilado por el Tiempo",
    heroTagline: "“Timeless Quiet Luxury for Discerning Souls”",
    heroDesc: "Oculto entre los jardines arbolados de Qingtian Street. Microlotes centenarios, crianza en barricas de roble de Burdeos, extracción con palanca antigua y bolsitas de té de seda pura: un santuario de calma para paladares exigentes.",
    heroCtaMenu: "Explorar la Carta",
    heroCtaTea: "Comprar Tés de Finca",

    philPretitle: "NUESTRA FILOSOFÍA Y LEGADO",
    philTitle: "Nuestra Filosofía · Un Refugio Lejos del Ruido",
    philSubtitle: "El verdadero lujo nunca es ostentación ruidosa, sino reverencia absoluta por el tiempo, el terruño y el oficio artesanal.",
    philBadgeLabel: "CUATRO GENERACIONES",
    philP1: "En una era dominada por los algoritmos y la prisa, elegimos la quietud. Oculto tras pinos centenarios, L'HÉRITAGE hereda cuatro generaciones de selección de granos y cata, ofreciendo un refugio sensorial lejos del bullicio.",
    philP2: "Rechazamos la producción industrial. Cada año nuestro maestro tostador viaja a microfincas de gran altitud para seleccionar menos del 0,1 % de las cosechas centenarias, maduradas en barricas de roble de Burdeos y tostadas suavemente al carbón Binchotan.",
    philP3: "Aquí no existe la rotación de mesas; solo importa la calidez de la taza en sus manos. El aroma a roble antiguo, la luz cálida del latón, el vinilo y las notas florales del Geisha componen un poema silencioso.",

    craftPretitle: "EXTRACCIÓN ARTESANAL",
    craftTitle: "Métodos de Elaboración · Precisión y Oficio",
    craftSubtitle: "El alma de los microlotes es noble y delicada. Cuatro rituales clásicos calibran temperatura, tiempo y presión para revelar cada matiz.",
    craftParamPrefix: "❖ Protocolo de extracción: ",

    seasonalPretitle: "EDICIÓN SOLSTICIO DE INVIERNO",
    seasonalTitle: "Edición Limitada · Geisha Oro Negro en Barrica Bourbon",
    seasonalSubtitle: "Exclusiva reserva invernal envejecida en barrica única de Bourbon 1998: sin alcohol, pero con profundas notas de roble ahumado y cereza negra. Solo 10 tazas diarias.",
    seasonalSpecOrigin: "Terruño y Crianza",
    seasonalSpecNotes: "Notas de Cata",
    seasonalBookBtn: "Reservar Cata Privada",

    menuPretitle: "MENÚ DE DEGUSTACIÓN",
    menuTitle: "La Carta · Cafés Raros y Alta Pastelería Francesa",
    menuSubtitle: "Cada café detalla su altitud, varietal y proceso; cada postre es elaborado al momento por nuestro chef pastelero para un maridaje perfecto.",
    tabAll: "Toda la Carta",
    tabCoffee: "Cafés de Finca",
    tabDessert: "Pastelería Francesa",
    tabSeasonal: "Edición Limitada",
    searchPlaceholder: "Buscar notas de cata, origen o nombre (ej. Geisha, Trufa, Blue Mountain)...",
    menuEmptyTitle: "No se encontraron selecciones coincidentes",
    menuEmptyDesc: "Pruebe con otra palabra clave o consulte a nuestro sumiller privado.",
    menuOriginPrefix: "Origen: ",
    menuOriginDefault: "Reserva de la Casa",
    menuDetailBtn: "Notas de Cata",

    teaPretitle: "TÉS DE FINCA EXCLUSIVOS",
    teaTitle: "Boutique de Tés · Bolsitas de Seda y Cajas de Nogal",
    teaSubtitle: "Hojas centenarias cosechadas a mano y selladas en seda japonesa biodegradable. Elija entre estuches de nogal o latas doradas con entrega sellada con lacre.",
    teaSpecLabel: "❖ Seleccione Formato y Presentación",
    teaAddToCart: "Añadir a la Bolsa",

    interiorPretitle: "ARQUITECTURA INTERIOR",
    interiorTitle: "Diseño Interior · Serenidad Old Money",
    interiorSubtitle: "Estanterías de nogal hasta el techo, barra de mármol español Nero Marquina y sillones Chesterfield de cuero envejecido bajo una iluminación cálida de latón.",

    resPretitle: "RESERVA A MEDIDA",
    resTitle: "Reserva de Salón Privado · Servicio de Mayordomía",
    resSubtitle: "Para garantizar una serenidad absoluta y un servicio personalizado, nuestro salón atiende exclusivamente con cita previa.",
    resNameLabel: "Nombre completo *",
    resNamePlaceholder: "ej. Sr. Mendoza / Sra. Valdés",
    resPhoneLabel: "Teléfono privado *",
    resEmailLabel: "Correo electrónico (confirmación)",
    resSalonLabel: "Salón preferido *",
    resGuestsLabel: "Número de invitados *",
    resDateLabel: "Fecha deseada (Seleccione en el calendario) *",
    resTimeLabel: "Horario *",
    resNotesLabel: "Preferencias y solicitudes especiales",
    resNotesPlaceholder: "ej. Reservar Geisha Solsticio de Invierno, alergias, estacionamiento privado...",
    resNotice: "❖ Política de Reserva: Nuestro sumiller confirmará su mesa por teléfono en menos de 2 horas. Agradecemos avisar con 24 horas de antelación ante cualquier cambio.",
    resSubmitBtn: "Enviar Solicitud de Reserva",
    salonOpt1: "Biblioteca Centenaria de Roble Inglés (The Oak Library)",
    salonOpt2: "Barra de Mármol Nero Marquina (The Marble Bar)",
    salonOpt3: "Invernadero Privado del Jardín (The Glass Conservatory)",
    salonOpt4: "Salón Soberano Privado (The Sovereign Lounge)",
    guestOpt1: "1 Invitado (Contemplación)",
    guestOpt2: "2 Invitados (Cata íntima)",
    guestOpt4: "3–4 Invitados (Reunión de salón)",
    guestOpt6: "5–6 Invitados (Evento privado)",
    timeOpt1: "13:30 - 15:30 (Sol de tarde)",
    timeOpt2: "15:30 - 17:30 (Hora del té)",
    timeOpt3: "17:30 - 19:30 (Calma crepuscular)",
    timeOpt4: "19:30 - 21:00 (Nocturno)",

    calPrevMonth: "◀ Ant.",
    calNextMonth: "Sig. ▶",
    calWeekdays: ["Do", "Lu", "Ma", "Mi", "Ju", "Vi", "Sá"],
    calMonths: ["Enero", "Febrero", "Marzo", "Abril", "Mayo", "Junio", "Julio", "Agosto", "Septiembre", "Octubre", "Noviembre", "Diciembre"],
    calMonthsEn: ["", "", "", "", "", "", "", "", "", "", "", ""],
    calSelectPrompt: "Seleccione una fecha disponible",
    calSelectedPrefix: "❖ Fecha seleccionada: ",
    calLimitBadge: "Limitado a 4 mesas diarias",

    footerDesc: "Lujo destilado por el tiempo, solo para almas exigentes.<br>Microlotes de café excepcionales y bolsitas de té de seda.",
    footerPhone: "Mayordomía: +886 2 2708 9988",
    footerNavTitle: "Navegación",
    footerInfoTitle: "El Salón",
    footerAddr: "N.º 18, Calle Qingtian, Da'an, Taipéi",
    footerHours: "Mar – Dom 13:00 – 21:00",
    footerClosed: "Lunes cerrado (Tueste artesanal)",
    footerBookingOnly: "Solo con cita previa",
    footerAdminTitle: "Gestión y Proyecto",
    footerAdminPortal: "⚙ Portal de Gestión (CRUD)",
    footerResetData: "🔄 Restaurar Datos Originales",
    footerExportData: "💾 Exportar Respaldo (JSON)",
    footerCourse: "Proyecto Final de IA y Ciencias Naturales",

    cartDrawerTitle: "Bolsa de Selección Privada",
    cartSubtotalLabel: "Subtotal",
    cartShippingLabel: "Envío VIP",
    cartShippingValue: "Cadena de frío gratuita (NT$ 0)",
    cartTotalLabel: "Total",
    cartCheckoutBtn: "Proceder al Pago VIP",
    cartEmptyTitle: "Su bolsa está vacía",
    cartEmptyDesc: "Explore nuestras bolsitas de té en seda y estuches de nogal.",
    cartBrowseTeaBtn: "Ver Tés de Finca",

    chkPretitle: "PAGO Y ENTREGA VIP",
    chkTitle: "Pedido y Envío Exclusivo (Simulación)",
    chkSec1Title: "1. Datos de Entrega",
    chkNameLabel: "Nombre del destinatario *",
    chkPhoneLabel: "Teléfono *",
    chkEmailLabel: "Correo electrónico (recibo digital)",
    chkAddressLabel: "Dirección de residencia *",
    chkSlotLabel: "Franja horaria preferida",
    chkSlot1: "Mañana (09:00 - 12:00 Mensajero dedicado)",
    chkSlot2: "Tarde (14:00 - 18:00 Entrega en mano)",
    chkSlot3: "Coordinación telefónica por mayordomo",
    chkSec2Title: "2. Método de Pago (Simulación)",
    chkPay1Title: "American Express Centurion",
    chkPay1Desc: "Autorización directa por conserjería",
    chkPay2Title: "Apple Pay / Touch ID",
    chkPay2Desc: "Autenticación biométrica instantánea",
    chkPay3Title: "Cuenta Mensual Family Office",
    chkPay3Desc: "Liquidación mensual exclusiva para socios",
    chkPay4Title: "Pago en Custodia Cripto (Crypto)",
    chkPay4Desc: "Liquidación privada y confidencial",
    chkGiftWrap: "Incluir bolsa de nogal inglés y carta manuscrita sellada con lacre",
    chkNotesLabel: "Notas de entrega o regalo",
    chkReviewTitle: "Resumen del Pedido",
    chkDeliveryLabel: "Mensajería",
    chkDeliveryVal: "Cadena de frío gratuita",
    chkPackLabel: "Presentación",
    chkPackVal: "Empaque artesanal con lacre",
    chkPayableLabel: "Total a Pagar",
    chkSubmitBtn: "❖ Autorizar y Confirmar Pedido",
    chkSandboxNote: "Simulación de pago segura: el pedido se guarda al instante en el panel CRUD.",
    receiptPretitle: "COMPROBANTE DE PEDIDO",
    receiptTitle: "Pedido Confirmado con Éxito",
    receiptGreetingPre: "Estimado/a ",
    receiptGreetingPost: ", gracias por elegir L'HÉRITAGE. Nuestro maestro de té ya prepara su empaque hermético sellado con lacre.",
    receiptPayLabel: "Método de pago:",
    receiptTotalLabel: "Total pagado:",
    receiptAddrLabel: "Dirección:",
    receiptDoneBtn: "Seguir Explorando",
    receiptViewAdminBtn: "Ver Pedido en el Panel (CRUD)",

    modalOriginLabel: "❖ Terruño y Proceso",
    modalNotesLabel: "Notas de Cata",
    modalReserveBtn: "Reservar Mesa para esta Selección",
    prefillNotePrefix: "Selección preferida para catar: ",
    toastLangSwitched: "❖ Idioma cambiado a: "
  }
};

// 動態資料的各語系翻譯對照表（用於預設菜單、工藝、茶品、空間設計、價值卡）
const I18N_DATA = {
  "en": {
    values: [
      { title: "Rare Micro-Lot Treasures", desc: "Hand-selected directly from high-altitude estates representing less than 0.1% of global heirloom harvests." },
      { title: "Aesthetics of Slow Time", desc: "72-hour crystal slow-drip extraction and Bordeaux oak cask aging let time sculpt the pinnacle of flavor." },
      { title: "Discreet Private Prestige", desc: "Limited daily seatings with bespoke tableside sommelier brewing and acoustically isolated private salons." }
    ],
    brewingMethods: {
      "siphon-gold": {
        name: "24K Gold Siphon Extraction",
        tag: "Pure Clarity · Floral Bloom",
        desc: "Custom French 24K gold-plated micro-filter paired with heat-resistant crystal globes. Halogen light heating accurate to 0.5°C unveils deep jasmine and bergamot honey notes in light-roast Geisha with silk-like clarity.",
        parameters: "Temp 91.5°C ｜ Brew 75s ｜ Ratio 1:14.5"
      },
      "cold-drip": {
        name: "72-Hour Crystal Kyoto Slow Drip",
        tag: "Cognac Body · Time-Aged",
        desc: "Blown crystal towers drip Alpine glacier water once every 4.5 seconds, followed by 72-hour low-temperature fermentation at 4°C inside French sherry oak casks for rich black cherry and cognac depth.",
        parameters: "4.5s/drop ｜ Aging 4°C ｜ Cycle 72hrs"
      },
      "vintage-lever": {
        name: "1961 Vintage Lever Pull Espresso",
        tag: "Amber Crema · Velvet Richness",
        desc: "Authentic 1961 Italian twin-piston manual lever machine. Relying solely on the barista's tactile feel of spring resistance, it yields an 8mm golden crema brimming with black truffle and cedarwood depth.",
        parameters: "Pre-infusion 12s ｜ Peak 9.5 bar ｜ Yield 32ml"
      },
      "barrel-roast": {
        name: "Bordeaux Cask Aged Micro-Roasting",
        tag: "Terroir Craft · Binchotan Fire",
        desc: "Green beans rest 45 days in Bordeaux Grand Cru oak barrels to absorb blackcurrant tannins, then roast slowly over Japanese Kishu Binchotan charcoal in a clay drum for a luminous, velvety finish.",
        parameters: "Cask 45 days ｜ Binchotan Charcoal ｜ Light-Med / Dark"
      }
    },
    interiorSpaces: {
      "oak-library": {
        title: "The Antique Oak Library",
        desc: "Floor-to-ceiling carved walnut bookshelves housing 18th-century botanical manuscripts, paired with British Chesterfield leather wingback chairs and Queen Anne tea tables for peaceful contemplation.",
        highlight: "Warm Low-Glare Brass Lamps ｜ Acoustic Wool Carpets"
      },
      "marble-bar": {
        title: "Nero Marquina Extraction Bar",
        desc: "Carved from a single slab of Spanish Nero Marquina black marble with natural white veining, outfitted with custom brushed-brass brewers and crystal stemware for an intimate 1-on-1 pour-over ritual.",
        highlight: "1-on-1 Sommelier Bar ｜ German Precision Water Filtration"
      },
      "conservatory": {
        title: "The Private Glass Conservatory",
        desc: "Vintage wrought-iron floor-to-ceiling glass walls framing century-old courtyard pines and moss gardens. Natural sunlight filters onto travertine stone tables for tranquil afternoon relaxation.",
        highlight: "Natural Daylight ｜ Silent Water Feature ｜ Four-Season Zen Garden"
      },
      "reserve-salon": {
        title: "The Sovereign Private Lounge",
        desc: "Designed for distinguished leaders and family collectors, featuring a discreet private entrance, Swiss medical-grade fresh air circulation, private washroom, and dedicated butler call.",
        highlight: "Double Acoustic Insulation ｜ Private Butler Corridor ｜ 7-Day Prior Booking"
      }
    },
    menuItems: {
      "item-1": {
        name: "Panama Hacienda La Esmeralda Geisha",
        badge: "House Signature",
        origin: "Boquete, Jaramillo, Panama (1,800m)",
        process: "Slow Low-Temp Anaerobic Natural",
        notes: ["White Jasmine", "Bergamot Citrus", "Ripe White Peach", "Lychee Nectar"],
        desc: "The legendary crown jewel of specialty coffee. Brewed through our 24K gold siphon for a gossamer mouthfeel bursting with jasmine blossom, bright bergamot, and a lingering high-mountain oolong sweetness."
      },
      "item-2": {
        name: "Jamaica Blue Mountain Vintage 1920",
        badge: "Royal Appointment",
        origin: "Blue Mountains, Jamaica (1,500m)",
        process: "Pure Mountain Spring Washed",
        notes: ["Roasted Hazelnut", "Dark Chocolate", "Sweet Cream", "Noble Herbal Finish"],
        desc: "Cherished by British royalty for nearly a century. Impeccable harmony of sweetness, body, and velvety hazelnut ganache richness—an enduring classic for the traditional gentleman."
      },
      "item-3": {
        name: "Yemen Mokha Mattari Ancient Terraces",
        badge: "Living Antiquity",
        origin: "Bani Matar Highlands, Yemen (2,200m)",
        process: "Ancient Rooftop Sun-Dried",
        notes: ["Cinnamon & Cardamom", "Black Fig", "Wild Forest Honey", "Aged Agarwood"],
        desc: "Cultivated on steep stone terraces above the Red Sea and dried on clay rooftops. Complex Middle Eastern spices, dried fig, and a mystical agarwood finish emerge as it cools."
      },
      "item-4": {
        name: "Sumatra 5-Year Cedar Aged Mandheling",
        badge: "Cellared Depth",
        origin: "Lake Toba, Lintong, Indonesia (1,600m)",
        process: "Wet-Hulled + 5-Year Cask Aging",
        notes: ["Cedar Cigar Box", "75% Dark Cacao", "Sweet Licorice", "Muscovado Sugar"],
        desc: "Five years of cellar maturation transform acidity into syrupy brown sugar and cedarwood warmth. Pulled on our vintage lever or flannel drip—comforting like fine old cognac."
      },
      "item-5": {
        name: "24K Gold Leaf & Black Truffle Opera",
        badge: "Chef's Masterpiece",
        origin: "Valrhona 72% Cacao ｜ Périgord Black Truffle",
        process: "12-Layer Hand-Pressed Ganache",
        notes: ["Earthy Black Truffle", "Espresso Syrup", "Velvet Ganache", "Almond Joconde"],
        desc: "An homage to Parisian haute pâtisserie. Périgord black truffle infused into Valrhona dark ganache layered with espresso-soaked almond sponge and crowned with edible 24K gold leaf."
      },
      "item-6": {
        name: "Tahitian Vanilla Bean Mille-Feuille",
        badge: "Assembled to Order",
        origin: "AOP Isigny Butter ｜ Tahitian Vanilla",
        process: "72-Fold Inverted Puff Pastry",
        notes: ["Caramelized Wheat", "Floral Vanilla Bean", "Light Chantilly", "Brittany Caramel"],
        desc: "Assembled solely upon ordering for shattering crispness. 72-fold inverted puff pastry cradles silk pastry cream speckled generously with fragrant Tahitian vanilla seeds."
      },
      "item-7": {
        name: "Saint-Honoré Smoked Chestnut Tart",
        badge: "Palace Classic",
        origin: "French Sabaton Chestnut ｜ Madagascar Vanilla",
        process: "Amber Caramel Glaze ｜ Cherrywood Smoke",
        notes: ["Smoked Autumn Chestnut", "Crisp Caramel", "Vanilla Chantilly", "Choux Pastry"],
        desc: "A crisp pastry crown topped with amber-glazed profiteroles filled with cherrywood cold-smoked French chestnut cream and feathered vanilla chantilly."
      },
      "item-8": {
        name: "Burgundy Pinot Noir Poached Fig Tart",
        badge: "Evening Elegance",
        origin: "Burgundy Grand Cru Wine ｜ Mediterranean Figs",
        process: "24-Hour Spiced Wine Poaching",
        notes: ["Pinot Noir Fruit", "Black Fig Honey", "Sicilian Almond", "Golden Sablé"],
        desc: "Ripe Mediterranean black figs gently poached in Burgundy Pinot Noir with clove and orange zest, nestled on Sicilian almond cream inside a crisp butter sablé crust."
      },
      "item-seasonal-1": {
        name: "[Winter Solstice] 1998 Single Cask Bourbon Geisha",
        badge: "Winter Limited · 10 Cups Daily",
        origin: "25-Year Bourbon Oak Cask ｜ Panama High-Elevation Geisha",
        process: "Single-Cask Cellar Maturation",
        notes: ["Smoked Bourbon Oak", "Black Cherry Jam", "Toasted Vanilla", "Edible Gold Dust"],
        desc: "Our pinnacle winter release. Panama Geisha green beans rest inside a rare 1998 Kentucky single-cask bourbon barrel—completely alcohol-free yet infused with smoked oak, burnt caramel, and black cherry. Finished tableside with Swiss gold flakes."
      },
      "item-seasonal-2": {
        name: "[Winter Solstice] Alba White Truffle Royal Ganache",
        badge: "Winter Limited · Shaved Tableside",
        origin: "Alba White Truffle ｜ Bolivian Wild Cacao 68%",
        process: "Low-Temp Hand Emulsion",
        notes: ["Alba White Truffle", "Wild Forest Cacao", "Salted Caramel", "Gold Flakes"],
        desc: "Air-flown weekly from Piedmont, Italy. Fresh Alba white truffle is shaved tableside over silky wild Bolivian cacao ganache, melting effortlessly with intoxicating earthy aroma."
      }
    },
    teaProducts: {
      "tea-1": {
        name: "Alishan Ancient Tree Golden Daylily Silk Bags",
        badge: "High-Mountain Silk Bag",
        notes: ["Crisp Mountain Mist", "Natural Sweet Cream", "Gardenia Blossom", "Lingering Honey"],
        desc: "Harvested from centennial trees in Alishan's Zhangshuhu mist and lightly roasted into biodegradable Japanese silk bags, releasing natural creamy sweetness and gardenia aroma.",
        specs: {
          "spec-1-1": { name: "Heritage Silk Pouch (10 Bags)", desc: "Gold-foil travel pouch for executive journeys" },
          "spec-1-2": { name: "English Walnut Gift Box (20 Bags)", desc: "Joinery walnut chest with brass seal for gifting" },
          "spec-1-3": { name: "Private Cellar Gold Canister (75g Loose Leaf)", desc: "Double-sealed lightproof collector canister" }
        }
      },
      "tea-2": {
        name: "Sun Moon Lake Royal Ruby No. 18 Cigar Box",
        badge: "Royal Banquet Choice",
        notes: ["Natural Cinnamon Spice", "Cooling Wild Mint", "Black Cherry", "Malt Sweetness"],
        desc: "Born from native Taiwanese wild tea and Assam genetics, offering captivating natural cinnamon and mint notes in a ruby-red liquor, housed in an aromatic cedarwood cigar box.",
        specs: {
          "spec-2-1": { name: "Heritage Silk Pouch (10 Bags)", desc: "Gold-foil travel pouch for executive journeys" },
          "spec-2-2": { name: "Cedarwood Cigar Gift Box (20 Bags)", desc: "Humidity-regulating Spanish cedar presentation box" },
          "spec-2-3": { name: "Micro-Lot Full-Leaf Gold Canister (75g)", desc: "Hand-rolled whole leaves yielding over ten infusions" }
        }
      },
      "tea-3": {
        name: "1988 Yiwu Ancient Mountain Aged Pu'erh",
        badge: "38-Year Dry Cellar",
        notes: ["Aged Ginseng", "Camphor Wood", "Sweet Jujube", "Amber Velvet Soup"],
        desc: "Cellared for nearly four decades in our family dry vault. All astringency has mellowed into silky ginseng, camphor, and sweet jujube richness—a restorative Old Money daily ritual.",
        specs: {
          "spec-3-1": { name: "Heritage Silk Pouch (10 Bags)", desc: "Gold-foil travel pouch for executive journeys" },
          "spec-3-2": { name: "Double-Tier Vintage Oak Box (20 Bags)", desc: "Silk-lined heirloom oak presentation chest" },
          "spec-3-3": { name: "1988 Hand-Pried Tea Brick (100g Collector)", desc: "Includes Zisha clay jar and bespoke tea pick" }
        }
      },
      "tea-4": {
        name: "Beipu Oriental Beauty Silver Tip Reserve",
        badge: "Hand-Plucked Buds",
        notes: ["Ripe Lychee Honey", "Muscatel Grape", "Amber Liquor", "Silvery Pekoe"],
        desc: "Naturally nibbled by summer leafhoppers and hand-picked one-bud-one-leaf, yielding a noble honeyed nectar reminiscent of Sauternes dessert wine.",
        specs: {
          "spec-4-1": { name: "Heritage Silk Pouch (10 Bags)", desc: "Gold-foil travel pouch for executive journeys" },
          "spec-4-2": { name: "Gilded Walnut Gift Box (20 Bags)", desc: "Handcrafted walnut box with gold embossing" },
          "spec-4-3": { name: "Hand-Hammered Copper Canister (50g)", desc: "Japanese purple copper canister preserving silver tips" }
        }
      }
    }
  },

  "ja": {
    values: [
      { title: "希少なマイクロロットの所蔵", desc: "世界生産量0.1%未満の百年古樹在来種のみを、農園より直接厳選。" },
      { title: "緩やかな時の美学", desc: "72時間低温水出しとオーク樽熟成により、歳月が風味の極致を彫琢します。" },
      { title: "完全なるプライバシーと尊厳", desc: "一日のご案内席数を厳格に制限し、完全防音個室と専属バリスタをご用意。" }
    ],
    brewingMethods: {
      "siphon-gold": {
        name: "24K金メッキ古典サイフォン抽出",
        tag: "極上の透明度・花香",
        desc: "フランス老舗工房特注の24K金メッキフィルターと耐熱クリスタルを使用。0.5°C単位のハロゲン加熱でゲイシャのジャスミンと柑橘の甘みを絹のように引き出します。",
        parameters: "湯温 91.5°C ｜ 抽出 75秒 ｜ 比率 1:14.5"
      },
      "cold-drip": {
        name: "72時間・京都硝子ツインタワー水出し",
        tag: "芳醇な酒香・長期熟成",
        desc: "吹きガラスの氷滴塔より4.5秒に一滴のアルプス氷河水を滴下。その後4°Cのフレンチシェリー樽で72時間低温熟成させ、コニャックのような深みを生みます。",
        parameters: "4.5秒/滴 ｜ 熟成 4°C ｜ 期間 72時間"
      },
      "vintage-lever": {
        name: "1961年製ヴィンテージ・レバーエスプレッソ",
        tag: "琥珀のクレマ・濃厚ベルベット",
        desc: "1961年イタリア製手動ダブルピストン機。熟練バリスタの手の感覚のみで圧力を操り、黒トリュフと杉の香りを秘めた8mmの黄金クレマを抽出します。",
        parameters: "蒸らし 12秒 ｜ 最大圧 9.5 bar ｜ 抽出 32ml"
      },
      "barrel-roast": {
        name: "ボルドー・オーク樽熟成備長炭焙煎",
        tag: "風土の昇華・炭火の技",
        desc: "生豆をボルドー一級シャトーの樽で45日間寝かせ、紀州備長炭と紫砂ドラムで極めて緩やかに焙煎。カシスの芳香とベルベットのような艶を纏わせます。",
        parameters: "樽熟成 45日 ｜ 紀州備長炭 ｜ 浅中/中深煎り"
      }
    },
    interiorSpaces: {
      "oak-library": {
        title: "百年英国オーク図書サロン",
        desc: "18世紀の植物学古書が並ぶウォルナット書架に囲まれ、英国チェスターフィールドの革張りソファで静謐な読書と珈琲を愉しむ空間。",
        highlight: "温かな真鍮読書灯 ｜ 吸音ウール厚織カーペット"
      },
      "marble-bar": {
        title: "ネロマルキーナ大理石カウンター席",
        desc: "スペイン産ネロマルキーナ黒大理石の一枚板カウンター。専属ソムリエの優雅なハンドドリップを間近にご鑑賞いただけます。",
        highlight: "1対1専属サーブ ｜ ドイツ製精密浄水システム"
      },
      "conservatory": {
        title: "フランス式プライベート温室庭園",
        desc: "アンティーク鉄枠ガラス窓から松と苔の日本庭園を望み、木漏れ日の下で午後の寛ぎを味わう癒やしのコンサバトリー。",
        highlight: "自然光採光 ｜ 静音水景 ｜ 四季の枯山水庭園"
      },
      "reserve-salon": {
        title: "完全個室・名士シガー＆鑑賞ルーム",
        desc: "専用秘密エントランスとスイス製医療級換気システム、専属バトラーコールを備えた最高峰のプライベート空間。",
        highlight: "二重防音気密設計 ｜ 専用執事動線 ｜ 7日前要予約"
      }
    },
    menuItems: {
      "item-1": {
        name: "パナマ ラ・エスメラルダ農園 紅標ゲイシャ",
        badge: "当館の象徴",
        origin: "パナマ ボケテ ハラミロ (標高 1,800m)",
        process: "低温嫌気性ナチュラル",
        notes: ["ジャスミン白花", "ベルガモット", "完熟白桃", "ライチの甘露"],
        desc: "珈琲界の伝説と称される最高級ロット。24K金サイフォン抽出により、ジャスミンと白桃の芳醇な甘みが絹のようになめらかに広がります。"
      },
      "item-2": {
        name: "ジャマイカ ブルーマウンテン 1920 リザーブ",
        badge: "英国王室御用達",
        origin: "ジャマイカ ブルーマウンテン山脈 (1,500m)",
        process: "高山湧水ウォッシュド",
        notes: ["ローストヘーゼルナッツ", "ダークチョコ", "甘美なクリーム", "気品ある余韻"],
        desc: "英国王室が約一世紀にわたり愛した逸品。酸味・甘味・苦味の完璧な調和と、溶けるガナッシュのような円やかなコクを誇ります。"
      },
      "item-3": {
        name: "イエメン モカ・マタリ 千年石垣段々畑",
        badge: "古代文明の遺産",
        origin: "イエメン バニマタル高地 (2,200m)",
        process: "伝統的屋上天日干し",
        notes: ["シナモン＆カルダモン", "黒イチジク", "野生の黒蜜", "熟成沈香"],
        desc: "紅海を望む急峻な石垣段々畑で育まれた在来種。神秘的な中東スパイスとドライフィグ、冷めるほどに深まる沈香の余韻が魅力です。"
      },
      "item-4": {
        name: "スマトラ マンデリン 5年杉樽熟成",
        badge: "長期熟成の深み",
        origin: "インドネシア リントン トバ湖 (1,600m)",
        process: "スマトラ式＋5年木樽熟成",
        notes: ["シダーウッド葉巻香", "75%黒チョコ", "甘草ハーブ", "黒糖のコク"],
        desc: "5年間の定温熟成により角が取れ、極上の黒糖と葉巻を思わせる重厚な木香へ昇華。古酒コニャックのように心を温めます。"
      },
      "item-5": {
        name: "24K純金箔＆ペリゴール黒トリュフ・オペラ",
        badge: "シェフの逸品",
        origin: "ヴァローナ72%黒チョコ｜ペリゴール黒トリュフ",
        process: "12層ハンドメイド・ガナッシュ",
        notes: ["黒トリュフの芳香", "エスプレッソシロップ", "極上ガナッシュ", "アーモンド生地"],
        desc: "フランス産最高級黒トリュフを練り込んだガナッシュと珈琲シロップが染みた生地を12層に重ね、24K食用金箔で仕上げた至高のオペラ。"
      },
      "item-6": {
        name: "タヒチ産バニラビーンズ・ミルフィーユ",
        badge: "注文後手造り組立て",
        origin: "AOPイズニー発酵バター｜タヒチ産バニラ",
        process: "72層アンヴェルセ折込パイ",
        notes: ["焦がし小麦香", "バニラの花香", "軽やかなシャンティ", "キャラメル"],
        desc: "サクサク感を保つためご注文後に組立てます。芳醇な発酵バターのパイ生地と濃厚なバニラカスタードの調べをお楽しみください。"
      },
      "item-7": {
        name: "サントノーレ・燻製和栗のキャラメル塔",
        badge: "フランス宮廷菓子",
        origin: "フランス・サバトン栗ペースト｜マダガスカルバニラ",
        process: "琥珀キャラメル掛け｜桜チップ冷燻",
        notes: ["燻製秋栗", "パリパリ飴", "バニラクリーム", "香ばしいシュー"],
        desc: "桜チップでほのかに燻製した栗ペーストを詰めた飴掛けプチシューを、軽やかなパイと羽毛のようなシャンティで飾りました。"
      },
      "item-8": {
        name: "ブルゴーニュ・ピノノワール無花果タルト",
        badge: "大人の優雅な午後",
        origin: "ブルゴーニュ特級赤ワイン｜地中海黒無花果",
        process: "24時間スパイス赤ワイン煮",
        notes: ["ピノノワール果実味", "黒無花果の蜜", "シチリア産アーモンド", "バタータルト"],
        desc: "赤ワインとスパイスで24時間じっくり蜜煮した黒無花果を、アーモンドクリームを詰めた黄金色のサブレタルトに載せました。"
      },
      "item-seasonal-1": {
        name: "【冬至限定】1998 シングルカスク・バーボン樽ゲイシャ",
        badge: "冬季限定・1日10席",
        origin: "25年古バーボン樽｜パナマ最高峰ゲイシャ",
        process: "単一オーク樽長期熟成",
        notes: ["燻製バーボン樽", "黒チェリージャム", "焦がしバニラ", "純金フレーク"],
        desc: "今冬最大の特別限定品。1998年ケンタッキー産バーボン樽にゲイシャ生豆を寝かせ、ノンアルコールながらスモーキーな樽香と黒チェリーの風味を封じ込めました。"
      },
      "item-seasonal-2": {
        name: "【冬至限定】アルバ産白トリュフの皇家生チョコ",
        badge: "冬季限定・席上削りたて",
        origin: "イタリア・アルバ白トリュフ｜ボリビア野生カカオ68%",
        process: "低温手練りガナッシュ",
        notes: ["希少白トリュフ", "野生カカオの森", "塩キャラメル", "金箔雪化粧"],
        desc: "イタリア・ピエモンテから空輸したフレッシュ白トリュフを、お客様の前で生チョコレートの上に贅沢に削りかけます。"
      }
    },
    teaProducts: {
      "tea-1": {
        name: "阿里山・樟樹湖 百年古樹 高山金萱シルクティーバッグ",
        badge: "高山茶の女王・手造り絹袋",
        notes: ["冷涼な山気", "天然ミルクの甘み", "クチナシの花香", "蜜の余韻"],
        desc: "標高1,650mの雲霧に育まれた古樹茶葉を日本製ピュアシルクバッグに封入。天然のクリーミーな甘みとクチナシの花香が広がります。",
        specs: {
          "spec-1-1": { name: "箔押しトラベルポーチ (10包入)", desc: "ご出張や日常の携帯に便利な上質パッケージ" },
          "spec-1-2": { name: "英国ウォルナット手造り木箱 (20包入)", desc: "真鍮プレート付き無垢ウォルナット木箱・贈答用" },
          "spec-1-3": { name: "プライベート密封ゴールド缶 (75g 茶葉)", desc: "遮光二重構造のコレクターズ原葉缶" }
        }
      },
      "tea-2": {
        name: "日月潭 皇家紅玉18号 シガー木箱ティーバッグ",
        badge: "英国王室晩餐会採用",
        notes: ["天然シナモン香", "野生ミントの清涼感", "黒チェリー蜜", "モルトの甘み"],
        desc: "台湾野生山茶の血統を引く銘茶。天然のシナモンとミントのような清涼感、ルビー色の水色が特徴で、葉巻用シダー木箱に収めました。",
        specs: {
          "spec-2-1": { name: "箔押しトラベルポーチ (10包入)", desc: "ご出張や日常の携帯に便利な上質パッケージ" },
          "spec-2-2": { name: "スペイン産シダー木箱 (20包入)", desc: "防湿・保香性に優れたシガーボックス仕様" },
          "spec-2-3": { name: "マイクロロット全葉ゴールド缶 (75g)", desc: "十数煎も愉しめる手揉み大葉原葉缶" }
        }
      },
      "tea-3": {
        name: "1988年 雲南易武古樹プーアル 38年乾倉熟茶",
        badge: "38年乾倉ヴィンテージ",
        notes: ["熟成高麗人参香", "樟脳の古木香", "熟した棗の甘み", "琥珀のトロみ"],
        desc: "家族の乾倉で40年近く寝かせた古樹プーアル茶。渋みが完全に消え、薬膳のような温もりと絹の舌触りが心身を癒やします。",
        specs: {
          "spec-3-1": { name: "箔押しトラベルポーチ (10包入)", desc: "ご出張や日常の携帯に便利な上質パッケージ" },
          "spec-3-2": { name: "百年オーク二段重木箱 (20包入)", desc: "シルク裏地付きの贅沢な二段コレクション箱" },
          "spec-3-3": { name: "1988年手解き金箔茶磚 (100g 蔵家装)", desc: "紫砂保存壺・専用茶針付きの稀少原磚" }
        }
      },
      "tea-4": {
        name: "新竹北埔 東方美人 白毫烏龍 御用金缶ティーバッグ",
        badge: "一芯一葉手摘み",
        notes: ["完熟ライチ蜜", "マスカット香", "琥珀オレンジ", "白い産毛の甘露"],
        desc: "ウンカの恵みにより奇跡の蜜香を宿す東方美人。貴腐ワインを思わせる完熟果実の甘美な芳香をご自宅でお楽しみいただけます。",
        specs: {
          "spec-4-1": { name: "箔押しトラベルポーチ (10包入)", desc: "ご出張や日常の携帯に便利な上質パッケージ" },
          "spec-4-2": { name: "金箔押しウォルナット木箱 (20包入)", desc: "気品あふれる最高級ギフトボックス" },
          "spec-4-3": { name: "手打ち紫銅密封茶筒 (50g 特等品)", desc: "白毫の美しさをそのまま保つ日本伝統紫銅缶" }
        }
      }
    }
  },

  "ko": {
    values: [
      { title: "희귀 마이크로랏 소장", desc: "전 세계 생산량의 0.1% 미만인 백년 고목 재래종 원두만을 산지에서 직접 엄선합니다." },
      { title: "느린 시간의 미학", desc: "72시간 저온 콜드드립과 오크통 숙성을 통해 시간이 빚어낸 풍미의 정점을 선사합니다." },
      { title: "완벽한 프라이버시와 존엄", desc: "하루 소수 좌석만 운영하며 1:1 전담 바리스타와 완벽 방음 프라이빗 룸을 제공합니다." }
    ],
    brewingMethods: {
      "siphon-gold": {
        name: "24K 골드 클래식 사이폰 추출",
        tag: "극강의 순수함 · 꽃향기",
        desc: "프랑스 장인이 맞춤 제작한 24K 금도금 필터와 내열 크리스탈을 사용합니다. 0.5°C 정밀 할로겐 가열로 게이샤의 자스민과 감귤 꿀향을 실크처럼 뽑아냅니다.",
        parameters: "수온 91.5°C ｜ 추출 75초 ｜ 비율 1:14.5"
      },
      "cold-drip": {
        name: "72시간 교토 크리스탈 트윈타워 더치",
        tag: "꼬냑의 바디감 · 시간 숙성",
        desc: "수공예 크리스탈 타워에서 알프스 빙하수가 4.5초마다 한 방울씩 떨어집니다. 이후 4°C 프랑스 셰리 오크통에서 72시간 숙성되어 깊은 꼬냑과 체리 향을 냅니다.",
        parameters: "4.5초/방울 ｜ 숙성 4°C ｜ 기간 72시간"
      },
      "vintage-lever": {
        name: "1961 앤티크 피스톤 레버 에스프레소",
        tag: "호박빛 크레마 · 벨벳 질감",
        desc: "1961년 이탈리아산 수동 더블 피스톤 머신입니다. 바리스타의 손끝 감각으로 압력을 조절해 블랙 트러플과 삼나무 향이 가득한 8mm 두께의 황금 크레마를 추출합니다.",
        parameters: "프리인퓨전 12초 ｜ 최대 9.5 bar ｜ 추출 32ml"
      },
      "barrel-roast": {
        name: "보르도 오크통 숙성 비장탄 로스팅",
        tag: "테루아의 정수 · 숯불 공예",
        desc: "생두를 보르도 1등급 와이너리 오크통에서 45일간 숙성시킨 뒤, 일본 기슈 비장탄과 자사 내통 로스터로 천천히 볶아 벨벳 같은 광택을 완성합니다.",
        parameters: "오크 숙성 45일 ｜ 기슈 비장탄 ｜ 라이트-미디엄/다크"
      }
    },
    interiorSpaces: {
      "oak-library": {
        title: "백년 영국 오크 라이브러리 살롱",
        desc: "18세기 식물학 고서가 소장된 월넛 책장과 영국 체스터필드 가죽 암체어, 앤 여왕 스타일 티 테이블이 어우러져 사색에 잠길 수 있는 공간입니다.",
        highlight: "은은한 황동 독서등 ｜ 흡음 울 카펫"
      },
      "marble-bar": {
        title: "네로 마르퀴나 대리석 핸드드립 바",
        desc: "스페인산 네로 마르퀴나 천연 흑대리석 바에서 마스터 소믈리에가 브러시드 황동 도구로 선보이는 시적인 푸어오버 퍼포먼스를 감상하실 수 있습니다.",
        highlight: "1:1 전담 바리스타 ｜ 독일산 정밀 정수 시스템"
      },
      "conservatory": {
        title: "프렌치 프라이빗 가든 온실",
        desc: "고풍스러운 주철 유리창 너머로 백년 소나무와 이끼 정원이 펼쳐지며, 나뭇잎 사이로 스미는 햇살 아래 오후의 휴식을 만끽하는 공간입니다.",
        highlight: "자연 채광 ｜ 정숙 수경 시설 ｜ 사계절 고산수 정원"
      },
      "reserve-salon": {
        title: "VIP 시가 & 프라이빗 라운지",
        desc: "최고위층과 컬렉터를 위한 독립 비밀 출입구, 스위스 의료 등급 공조 시스템, 전용 화장실과 집사 호출 벨을 갖춘 완벽한 비밀 공간입니다.",
        highlight: "이중 차음 기밀 설계 ｜ 전용 집사 동선 ｜ 7일 전 예약 필수"
      }
    },
    menuItems: {
      "item-1": {
        name: "파나마 에스메랄다 농장 레드라벨 게이샤",
        badge: "시그니처 마스터피스",
        origin: "파나마 보케테 하라미요 (해발 1,800m)",
        process: "저온 무산소 내추럴",
        notes: ["자스민 꽃향", "베르가못 시트러스", "완숙 백도", "리치 넥타"],
        desc: "스페셜티 커피의 전설 에스메랄다 최상급 마이크로랏입니다. 24K 골드 사이폰으로 추출해 자스민 향과 백도의 단맛이 비단처럼 흐릅니다."
      },
      "item-2": {
        name: "자메이카 블루마운틴 1920 리저브",
        badge: "영국 왕실 지정",
        origin: "자메이카 블루마운틴 (해발 1,500m)",
        process: "고산 암반수 워시드",
        notes: ["구운 헤이즐넛", "다크 초콜릿", "스위트 크림", "우아한 허브 여운"],
        desc: "영국 왕실이 100년 가까이 사랑해 온 클래식 원두입니다. 산미와 단맛의 완벽한 조화, 헤이즐넛 가나슈 같은 부드러움을 선사합니다."
      },
      "item-3": {
        name: "예멘 모카 마타리 천년 계단식 고대종",
        badge: "살아있는 고대 유산",
        origin: "예멘 바니 마타르 고원 (해발 2,200m)",
        process: "전통 옥상 자연 건조",
        notes: ["시나몬 & 카다멈", "말린 흑무화과", "야생 꿀", "숙성 침향"],
        desc: "홍해 연안의 가파른 돌계단 밭에서 자라 진흙 옥상에서 말린 신비로운 커피입니다. 이국적인 향신료와 식을수록 깊어지는 침향의 여운이 매혹적입니다."
      },
      "item-4": {
        name: "수마트라 만델링 5년 삼나무 오크 숙성",
        badge: "시간이 빚은 깊이",
        origin: "인도네시아 린통 토바 호수 (1,600m)",
        process: "습식 탈곡 + 5년 캐스크 숙성",
        notes: ["삼나무 시가 박스", "75% 다크 카카오", "감초 허브", "흑설탕 단맛"],
        desc: "5년간의 숙성을 거쳐 산미가 묵직한 흑설탕과 시가 우드 향으로 변모했습니다. 오래된 꼬냑 한 잔처럼 깊은 위로를 전합니다."
      },
      "item-5": {
        name: "24K 순금박 블랙 트러플 오페라 케이크",
        badge: "셰프 시그니처",
        origin: "발로나 72% 초콜릿 ｜ 페리고르 블랙 트러플",
        process: "12겹 수제 프레스 가나슈",
        notes: ["트러플 대지향", "에스프레소 시럽", "실크 가나슈", "아몬드 시트"],
        desc: "프랑스 페리고르산 블랙 트러플을 녹여낸 발로나 가나슈와 에스프레소를 적신 아몬드 시트를 12겹으로 쌓고 24K 식용 금박을 올렸습니다."
      },
      "item-6": {
        name: "타히티 버번 바닐라빈 밀푀유",
        badge: "주문 즉시 수제 조립",
        origin: "프랑스 AOP 이즈니 버터 ｜ 타히티 바닐라빈",
        process: "72겹 리버스 퍼프 페이스트리",
        notes: ["구운 밀 향", "플로럴 바닐라", "라이트 샹티 크림", "카라멜"],
        desc: "극강의 바삭함을 위해 주문 즉시 조립합니다. 72겹 페이스트리의 버터 풍미와 타히티 바닐라빈이 가득한 커스터드가 완벽히 어우러집니다."
      },
      "item-7": {
        name: "생토노레 훈연 밤 카라멜 슈 타워",
        badge: "프랑스 궁정 디저트",
        origin: "프랑스 사바통 밤 페이스트 ｜ 마다가스카르 바닐라",
        process: "호박빛 카라멜 글레이즈 ｜ 벚나무 훈연",
        notes: ["훈연 가을 밤", "바삭한 카라멜", "바닐라 샹티", "구운 슈"],
        desc: "벚나무로 은은하게 냉훈연한 프랑스 밤 크림을 채운 카라멜 미니 슈와 깃털처럼 가벼운 샹티 크림이 조화를 이룹니다."
      },
      "item-8": {
        name: "부르고뉴 피노누아 와인 무화과 타르트",
        badge: "우아한 미식의 여운",
        origin: "부르고뉴 그랑 크뤼 레드와인 ｜ 지중해 흑무화과",
        process: "24시간 스파이스 와인 포칭",
        notes: ["피노누아 과실미", "무화과 꿀", "시칠리아 아몬드", "버터 사블레"],
        desc: "부르고뉴 피노누아와 정향, 오렌지 필에 24시간 졸인 흑무화과를 고소한 시칠리아 아몬드 크림 타르트 위에 올렸습니다."
      },
      "item-seasonal-1": {
        name: "[동지 한정] 1998 싱글 캐스크 버번 게이샤",
        badge: "겨울 한정 · 일일 10잔",
        origin: "25년산 버번 오크통 ｜ 파나마 고산 게이샤",
        process: "싱글 캐스크 셀러 숙성",
        notes: ["스모키 버번 오크", "블랙 체리 잼", "구운 바닐라", "스위스 식용 금가루"],
        desc: "올겨울 최고의 한정판 걸작입니다. 1998년 켄터키 싱글 캐스크 버번 통에서 숙성해 무알코올이지만 깊은 버번 오크향과 블랙 체리 풍미를 고스란히 품었습니다."
      },
      "item-seasonal-2": {
        name: "[동지 한정] 알바 화이트 트러플 로열 생초콜릿",
        badge: "겨울 한정 · 테이블 직접 슬라이스",
        origin: "이탈리아 알바 화이트 트러플 ｜ 볼리비아 야생 카카오",
        process: "저온 수제 유화 가나슈",
        notes: ["귀한 화이트 트러플", "야생 숲 카카오", "솔티드 카라멜", "눈꽃 금박"],
        desc: "피에몬테에서 매주 직송되는 신선한 알바 화이트 트러플을 테이블에서 직접 얇게 깎아 실크처럼 부드러운 생초콜릿 위에 올려드립니다."
      }
    },
    teaProducts: {
      "tea-1": {
        name: "아리산 장수후 백년 고목 고산 금훤 실크 티백",
        badge: "고산차의 여왕 · 수제 실크",
        notes: ["서늘한 산기운", "천연 우유 단향", "치자 꽃향기", "긴 꿀 여운"],
        desc: "해발 1,650m 아리산 운무 속 백년 차나무에서 채엽해 일본산 생분해 실크 티백에 담았습니다. 자연스러운 크리미함과 치자꽃 향이 일품입니다.",
        specs: {
          "spec-1-1": { name: "금박 트래블 파우치 (10입)", desc: "비즈니스 출장 및 일상 음용에 적합한 고급 파우치" },
          "spec-1-2": { name: "영국 월넛 수제 원목 선물함 (20입)", desc: "황동 봉인이 더해진 짜맞춤 월넛 원목함, 품격 있는 선물" },
          "spec-1-3": { name: "프라이빗 밀봉 골드 캐니스터 (75g 잎차)", desc: "빛을 완벽히 차단하는 이중 밀봉 컬렉터 틴" }
        }
      },
      "tea-2": {
        name: "르웨탄 로열 루비 18호 시가 우드박스 티백",
        badge: "영국 여왕 국빈 만찬 선정",
        notes: ["천연 시나몬 향", "야생 민트 청량감", "블랙 체리 꿀", "맥아 단맛"],
        desc: "대만 야생 차나무 품종으로 육성된 명차입니다. 매혹적인 천연 시나몬과 민트 향, 루비빛 수색을 아로마틱 시더우드 시가 박스에 담았습니다.",
        specs: {
          "spec-2-1": { name: "금박 트래블 파우치 (10입)", desc: "비즈니스 출장 및 일상 음용에 적합한 고급 파우치" },
          "spec-2-2": { name: "스페인 시더우드 시가 박스 (20입)", desc: "습도 조절과 방습 기능을 갖춘 천연 삼나무 케이스" },
          "spec-2-3": { name: "마이크로랏 전엽 골드 캐니스터 (75g)", desc: "열 번 이상 우려내도 깊은 기품이 유지되는 수제 원엽" }
        }
      },
      "tea-3": {
        name: "1988년 운남 이우 고수 보이차 38년 건창 숙차",
        badge: "38년 건창 빈티지",
        notes: ["묵은 인삼향", "장목 침향", "잘 익은 대추 단향", "진한 호박빛"],
        desc: "가문의 건창에서 40년 가까이 숙성된 고수 보이차입니다. 떫은맛은 사라지고 인삼과 장목 향, 부드러운 목넘김만 남아 몸과 마음을 따뜻하게 감싸줍니다.",
        specs: {
          "spec-3-1": { name: "금박 트래블 파우치 (10입)", desc: "비즈니스 출장 및 일상 음용에 적합한 고급 파우치" },
          "spec-3-2": { name: "백년 오크 2단 컬렉션 박스 (20입)", desc: "실크 안감으로 마감한 호화로운 2단 원목함" },
          "spec-3-3": { name: "1988 수제 금박 차벽돌 (100g 소장용)", desc: "자사 도자기 차통과 전용 차도구가 포함된 희귀 원차" }
        }
      },
      "tea-4": {
        name: "신주 베이푸 동방미인 백호우롱 골드 티백",
        badge: "일심일엽 수확",
        notes: ["완숙 리치 꿀향", "머스캣 포도향", "호박 오렌지 빛", "은빛 솜털"],
        desc: "작은 초록매미가 품어낸 천연 과실 꿀향과 은빛 백호가 가득한 명차입니다. 귀부 와인처럼 달콤하고 매혹적인 향을 실크 티백으로 즐겨보세요.",
        specs: {
          "spec-4-1": { name: "금박 트래블 파우치 (10입)", desc: "비즈니스 출장 및 일상 음용에 적합한 고급 파우치" },
          "spec-4-2": { name: "금박 월넛 기프트 박스 (20입)", desc: "우아한 품격이 담긴 수공예 월넛 선물함" },
          "spec-4-3": { name: "수공예 자색 동 밀봉 차통 (50g 특등품)", desc: "백호의 섬세함을 보존하는 일본 장인 수제 동관" }
        }
      }
    }
  },

  "fr": {
    values: [
      { title: "Micro-Lots Rares de Collection", desc: "Sélectionnés directement auprès de micro-domaines représentant moins de 0,1 % des récoltes mondiales." },
      { title: "L'Esthétique du Temps Lent", desc: "Extraction à froid de 72 heures et affinage en fûts de chêne bordelais pour sculpter des arômes d'exception." },
      { title: "Prestige et Confidentialité", desc: "Nombre de convives strictement limité chaque jour, service sur mesure et salons privés insonorisés." }
    ],
    brewingMethods: {
      "siphon-gold": {
        name: "Extraction Siphon Or 24 Carats",
        tag: "Pureté Absolue · Bouquet Floral",
        desc: "Filtre français sur mesure plaqué or 24 carats et verrerie en cristal. Le chauffage halogène précis à 0,5°C révèle la fleur de jasmin et le miel de bergamote avec une texture soyeuse.",
        parameters: "Temp 91,5°C ｜ Inf. 75s ｜ Ratio 1:14,5"
      },
      "cold-drip": {
        name: "Goutte-à-Goutte Cristal de Kyoto 72h",
        tag: "Corps de Cognac · Affiné",
        desc: "Tours en cristal soufflé distillant une eau pure des Alpes toutes les 4,5 secondes, suivies de 72 heures de maturation à 4°C en fûts de Xérès français.",
        parameters: "4,5s/goutte ｜ Maturation 4°C ｜ Cycle 72h"
      },
      "vintage-lever": {
        name: "Espresso Levier d'Époque 1961",
        tag: "Crema Ambrée · Velours",
        desc: "Machine italienne authentique à double piston manuel de 1961. La sensibilité du barista façonne une crema dorée de 8 mm aux notes de truffe noire et de cèdre.",
        parameters: "Pré-inf. 12s ｜ Pic 9,5 bar ｜ Volume 32ml"
      },
      "barrel-roast": {
        name: "Torréfaction au Binchotan après Fût de Bordeaux",
        tag: "Terroir · Feu de Charbon",
        desc: "Les grains verts reposent 45 jours en barriques de Bordeaux Grand Cru avant une lente torréfaction au charbon blanc Binchotan en tambour d'argile violette.",
        parameters: "Fût 45 jours ｜ Charbon Binchotan ｜ Clair-Moyen / Foncé"
      }
    },
    interiorSpaces: {
      "oak-library": {
        title: "La Bibliothèque en Chêne Centenaire",
        desc: "Boiseries sculptées en noyer abritant des manuscrits botaniques du XVIIIe siècle, accompagnées de fauteuils Chesterfield en cuir patiné pour une lecture paisible.",
        highlight: "Lampes en laiton tamisées ｜ Tapis acoustiques en laine"
      },
      "marble-bar": {
        title: "Le Comptoir en Marbre Nero Marquina",
        desc: "Taillé dans un bloc massif de marbre noir espagnol Nero Marquina veiné de blanc, équipé d'ustensiles en laiton brossé pour un service privé en tête-à-tête.",
        highlight: "Comptoir Sommelier 1-à-1 ｜ Filtration d'eau allemande"
      },
      "conservatory": {
        title: "La Verrière Privée du Jardin",
        desc: "Hautes baies en fer forgé ouvrant sur des pins centenaires et jardins de mousse. La lumière naturelle caresse les tables en travertin pour un après-midi apaisant.",
        highlight: "Lumière naturelle ｜ Bassin silencieux ｜ Jardin zen quatre saisons"
      },
      "reserve-salon": {
        title: "Le Salon Souverain Privé",
        desc: "Conçu pour les dirigeants et collectionneurs, doté d'une entrée secrète, d'une ventilation suisse de qualité médicale, d'un vestiaire privé et d'une sonnette de majordome.",
        highlight: "Double isolation acoustique ｜ Couloir majordome ｜ Réservation 7 jours"
      }
    },
    menuItems: {
      "item-1": {
        name: "Panama Hacienda La Esmeralda Geisha",
        badge: "Icône de la Maison",
        origin: "Boquete, Jaramillo, Panama (1 800m)",
        process: "Naturel Anaérobie Lent à Basse Temp.",
        notes: ["Jasmin Blanc", "Bergamote", "Pêche Blanche Mûre", "Nectar de Litchi"],
        desc: "Le joyau légendaire des cafés d'exception. Extrait au siphon or 24K pour un toucher de velours où éclatent jasmin, bergamote et douceur de thé Oolong."
      },
      "item-2": {
        name: "Jamaïque Blue Mountain Millésime 1920",
        badge: "Fournisseur Royal",
        origin: "Blue Mountains, Jamaïque (1 500m)",
        process: "Lavé à l'Eau de Source Pure",
        notes: ["Noisette Grillée", "Chocolat Noir", "Crème Douce", "Finale Herbacée"],
        desc: "Prisé par la couronne britannique depuis près d'un siècle. Équilibre parfait et richesse de ganache à la noisette pour les amateurs de classicisme."
      },
      "item-3": {
        name: "Yémen Mokha Mattari Terrasses Millénaires",
        badge: "Fossile Vivant",
        origin: "Hauts Plateaux de Bani Matar, Yémen (2 200m)",
        process: "Séché au Soleil sur Toits en Terre",
        notes: ["Cannelle & Cardamome", "Figue Noire", "Miel Sauvage", "Bois d'Agar"],
        desc: "Cultivé sur des terrasses vertigineuses dominant la mer Rouge. Épices orientales mystérieuses, figue confite et une finale envoûtante de bois d'agar."
      },
      "item-4": {
        name: "Sumatra Mandheling Affiné 5 Ans en Cèdre",
        badge: "Profondeur de Cave",
        origin: "Lac Toba, Lintong, Indonésie (1 600m)",
        process: "Décortiqué Humide + 5 Ans en Fût",
        notes: ["Boîte à Cigares", "Cacao Noir 75%", "Réglisse Douce", "Sucre Muscovado"],
        desc: "Cinq années d'affinage transforment l'acidité en sirop de sucre brun et notes de cèdre. Réconfortant tel un très vieux cognac."
      },
      "item-5": {
        name: "Opéra Or 24K & Truffe Noire du Périgord",
        badge: "Chef-d'Œuvre du Chef",
        origin: "Valrhona 72% ｜ Truffe Noire du Périgord",
        process: "12 Couches Pressées à la Main",
        notes: ["Truffe Noire", "Sirop d'Espresso", "Ganache Soyeuse", "Biscuit Joconde"],
        desc: "Un hommage parisien absolu : ganache noire infusée à la truffe du Périgord, biscuit amande imbibé d'espresso et feuille d'or comestible 24 carats."
      },
      "item-6": {
        name: "Mille-Feuille à la Vanille de Tahiti",
        badge: "Monté à la Minute",
        origin: "Beurre AOP d'Isigny ｜ Vanille de Tahiti",
        process: "Feuilletage Inversé à 72 Plis",
        notes: ["Blé Caramélisé", "Vanille Florale", "Chantilly Légère", "Caramel Breton"],
        desc: "Monté uniquement à la commande pour préserver un croustillant parfait. Crème diplomate parsemée de grains de vanille de Tahiti."
      },
      "item-7": {
        name: "Saint-Honoré aux Marrons Fumés",
        badge: "Classique de Palais",
        origin: "Crème de Marrons Sabaton ｜ Vanille Bourbon",
        process: "Caramel Ambré ｜ Fumage au Cerisier",
        notes: ["Marron Fumé", "Caramel Croquant", "Chantilly Vanille", "Pâte à Choux"],
        desc: "Couronne feuilletée garnie de choux glacés au caramel ambré, fourrés d'une crème de marrons fumée à froid au bois de cerisier."
      },
      "item-8": {
        name: "Tartelette aux Figues Pochées au Pinot Noir",
        badge: "Élégance Crépusculaire",
        origin: "Bourgogne Grand Cru ｜ Figues Noires",
        process: "Pochage Doux 24h aux Épices",
        notes: ["Pinot Noir", "Miel de Figue", "Amande de Sicile", "Sablé Doré"],
        desc: "Figues noires méditerranéennes pochées dans un grand cru de Bourgogne aux épices douces sur une crème d'amandes siciliennes."
      },
      "item-seasonal-1": {
        name: "[Solstice d'Hiver] Geisha Fût Unique Bourbon 1998",
        badge: "Édition Hiver · 10 Tasses/Jour",
        origin: "Fût de Bourbon 25 Ans ｜ Geisha Panama",
        process: "Maturation en Fût Unique",
        notes: ["Chêne Fumé", "Confiture Cerise Noire", "Vanille Grillée", "Paillettes d'Or"],
        desc: "Notre création hivernale ultime. Sans alcool, ce Geisha vieilli en fût de Bourbon 1998 révèle des notes enivrantes de chêne fumé, caramel et cerise noire, sublimées d'or suisse."
      },
      "item-seasonal-2": {
        name: "[Solstice d'Hiver] Ganache Royale Truffe Blanche d'Alba",
        badge: "Édition Hiver · Râpée à Table",
        origin: "Truffe Blanche d'Alba ｜ Cacao Sauvage 68%",
        process: "Émulsion Douce à Basse Température",
        notes: ["Truffe Blanche", "Cacao Sauvage", "Caramel Salé", "Flocons d'Or"],
        desc: "Acheminée du Piémont chaque semaine. La truffe blanche d'Alba fraîche est râpée devant vous sur une ganache fondante de cacao sauvage de Bolivie."
      }
    },
    teaProducts: {
      "tea-1": {
        name: "Oolong Jin Xuan d'Alishan en Sachets de Soie",
        badge: "Reine des Montagnes · Soie",
        notes: ["Brume d'Altitude", "Douceur Lactée", "Fleur de Gardénia", "Miel Persistant"],
        desc: "Récolté sur des théiers centenaires d'Alishan à 1 650 m et scellé dans de la soie japonaise biodégradable, dévoilant des notes lactées et de gardénia.",
        specs: {
          "spec-1-1": { name: "Pochette Voyage Dorée (10 Sachets)", desc: "Étui élégant pour vos déplacements" },
          "spec-1-2": { name: "Coffret Noyer Anglais (20 Sachets)", desc: "Coffret assemblé à queue d'aronde avec sceau en laiton" },
          "spec-1-3": { name: "Boîte Or Hermétique (75g Feuilles)", desc: "Double couvercle opaque pour collectionneurs" }
        }
      },
      "tea-2": {
        name: "Thé Noir Royal Rubis N° 18 Coffret Cigare",
        badge: "Dîner d'État Royal",
        notes: ["Cannelle Naturelle", "Menthe Sauvage", "Cerise Noire", "Malt Doux"],
        desc: "Issu de théiers sauvages de Sun Moon Lake, offrant une liqueur rubis aux arômes surprenants de cannelle et de menthe fraîche dans un coffret en cèdre.",
        specs: {
          "spec-2-1": { name: "Pochette Voyage Dorée (10 Sachets)", desc: "Étui élégant pour vos déplacements" },
          "spec-2-2": { name: "Boîte à Cigares en Cèdre (20 Sachets)", desc: "Bois de cèdre espagnol régulant l'humidité" },
          "spec-2-3": { name: "Boîte Or Feuilles Entières (75g)", desc: "Feuilles roulées à la main pour plus de dix infusions" }
        }
      },
      "tea-3": {
        name: "Pu'erh Millésime 1988 Montagne Ancienne de Yiwu",
        badge: "Cave Sèche 38 Ans",
        notes: ["Ginseng Affiné", "Bois de Camphre", "Jujube Confite", "Liqueur Ambrée"],
        desc: "Vieilli près de quarante ans dans notre cave familiale. Toute astringence a disparu au profit d'une rondeur soyeuse de ginseng et de bois de camphre.",
        specs: {
          "spec-3-1": { name: "Pochette Voyage Dorée (10 Sachets)", desc: "Étui élégant pour vos déplacements" },
          "spec-3-2": { name: "Coffret Chêne Double Niveau (20 Sachets)", desc: "Écrin en chêne centenaire doublé de soie" },
          "spec-3-3": { name: "Brique Originale 1988 (100g Collection)", desc: "Livrée avec pot en argile Zisha et poinçon à thé" }
        }
      },
      "tea-4": {
        name: "Beauté Orientale Bourgeons Argentés de Beipu",
        badge: "Cueillette Manuelle",
        notes: ["Miel de Litchi", "Muscat", "Ambre Doré", "Duvet Blanc"],
        desc: "Célébré pour ses reflets ambrés et son bouquet naturel de litchi confit évoquant un grand Sauternes, enveloppé en sachets de soie fine.",
        specs: {
          "spec-4-1": { name: "Pochette Voyage Dorée (10 Sachets)", desc: "Étui élégant pour vos déplacements" },
          "spec-4-2": { name: "Coffret Noyer Doré à l'Or (20 Sachets)", desc: "Coffret cadeau prestigieux en noyer massif" },
          "spec-4-3": { name: "Boîte en Cuivre Martelé (50g Grand Prix)", desc: "Boîte japonaise en cuivre préservant les bourgeons" }
        }
      }
    }
  },

  "es": {
    values: [
      { title: "Tesoros de Microlotes Raros", desc: "Seleccionados personalmente en microfincas que representan menos del 0,1 % de la cosecha mundial." },
      { title: "Estética del Tiempo Lento", desc: "Extracción en frío de 72 horas y crianza en roble de Burdeos para esculpir el culmen del sabor." },
      { title: "Prestigio y Privacidad Absoluta", desc: "Aforo diario estrictamente limitado con servicio de sumiller y salones privados insonorizados." }
    ],
    brewingMethods: {
      "siphon-gold": {
        name: "Extracción en Sifón de Oro 24K",
        tag: "Pureza Extrema · Aroma Floral",
        desc: "Microfiltro francés bañado en oro de 24K y cristal resistente. Calentamiento halógeno preciso a 0,5°C para revelar jazmín y miel de bergamota con textura sedosa.",
        parameters: "Temp 91,5°C ｜ Extracción 75s ｜ Ratio 1:14,5"
      },
      "cold-drip": {
        name: "Goteo Lento Cristal de Kioto 72h",
        tag: "Cuerpo de Coñac · Crianza",
        desc: "Torres de cristal soplado gotean agua glaciar alpina cada 4,5 segundos, seguido de 72 horas de fermentación a 4°C en barricas francesas de Jerez.",
        parameters: "4,5s/gota ｜ Crianza 4°C ｜ Ciclo 72h"
      },
      "vintage-lever": {
        name: "Espresso de Palanca Clásica 1961",
        tag: "Crema Ámbar · Terciopelo",
        desc: "Auténtica máquina italiana manual de doble pistón de 1961. El pulso del maestro extrae una crema dorada de 8 mm con notas de trufa negra y cedro.",
        parameters: "Preinfusión 12s ｜ Pico 9,5 bar ｜ 32ml"
      },
      "barrel-roast": {
        name: "Tueste al Binchotan tras Roble de Burdeos",
        tag: "Terruño · Fuego de Carbón",
        desc: "El grano verde reposa 45 días en barricas Grand Cru de Burdeos antes de tostarse lentamente sobre carbón japonés Kishu Binchotan en tambor de arcilla.",
        parameters: "Barrica 45 días ｜ Carbón Binchotan ｜ Claro-Medio / Oscuro"
      }
    },
    interiorSpaces: {
      "oak-library": {
        title: "Biblioteca Centenaria de Roble Inglés",
        desc: "Estanterías de nogal tallado con manuscritos botánicos del siglo XVIII, junto a sillones Chesterfield de cuero envejecido para una lectura serena.",
        highlight: "Lámparas de latón cálido ｜ Alfombras acústicas de lana"
      },
      "marble-bar": {
        title: "Barra de Mármol Nero Marquina",
        desc: "Esculpida en una sola pieza de mármol negro español Nero Marquina con vetas blancas, equipada con utensilios de latón cepillado para una cata personalizada.",
        highlight: "Barra Sumiller 1 a 1 ｜ Sistema alemán de purificación"
      },
      "conservatory": {
        title: "Invernadero Privado del Jardín",
        desc: "Ventanales antiguos de hierro forjado abiertos a pinos centenarios y jardines de musgo. La luz natural acaricia las mesas de travertino por la tarde.",
        highlight: "Luz natural ｜ Fuente silenciosa ｜ Jardín zen cuatro estaciones"
      },
      "reserve-salon": {
        title: "Salón Soberano Privado",
        desc: "Diseñado para líderes y coleccionistas, con entrada secreta privada, ventilación suiza de grado médico, baño exclusivo y timbre de mayordomo.",
        highlight: "Doble aislamiento acústico ｜ Pasillo privado ｜ Reserva con 7 días"
      }
    },
    menuItems: {
      "item-1": {
        name: "Panamá Hacienda La Esmeralda Geisha",
        badge: "Emblema de la Casa",
        origin: "Boquete, Jaramillo, Panamá (1.800m)",
        process: "Natural Anaeróbico Lento",
        notes: ["Jazmín Blanco", "Bergamota", "Melocotón Blanco", "Néctar de Lichi"],
        desc: "La joya legendaria del café de especialidad. Extraído en sifón de oro de 24K para lograr una suavidad etérea con jazmín, bergamota y dulzor persistente."
      },
      "item-2": {
        name: "Jamaica Blue Mountain Reserva 1920",
        badge: "Designación Real",
        origin: "Blue Mountains, Jamaica (1.500m)",
        process: "Lavado en Manantial de Montaña",
        notes: ["Avellana Tostada", "Chocolate Negro", "Crema Dulce", "Final Herbal"],
        desc: "Venerado por la realeza británica durante casi un siglo. Armonía impecable y riqueza de ganache de avellana para los amantes de lo clásico."
      },
      "item-3": {
        name: "Yemen Mokha Mattari Terrazas Milenarias",
        badge: "Reliquia Viviente",
        origin: "Tierras Altas de Bani Matar, Yemen (2.200m)",
        process: "Secado Tradicional al Sol",
        notes: ["Canela y Cardamomo", "Higo Negro", "Miel Silvestre", "Madera de Agar"],
        desc: "Cultivado en terrazas escarpadas junto al Mar Rojo. Especias exóticas, higo maduro y un místico final de madera de agar al enfriarse."
      },
      "item-4": {
        name: "Sumatra Mandheling Añejado 5 Años en Cedro",
        badge: "Profundidad de Bodega",
        origin: "Lago Toba, Lintong, Indonesia (1.600m)",
        process: "Beneficio Húmedo + 5 Años en Barrica",
        notes: ["Caja de Puros en Cedro", "Cacao Negro 75%", "Regaliz Dulce", "Azúcar Mascabado"],
        desc: "Cinco años de bodega transforman la acidez en caramelo oscuro y notas de cedro. Reconfortante como un coñac añejo."
      },
      "item-5": {
        name: "Ópera Oro 24K y Trufa Negra del Périgord",
        badge: "Obra Maestra del Chef",
        origin: "Valrhona 72% ｜ Trufa Negra del Périgord",
        process: "12 Capas Prensadas a Mano",
        notes: ["Trufa Negra", "Sirope de Espresso", "Ganache Sedoso", "Bizcocho de Almendra"],
        desc: "Homenaje a la alta pastelería parisina: ganache negro infusionado con trufa negra, bizcocho de almendra con espresso y lámina de oro de 24 quilates."
      },
      "item-6": {
        name: "Milhojas de Vainilla de Tahití",
        badge: "Armado al Momento",
        origin: "Mantequilla AOP Isigny ｜ Vainilla de Tahití",
        process: "Hojaldre Invertido de 72 Pliegues",
        notes: ["Trigo Caramelizado", "Vainilla Floral", "Chantilly Ligera", "Caramelo"],
        desc: "Armado únicamente al ordenar para mantener su crujido perfecto. Crema diplomática repleta de semillas aromáticas de vainilla de Tahití."
      },
      "item-7": {
        name: "Saint-Honoré de Castaña Ahumada",
        badge: "Clásico Palaciego",
        origin: "Castaña Francesa Sabaton ｜ Vainilla",
        process: "Glaseado de Caramelo ｜ Humo de Cerezo",
        notes: ["Castaña Ahumada", "Caramelo Crujiente", "Chantilly", "Pasta Choux"],
        desc: "Corona hojaldrada con profiteroles bañados en caramelo ámbar, rellenos de crema de castaña ahumada en frío con madera de cerezo."
      },
      "item-8": {
        name: "Tarta de Higos al Pinot Noir de Borgoña",
        badge: "Elegancia Nocturna",
        origin: "Borgoña Grand Cru ｜ Higos Negros",
        process: "Pochado Lento 24h con Especias",
        notes: ["Pinot Noir", "Miel de Higo", "Almendra Siciliana", "Sablé Dorado"],
        desc: "Higos negros mediterráneos pochados lentamente en vino Pinot Noir de Borgoña con clavo y piel de naranja sobre crema de almendras."
      },
      "item-seasonal-1": {
        name: "[Solsticio] Geisha en Barrica Única de Bourbon 1998",
        badge: "Edición Invierno · 10 Tazas/Día",
        origin: "Barrica Bourbon 25 Años ｜ Geisha Panamá",
        process: "Crianza en Barrica Única",
        notes: ["Roble Ahumado", "Mermelada Cereza Negra", "Vainilla Tostada", "Oro Comestible"],
        desc: "Nuestra cumbre invernal. Sin alcohol, este Geisha reposado en barrica de Bourbon de 1998 atesora aromas de roble ahumado, caramelo tostado y cereza negra, coronado con escamas de oro suizo."
      },
      "item-seasonal-2": {
        name: "[Solsticio] Ganache Real de Trufa Blanca de Alba",
        badge: "Edición Invierno · Rallada en Mesa",
        origin: "Trufa Blanca de Alba ｜ Cacao Silvestre 68%",
        process: "Emulsión Artesanal en Frío",
        notes: ["Trufa Blanca", "Cacao Silvestre", "Caramelo Salado", "Copos de Oro"],
        desc: "Traída semanalmente por avión desde el Piamonte, Italia. Rallada al instante ante el huésped sobre suave ganache de cacao silvestre boliviano."
      }
    },
    teaProducts: {
      "tea-1": {
        name: "Oolong Jin Xuan de Alishan en Bolsitas de Seda",
        badge: "Reina de Alta Montaña · Seda",
        notes: ["Niebla Alpina", "Crema Dulce Natural", "Flor de Gardenia", "Miel Duradera"],
        desc: "Cosechado de árboles centenarios en Alishan a 1.650 m y sellado en seda japonesa biodegradable, liberando suavidad láctea natural y gardenia.",
        specs: {
          "spec-1-1": { name: "Estuche de Viaje Dorado (10 Bolsitas)", desc: "Empaque refinado para viajes ejecutivos" },
          "spec-1-2": { name: "Caja de Nogal Inglés (20 Bolsitas)", desc: "Cofre artesanal en madera de nogal con sello de latón" },
          "spec-1-3": { name: "Lata Dorada Hermética (75g Hoja Suelta)", desc: "Lata coleccionista de doble cierre opaco" }
        }
      },
      "tea-2": {
        name: "Té Negro Real Rubí N.º 18 Caja de Puros",
        badge: "Banquete Real",
        notes: ["Canela Natural", "Menta Silvestre", "Cereza Negra", "Malta Dulce"],
        desc: "Nacido de té silvestre taiwanés, deslumbra por sus notas naturales de canela y menta en un licor color rubí, presentado en caja de cedro tipo puro.",
        specs: {
          "spec-2-1": { name: "Estuche de Viaje Dorado (10 Bolsitas)", desc: "Empaque refinado para viajes ejecutivos" },
          "spec-2-2": { name: "Caja de Cedro para Puros (20 Bolsitas)", desc: "Madera de cedro español reguladora de humedad" },
          "spec-2-3": { name: "Lata Dorada Hoja Entera (75g)", desc: "Hojas enrolladas a mano para más de diez infusiones" }
        }
      },
      "tea-3": {
        name: "Pu'erh Añejo 1988 Montaña Antigua de Yiwu",
        badge: "38 Años en Bodega Seca",
        notes: ["Ginseng Añejo", "Madera de Alcanfor", "Azufaifo Dulce", "Caldo Ámbar"],
        desc: "Envejecido casi cuatro décadas en nuestra cava familiar. Sin astringencia, ofrece una textura sedosa con notas cálidas de ginseng y alcanfor.",
        specs: {
          "spec-3-1": { name: "Estuche de Viaje Dorado (10 Bolsitas)", desc: "Empaque refinado para viajes ejecutivos" },
          "spec-3-2": { name: "Cofre de Roble Dos Niveles (20 Bolsitas)", desc: "Caja de roble centenario forrada en seda" },
          "spec-3-3": { name: "Ladrillo Original 1988 (100g Colección)", desc: "Incluye tarro de arcilla Zisha y punzón de té" }
        }
      },
      "tea-4": {
        name: "Belleza Oriental Brotes Plateados de Beipu",
        badge: "Cosecha Manual",
        notes: ["Miel de Lichi", "Uva Moscatel", "Ámbar Dorado", "Brotes Plateados"],
        desc: "Célebre por su néctar natural de lichi maduro similar a un gran vino Sauternes, delicadamente envuelto en bolsitas de seda pura.",
        specs: {
          "spec-4-1": { name: "Estuche de Viaje Dorado (10 Bolsitas)", desc: "Empaque refinado para viajes ejecutivos" },
          "spec-4-2": { name: "Caja de Nogal Grabada en Oro (20 Bolsitas)", desc: "Estuche de regalo en madera maciza de nogal" },
          "spec-4-3": { name: "Lata de Cobre Martillado (50g Gran Premio)", desc: "Lata japonesa de cobre para preservar los brotes" }
        }
      }
    }
  }
};

// 全域語系管理器
const I18nManager = {
  LANG_STORAGE_KEY: "LHERITAGE_LANG_V1",
  currentLang: "zh-TW",

  init() {
    try {
      const saved = localStorage.getItem(this.LANG_STORAGE_KEY);
      if (saved && I18N_UI[saved]) {
        this.currentLang = saved;
      }
    } catch (e) {}
    return this.currentLang;
  },

  setLanguage(langCode) {
    if (!I18N_UI[langCode]) return;
    this.currentLang = langCode;
    try {
      localStorage.setItem(this.LANG_STORAGE_KEY, langCode);
    } catch (e) {}
    this.applyStaticTranslations();
    window.dispatchEvent(new CustomEvent("lheritage_lang_changed", { detail: langCode }));
  },

  t(key) {
    const dict = I18N_UI[this.currentLang] || I18N_UI["zh-TW"];
    return dict[key] !== undefined ? dict[key] : (I18N_UI["zh-TW"][key] || key);
  },

  // 取得動態項目（菜單、空間、茶包、工藝）之翻譯後版本
  // 若使用者於後台修改過內容（與預設 zh-TW 不一致），優先保留使用者的自訂修改！
  translateItem(section, item, defaultItem) {
    if (this.currentLang === "zh-TW") return item;
    const langData = I18N_DATA[this.currentLang];
    if (!langData || !langData[section]) return item;

    const translated = langData[section][item.id];
    if (!translated) return item;

    const result = { ...item };

    if (section === "menuItems") {
      if (!defaultItem || item.name === defaultItem.name) result.name = translated.name || item.name;
      if (!defaultItem || item.badge === defaultItem.badge) result.badge = translated.badge || item.badge;
      if (!defaultItem || item.origin === defaultItem.origin) result.origin = translated.origin || item.origin;
      if (!defaultItem || item.process === defaultItem.process) result.process = translated.process || item.process;
      if (!defaultItem || item.desc === defaultItem.desc) result.desc = translated.desc || item.desc;
      if (!defaultItem || JSON.stringify(item.notes) === JSON.stringify(defaultItem.notes)) {
        result.notes = translated.notes || item.notes;
      }
    } else if (section === "interiorSpaces") {
      if (!defaultItem || item.title === defaultItem.title) result.title = translated.title || item.title;
      if (!defaultItem || item.desc === defaultItem.desc) result.desc = translated.desc || item.desc;
      if (!defaultItem || item.highlight === defaultItem.highlight) result.highlight = translated.highlight || item.highlight;
    } else if (section === "brewingMethods") {
      result.name = translated.name || item.name;
      result.tag = translated.tag || item.tag;
      result.desc = translated.desc || item.desc;
      result.parameters = translated.parameters || item.parameters;
    } else if (section === "teaProducts") {
      result.name = translated.name || item.name;
      result.badge = translated.badge || item.badge;
      result.notes = translated.notes || item.notes;
      result.desc = translated.desc || item.desc;
      if (translated.specs && item.specs) {
        result.specs = item.specs.map(s => {
          const ts = translated.specs[s.id];
          return ts ? { ...s, name: ts.name || s.name, desc: ts.desc || s.desc } : s;
        });
      }
    }

    return result;
  },

  translatePhilosophyValues(values) {
    if (this.currentLang === "zh-TW") return values;
    const langData = I18N_DATA[this.currentLang];
    if (!langData || !langData.values) return values;
    return values.map((v, idx) => ({
      ...v,
      title: (langData.values[idx] && langData.values[idx].title) || v.title,
      desc: (langData.values[idx] && langData.values[idx].desc) || v.desc
    }));
  },

  applyStaticTranslations() {
    const htmlLangMap = {
      "zh-TW": "zh-Hant-TW",
      "en": "en",
      "ja": "ja",
      "ko": "ko",
      "fr": "fr",
      "es": "es"
    };
    document.documentElement.lang = htmlLangMap[this.currentLang] || "zh-Hant-TW";
    document.title = this.t("pageTitle");

    // 1. 純文字節點
    document.querySelectorAll("[data-i18n]").forEach(el => {
      const key = el.getAttribute("data-i18n");
      const val = this.t(key);
      if (val !== undefined) el.textContent = val;
    });

    // 2. HTML 節點（如帶 <br> 的段落）
    document.querySelectorAll("[data-i18n-html]").forEach(el => {
      const key = el.getAttribute("data-i18n-html");
      const val = this.t(key);
      if (val !== undefined) el.innerHTML = val;
    });

    // 3. Placeholder
    document.querySelectorAll("[data-i18n-placeholder]").forEach(el => {
      const key = el.getAttribute("data-i18n-placeholder");
      const val = this.t(key);
      if (val !== undefined) el.setAttribute("placeholder", val);
    });

    // 4. Title 提示屬性
    document.querySelectorAll("[data-i18n-title]").forEach(el => {
      const key = el.getAttribute("data-i18n-title");
      const val = this.t(key);
      if (val !== undefined) el.setAttribute("title", val);
    });

    // 5. 更新導航列語言切換按鈕顯示
    const langObj = SUPPORTED_LANGUAGES.find(l => l.code === this.currentLang) || SUPPORTED_LANGUAGES[0];
    const currentLangLabel = document.getElementById("currentLangShort");
    if (currentLangLabel) currentLangLabel.textContent = langObj.short;

    document.querySelectorAll(".lang-option-btn").forEach(btn => {
      btn.classList.toggle("active", btn.dataset.lang === this.currentLang);
    });
  }
};


// ================= VIP預約邀請函六語系擴充字典 =================
const I18N_EXTRA_UI = {
  "zh-TW": {
    invPretitle: "INVITATION OFFICIELLE ｜ L'HÉRITAGE PRIVATE SALON",
    invBadgeStatus: "席位預約成功 · 專屬管家已立案",
    invTitle: "尊榮私人沙龍邀請函",
    invGreetingPre: "敬邀 ",
    invGreetingPost: " 閣下 蒞臨鑑賞",
    invNoLabel: "邀請函編號",
    invGuestLabel: "受邀貴賓",
    invPhoneLabel: "聯絡專線",
    invSalonLabel: "預約沙龍空間",
    invDateLabel: "蒞臨日期",
    invTimeLabel: "鑑賞時段",
    invGuestsLabel: "貴賓人數",
    invGuestsUnit: " 位貴賓",
    invAddrLabel: "私邸地址",
    invAddrVal: "台北市大安區青田街私邸 18 號",
    invNotesLabel: "專屬品味備註",
    invNotesNone: "將由首席侍豆師現場依您的心境客製推薦",
    invQuote: "「在時光靜謐的角落，我們已備妥溫熱瓷盞與老橡木微光，靜候您的光臨。」",
    invButlerSign: "L'HÉRITAGE 首席侍豆管家 謹啟",
    invPrintBtn: "🖨 列印 / 珍藏邀請函 (PDF)",
    invCloseBtn: "欣然收下邀請函"
  },
  "en": {
    invPretitle: "INVITATION OFFICIELLE ｜ L'HÉRITAGE PRIVATE SALON",
    invBadgeStatus: "Reservation Received · Concierge Registered",
    invTitle: "Private Salon Official Invitation",
    invGreetingPre: "Cordially Inviting ",
    invGreetingPost: "",
    invNoLabel: "Invitation No.",
    invGuestLabel: "Honored Guest",
    invPhoneLabel: "Telephone",
    invSalonLabel: "Private Salon",
    invDateLabel: "Reserved Date",
    invTimeLabel: "Seating Hour",
    invGuestsLabel: "Party Size",
    invGuestsUnit: " Guest(s)",
    invAddrLabel: "Salon Residence",
    invAddrVal: "No. 18, Qingtian St., Da'an Dist., Taipei",
    invNotesLabel: "Bespoke Requests",
    invNotesNone: "Curated tableside by our head coffee sommelier",
    invQuote: "“Behind aged pines and warm brass light, your porcelain cup awaits in unhurried stillness.”",
    invButlerSign: "Respectfully, Head Sommelier & Concierge of L'HÉRITAGE",
    invPrintBtn: "🖨 Print / Save Invitation (PDF)",
    invCloseBtn: "Accept Invitation"
  },
  "ja": {
    invPretitle: "INVITATION OFFICIELLE ｜ L'HÉRITAGE PRIVATE SALON",
    invBadgeStatus: "ご予約承り完了・コンシェルジュ登録済",
    invTitle: "プライベートサロン ご招待状",
    invGreetingPre: "",
    invGreetingPost: " 様を謹んでご招待申し上げます",
    invNoLabel: "ご招待番号",
    invGuestLabel: "ご招待客名",
    invPhoneLabel: "ご連絡先",
    invSalonLabel: "ご予約空間",
    invDateLabel: "ご来店日",
    invTimeLabel: "時間帯",
    invGuestsLabel: "ご人数",
    invGuestsUnit: " 名様",
    invAddrLabel: "私邸所在地",
    invAddrVal: "台北市大安区青田街私邸18号",
    invNotesLabel: "特別なご要望",
    invNotesNone: "当日、専属ソムリエがお客様のお好みに合わせてご提案いたします",
    invQuote: "「静謐な時の片隅で、温かな磁器と古木の柔らかな光をご用意してお待ちしております。」",
    invButlerSign: "L'HÉRITAGE 首席コンシェルジュ 拝",
    invPrintBtn: "🖨 招待状を印刷 / PDF保存",
    invCloseBtn: "招待状を受け取る"
  },
  "ko": {
    invPretitle: "INVITATION OFFICIELLE ｜ L'HÉRITAGE PRIVATE SALON",
    invBadgeStatus: "프라이빗 예약 접수 완료 · 컨시어지 등록됨",
    invTitle: "프라이빗 살롱 공식 초대장",
    invGreetingPre: "존경하는 ",
    invGreetingPost: " 님을 정중히 초대합니다",
    invNoLabel: "초대장 번호",
    invGuestLabel: "초대 귀빈",
    invPhoneLabel: "연락처",
    invSalonLabel: "예약 살롱",
    invDateLabel: "방문 일자",
    invTimeLabel: "시음 시간대",
    invGuestsLabel: "방문 인원",
    invGuestsUnit: " 인",
    invAddrLabel: "저택 주소",
    invAddrVal: "타이베이시 다안구 칭톈제 프라이빗 저택 18호",
    invNotesLabel: "특별 요청 사항",
    invNotesNone: "현장에서 수석 커피 소믈리에가 취향에 맞춰 세심하게 추천해 드립니다",
    invQuote: "“고요한 시간의 모퉁이에서, 따뜻한 도자기 잔과 은은한 황동 불빛을 준비해 기다리겠습니다.”",
    invButlerSign: "L'HÉRITAGE 수석 집사 올림",
    invPrintBtn: "🖨 초대장 인쇄 / PDF 저장",
    invCloseBtn: "초대장 수락하기"
  },
  "fr": {
    invPretitle: "INVITATION OFFICIELLE ｜ L'HÉRITAGE PRIVATE SALON",
    invBadgeStatus: "Réservation Enregistrée · Conciergerie Confirmée",
    invTitle: "Invitation Officielle au Salon Privé",
    invGreetingPre: "Nous avons l'honneur d'inviter ",
    invGreetingPost: "",
    invNoLabel: "N° d'Invitation",
    invGuestLabel: "Invité(e) d'Honneur",
    invPhoneLabel: "Téléphone",
    invSalonLabel: "Salon Réservé",
    invDateLabel: "Date de Visite",
    invTimeLabel: "Créneau Horaire",
    invGuestsLabel: "Convives",
    invGuestsUnit: " Convive(s)",
    invAddrLabel: "Adresse Privée",
    invAddrVal: "N° 18, Rue Qingtian, Da'an, Taipei",
    invNotesLabel: "Demandes Particulières",
    invNotesNone: "Sélection sur mesure présentée par notre maître sommelier",
    invQuote: "« À l'abri du temps, la chaleur de notre porcelaine et la lueur du laiton vous attendent. »",
    invButlerSign: "Respectueusement, Le Majordome en Chef de L'HÉRITAGE",
    invPrintBtn: "🖨 Imprimer / Sauvegarder (PDF)",
    invCloseBtn: "Accepter l'Invitation"
  },
  "es": {
    invPretitle: "INVITATION OFFICIELLE ｜ L'HÉRITAGE PRIVATE SALON",
    invBadgeStatus: "Reserva Recibida · Registrada por Mayordomía",
    invTitle: "Invitación Oficial al Salón Privado",
    invGreetingPre: "Invitamos cordialmente a ",
    invGreetingPost: "",
    invNoLabel: "N.º de Invitación",
    invGuestLabel: "Huésped de Honor",
    invPhoneLabel: "Teléfono",
    invSalonLabel: "Salón Reservado",
    invDateLabel: "Fecha de Visita",
    invTimeLabel: "Horario",
    invGuestsLabel: "Invitados",
    invGuestsUnit: " Invitado(s)",
    invAddrLabel: "Residencia",
    invAddrVal: "N.º 18, Calle Qingtian, Da'an, Taipéi",
    invNotesLabel: "Notas Especiales",
    invNotesNone: "Cata personalizada guiada por nuestro sumiller jefe",
    invQuote: "“En un rincón sereno del tiempo, la calidez de nuestra porcelana aguarda su llegada.”",
    invButlerSign: "Atentamente, El Mayordomo Jefe de L'HÉRITAGE",
    invPrintBtn: "🖨 Imprimir / Guardar (PDF)",
    invCloseBtn: "Aceptar Invitación"
  }
};

Object.keys(I18N_EXTRA_UI).forEach(lang => {
  if (I18N_UI[lang]) {
    Object.assign(I18N_UI[lang], I18N_EXTRA_UI[lang]);
  }
});
