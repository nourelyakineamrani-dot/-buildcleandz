document.addEventListener("DOMContentLoaded", function() {

  // ===== العناصر الرئيسية =====
  const splash = document.getElementById("splash");
  const login = document.getElementById("login");
  const app = document.getElementById("app");
  
  const startBtn = document.getElementById("startBtn");
  const loginBtn = document.getElementById("loginBtn");
  
  const menuToggle = document.getElementById("menuToggle");
  const sidebar = document.getElementById("sidebar");
  const closeSidebar = document.getElementById("closeSidebar");
  
  // ===== أزرار القائمة الجانبية =====
  const homeBtn = document.getElementById("homeBtn");
  const reportBtn = document.getElementById("reportBtn");
  const truckRequestBtn = document.getElementById("truckRequestBtn");
  const myRequestsBtn = document.getElementById("myRequestsBtn");
  const availableTrucksBtn = document.getElementById("availableTrucksBtn");
  const statsBtn = document.getElementById("statsBtn");
  const rewardsBtn = document.getElementById("rewardsBtn");
  const recyclingBtn = document.getElementById("recyclingBtn");
  const logoutBtn = document.getElementById("logoutBtn");
  
  // ===== الصفحات =====
  const homePage = document.getElementById("homePage");
  const reportPage = document.getElementById("reportPage");
  const truckRequestPage = document.getElementById("truckRequestPage");
  const myRequestsPage = document.getElementById("myRequestsPage");
  const availableTrucksPage = document.getElementById("availableTrucksPage");
  const statsPage = document.getElementById("statsPage");
  const rewardsPage = document.getElementById("rewardsPage");
  const recyclingPage = document.getElementById("recyclingPage");
  
  // ===== حقول تسجيل الدخول =====
  const firstName = document.getElementById("firstName");
  const lastName = document.getElementById("lastName");
  const phone = document.getElementById("phone");
  const role = document.getElementById("role");
  const truckFields = document.getElementById("truckFields");
  const truckType = document.getElementById("truckType");
  const truckPlate = document.getElementById("truckPlate");
  
  // ===== عناصر الملف الشخصي =====
  const profileName = document.getElementById("profileName");
  const profilePhone = document.getElementById("profilePhone");
  const profileRole = document.getElementById("profileRole");
  const profileReports = document.getElementById("profileReports");
  
  // ===== عناصر الإبلاغ =====
  const imageInput = document.getElementById("imageInput");
  const imagePreview = document.getElementById("imagePreview");
  const address = document.getElementById("address");
  const quantity = document.getElementById("quantity");
  const wasteType = document.getElementById("wasteType");
  const submitReportBtn = document.getElementById("submitReportBtn");
  
  // ===== منطقة رفع الصورة =====
  const uploadArea = document.getElementById("uploadArea");
  if (uploadArea && imageInput) {
    uploadArea.addEventListener("click", function(e) {
      e.preventDefault();
      imageInput.click();
    });
  }
  
  // ===== عناصر طلب الشاحنة =====
  const requestAddress = document.getElementById("requestAddress");
  const requestWasteType = document.getElementById("requestWasteType");
  const requestQuantity = document.getElementById("requestQuantity");
  const requestTruckType = document.getElementById("requestTruckType");
  const requestDate = document.getElementById("requestDate");
  const requestTime = document.getElementById("requestTime");
  const requestNotes = document.getElementById("requestNotes");
  const submitRequestBtn = document.getElementById("submitRequestBtn");
  
  // ===== عناصر طلباتي =====
  const pendingRequests = document.getElementById("pendingRequests");
  const acceptedRequests = document.getElementById("acceptedRequests");
  const completedRequests = document.getElementById("completedRequests");
  
  // ===== عناصر الشاحنات المتاحة =====
  const filterTruckType = document.getElementById("filterTruckType");
  const availableTrucksList = document.getElementById("availableTrucksList");
  
  // ===== عناصر المكافآت =====
  const count = document.getElementById("count");
  const money = document.getElementById("money");
  const remaining = document.getElementById("remaining");
  const progressFill = document.getElementById("progressFill");
  
  // ===== عناصر الإحصائيات =====
  const totalReports = document.getElementById("totalReports");
  const totalBalance = document.getElementById("totalBalance");
  const totalTruckRequests = document.getElementById("totalTruckRequests");
  const completedRequestsCount = document.getElementById("completedRequestsCount");
  const avgQuantity = document.getElementById("avgQuantity");
  const recentReports = document.getElementById("recentReports");
  
  // ===== عناصر توزيع النفايات =====
  const concreteCount = document.getElementById("concreteCount");
  const brickCount = document.getElementById("brickCount");
  const woodCount = document.getElementById("woodCount");
  const stoneCount = document.getElementById("stoneCount");
  const concretePercent = document.getElementById("concretePercent");
  const brickPercent = document.getElementById("brickPercent");
  const woodPercent = document.getElementById("woodPercent");
  const stonePercent = document.getElementById("stonePercent");
  
  // ===== عنصر Toast =====
  const toast = document.getElementById("toast");
  
  // ===== متغيرات الدفع =====
  let selectedPaymentMethod = "cash";
  let selectedQuantityPrice = 3000;
  let selectedQuantityType = "صغير";
  
  // حقول الدفع
  const baridimobPhone = document.getElementById("baridimobPhone");
  const baridimobCode = document.getElementById("baridimobCode");
  const ccpNumber = document.getElementById("ccpNumber");
  const ccpKey = document.getElementById("ccpKey");
  const edahabiaCard = document.getElementById("edahabiaCard");
  const edahabiaExpiry = document.getElementById("edahabiaExpiry");
  const edahabiaCvv = document.getElementById("edahabiaCvv");
  
  // ===== عناصر طلب الشاحنة الإضافية =====
  const requestImageInput = document.getElementById("requestImageInput");
  const requestImagePreview = document.getElementById("requestImagePreview");
  const requestUploadArea = document.getElementById("requestUploadArea");
  
  // ===== البيانات المخزنة =====
  let reports = JSON.parse(localStorage.getItem("reports")) || [];
  let balance = parseInt(localStorage.getItem("balance")) || 0;
  let userData = JSON.parse(localStorage.getItem("user")) || null;
  let truckRequests = JSON.parse(localStorage.getItem("truckRequests")) || [];
  let trucks = JSON.parse(localStorage.getItem("trucks")) || [];
  
  // ===== بيانات سوق التدوير =====
  let marketItems = JSON.parse(localStorage.getItem("recyclingMarket")) || [];
  let currentMarketFilter = "all";
  
  // ===== الإعلانات الوهمية =====
  const sponsoredAds = [
    {
      id: "sponsored_001",
      isAd: true,
      advertiser: "شركة الإسمنت الوطنية",
      title: "خصم 20% على الإسمنت",
      description: "أفضل جودة للإسمنت في الجزائر. توصيل مجاني لطلبات فوق 10 أطنان",
      image: "https://tse4.mm.bing.net/th/id/OIP.0rJ_iYH2fwNArNsLtFxc_gHaE8?w=900&h=600&rs=1&pid=ImgDetMain&o=7&rm=3",
      phone: "0555123456",
      website: "https://example.com",
      price: "سعر المتر: 1200 دج",
      cta: "اطلب الآن"
    },
    {
      id: "sponsored_002",
      isAd: true,
      advertiser: "شركة إعادة التدوير الخضراء",
      title: "نشتري حديد البناء بأفضل الأسعار",
      description: "نشتري كل أنواع الحديد والخردة. نقداً فور الاستلام",
      image: "https://tse4.mm.bing.net/th/id/OIP.v1KfbLIvXGPRsIsEYXkpyAHaJ4?rs=1&pid=ImgDetMain&o=7&rm=3",
      phone: "0555987654",
      website: "https://recyclage.dz",
      price: "سعر الكيلو: 80 دج",
      cta: "اتصل بنا"
    },
    {
      id: "sponsored_003",
      isAd: true,
      advertiser: "مؤسسة البناء الحديث",
      title: "عروض حصرية على الطوب",
      description: "أفضل أسعار مواد البناء في قسنطينة. خصم 15% للطلبات الأولى عبر التطبيق",
      image: "https://th.bing.com/th/id/R.ccef74c7093680476f12adbc1084c5e3?rik=vlwQ1P952YImUg&riu=http%3a%2f%2fimages.hisupplier.com%2fvar%2fuserImages%2f201706%2f14%2f160649393860_s.jpg&ehk=ZWRFgdUNJs2nQNyTXc3O6%2fMZNPBEy5ksIUj4Vgr6iZo%3d&risl=&pid=ImgRaw&r=0",
      phone: "0555778899",
      website: "https://construction.dz",
      price: "طوب أحمر: 45 دج/قطعة",
      cta: "احصل على العرض"
    }
  ];

  // ===== إضافة أمثلة أولية لسوق التدوير إذا كانت فارغة =====
  function initMarketData() {
    if (marketItems.length === 0) {
      marketItems = [
        { id: 10001, userName: "أحمد خالد", userPhone: "0555123456", address: "عين السمارة، قسنطينة، حي السلام", wasteType: "خرسانة", quantity: "كبير (أكثر من 7 م³)", image: "https://i.pinimg.com/736x/1a/da/5e/1ada5e44cff6b376a931ce95813bdd60.jpg", createdAt: new Date().toISOString(), isUserAd: true },
        { id: 10002, userName: "محمد رضا", userPhone: "0555987654", address: "عين السمارة، قسنطينة، حي النصر", wasteType: "طوب", quantity: "متوسط (3 - 7 م³)", image: "https://i.pinimg.com/1200x/61/ed/70/61ed70e76b060977ef7cf68b11c5efcc.jpg", createdAt: new Date(Date.now() - 86400000).toISOString(), isUserAd: true },
        { id: 10003, userName: "سعيد بوزيان", userPhone: "0555778899", address: "عين السمارة، قسنطينة، حي بوعظم", wasteType: "أخشاب", quantity: "صغير (أقل من 3 م³)", image: "https://i.pinimg.com/736x/5a/c1/08/5ac108dad9d1eab0a9cc1caf2da2c3ed.jpg", createdAt: new Date(Date.now() - 172800000).toISOString(), isUserAd: true },
        { id: 10004, userName: "كريمة بن سالم", userPhone: "0555663322", address: "عين السمارة، قسنطينة، حي 500 مسكن", wasteType: "حجارة", quantity: "كبير (أكثر من 7 م³)", image: "https://i.pinimg.com/736x/54/35/0d/54350d571c83710f3c1fdbd4f813ef4d.jpg", createdAt: new Date(Date.now() - 259200000).toISOString(), isUserAd: true },
        { id: 10005, userName: "نور الدين عباس", userPhone: "0555441122", address: "عين السمارة، قسنطينة، حي الزيتون", wasteType: "حديد", quantity: "متوسط (3 - 7 م³)", image: "https://i.pinimg.com/1200x/ff/30/d5/ff30d5f751e5a97bc8c35796e71a44b0.jpg", createdAt: new Date(Date.now() - 345600000).toISOString(), isUserAd: true },
        { id: 10006, userName: "نور الدين ", userPhone: "0555467122", address: "عين السمارة، قسنطينة،  ", wasteType: "نوافذ", quantity: " 15", image: "https://opensooq-images.os-cdn.com/previews/0x720/66/46/664632cea08b53b16530d15f3fd951f0c07aa43cc6fb040ea2cd17437c87ad0b.jpg.webp", createdAt: new Date(Date.now() - 39600000).toISOString(), isUserAd: true },
        { id: 10006, userName: "حسان  ", userPhone: "0558867122", address: "عين السمارة، حريشة عمار  ", wasteType: "ابواب", quantity: "20", image: "https://mimg6cdn.haraj.com.sa/userfiles30/2024-03-08/675x900_D41DB657-68A7-4678-B97A-24475DEF2ADD.jpg", createdAt: new Date(Date.now() - 39600000).toISOString(), isUserAd: true },
        { id: 10007, userName: "فاطمة زهرة", userPhone: "0555887766", address: "عين السمارة، قسنطينة، حي الوئام", wasteType: "رمل", quantity: "كبير (أكثر من 7 م³)", image: "https://i.pinimg.com/736x/a4/e4/e1/a4e4e186939951f0096a42287877b47d.jpg", createdAt: new Date(Date.now() - 432000000).toISOString(), isUserAd: true }
      ];
      localStorage.setItem("recyclingMarket", JSON.stringify(marketItems));
    }
  }
  
  // ===== إضافة أمثلة للشاحنات =====
  function loadDemoData() {
    if (trucks.length === 0) {
      trucks = [
        { id: 1001, ownerName: "علي بن محمد", phone: "0555123456", type: "كبيرة", plate: "1234 ت و", available: true, rating: 4.5 },
        { id: 1002, ownerName: "سعيد أحمد", phone: "0555765432", type: "متوسطة", plate: "5678 س ج", available: true, rating: 4.2 },
        { id: 1005, ownerName: "خالد عمر", phone: "0555445566", type: "متوسطة", plate: "7890 م ص", available: true, rating: 4.6 }
      ];
      localStorage.setItem("trucks", JSON.stringify(trucks));
    }
  }
  
  // ===== أيقونات SVG =====
  function getIcon(iconName) {
    const icons = {
      phone: '<svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M22 16.92v3a2 2 0 0 1-2.18 2 19.79 19.79 0 0 1-8.63-3.07 19.5 19.5 0 0 1-6-6 19.79 19.79 0 0 1-3.07-8.67A2 2 0 0 1 4.11 2h3a2 2 0 0 1 2 1.72c.127.96.362 1.903.7 2.81a2 2 0 0 1-.45 2.11L8.09 9.91a16 16 0 0 0 6 6l1.27-1.27a2 2 0 0 1 2.11-.45c.907.338 1.85.573 2.81.7A2 2 0 0 1 22 16.92z"/></svg>',
      calendar: '<svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><rect x="3" y="4" width="18" height="18" rx="2" ry="2"/><line x1="16" y1="2" x2="16" y2="6"/><line x1="8" y1="2" x2="8" y2="6"/><line x1="3" y1="10" x2="21" y2="10"/></svg>',
      location: '<svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M21 10c0 7-9 13-9 13s-9-6-9-13a9 9 0 0 1 18 0z"/><circle cx="12" cy="10" r="3"/></svg>',
      waste: '<svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><circle cx="12" cy="12" r="10"/><line x1="4" y1="4" x2="20" y2="20"/><line x1="20" y1="4" x2="4" y2="20"/></svg>',
      image: '<svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><rect x="2" y="2" width="20" height="20" rx="2.18" ry="2.18"/><circle cx="8.5" cy="8.5" r="1.5"/><polyline points="21 15 16 10 5 21"/><line x1="2" y1="20" x2="8" y2="14"/><line x1="16" y1="2" x2="22" y2="8"/></svg>',
      call: '<svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="white" stroke-width="2"><path d="M22 16.92v3a2 2 0 0 1-2.18 2 19.79 19.79 0 0 1-8.63-3.07 19.5 19.5 0 0 1-6-6 19.79 19.79 0 0 1-3.07-8.67A2 2 0 0 1 4.11 2h3a2 2 0 0 1 2 1.72c.127.96.362 1.903.7 2.81a2 2 0 0 1-.45 2.11L8.09 9.91a16 16 0 0 0 6 6l1.27-1.27a2 2 0 0 1 2.11-.45c.907.338 1.85.573 2.81.7A2 2 0 0 1 22 16.92z"/></svg>',
      whatsapp: '<svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="white" stroke-width="2"><path d="M21 11.5a8.38 8.38 0 0 1-.9 3.8 8.5 8.5 0 0 1-7.6 4.7 8.38 8.38 0 0 1-3.8-.9L3 21l1.9-5.7a8.38 8.38 0 0 1-.9-3.8 8.5 8.5 0 0 1 4.7-7.6 8.38 8.38 0 0 1 3.8-.9h.5a8.48 8.48 0 0 1 8 8v.5z"/><path d="M15.8 13.7c-.3-.2-1.6-.8-1.8-.9-.3-.1-.5-.1-.7.2-.2.3-.7.9-.9 1-.2.2-.4.2-.7.1-.3-.1-1.2-.5-2.3-1.4-.9-.8-1.4-1.7-1.6-2-.1-.3 0-.5.2-.6.2-.2.4-.4.5-.6.1-.2.2-.4.2-.6 0-.2-.1-.4-.2-.6-.1-.2-.7-1.6-1-2.2-.2-.6-.5-.5-.7-.5h-.6c-.2 0-.5.1-.8.4-.3.3-1 1-1 2.4 0 1.4 1 2.8 1.2 3 .2.2 2 3.1 4.9 4.3.7.3 1.2.4 1.6.5.7.1 1.3.1 1.8-.1.6-.2 1.6-.7 1.8-1.4.2-.7.2-1.3.1-1.4-.1-.1-.4-.2-.7-.4z"/></svg>'
    };
    return icons[iconName] || '';
  }
  
  // ===== دالة لتحويل حجم النفاية إلى قيمة رقمية =====
  function getQuantityValue(quantityText) {
    switch(quantityText) {
      case "صغير": return 1;
      case "متوسط": return 3;
      case "كبير": return 7;
      default: return 1;
    }
  }
  
  // ===== معاينة الصورة قبل الرفع (للبلاغات) =====
  if (imageInput) {
    imageInput.addEventListener("change", function(e) {
      const file = e.target.files[0];
      if (file) {
        if (file.size > 5 * 1024 * 1024) {
          showToast("الصورة كبيرة جدا (الحد الأقصى 5 ميجابايت)");
          imageInput.value = "";
          return;
        }
        const reader = new FileReader();
        reader.onload = function(e) {
          imagePreview.innerHTML = '<img src="' + e.target.result + '" alt="معاينة الصورة" style="width:100%; border-radius:20px;">';
          imagePreview.classList.add("show");
        };
        reader.readAsDataURL(file);
      }
    });
  }
  
  // ===== معاينة صورة طلب الشاحنة =====
  if (requestImageInput) {
    requestImageInput.addEventListener("change", function(e) {
      const file = e.target.files[0];
      if (file) {
        const reader = new FileReader();
        reader.onload = function(e) {
          requestImagePreview.innerHTML = '<img src="' + e.target.result + '" alt="معاينة الصورة" style="width:100%; border-radius:20px;">';
          requestImagePreview.classList.add("show");
        };
        reader.readAsDataURL(file);
      }
    });
    if (requestUploadArea) {
      requestUploadArea.addEventListener("click", function() {
        requestImageInput.click();
      });
    }
  }
  
  // ===== تحديث السعر حسب الكمية المختارة =====
  function updatePriceByQuantity() {
    const quantitySelect = document.getElementById("requestQuantity");
    if (!quantitySelect) return;
    const selectedQuantity = quantitySelect.value;
    const totalAmountSpan = document.getElementById("totalAmount");
    const quantityLabelSpan = document.getElementById("selectedQuantityLabel");
    let price = 0, label = "";
    switch(selectedQuantity) {
      case "صغير": price = 3000; label = "صغير (أقل من 3 م³)"; break;
      case "متوسط": price = 5000; label = "متوسط (3 - 7 م³)"; break;
      case "كبير": price = 8000; label = "كبير (أكثر من 7 م³)"; break;
      default: price = 3000; label = "صغير (أقل من 3 م³)";
    }
    selectedQuantityPrice = price;
    selectedQuantityType = selectedQuantity;
    if (totalAmountSpan) totalAmountSpan.textContent = price;
    if (quantityLabelSpan) quantityLabelSpan.textContent = label;
  }
  
  // ===== إظهار وإخفاء حقول الدفع =====
  function togglePaymentFields(method) {
    const baridimobDiv = document.getElementById("baridimobFields");
    const ccpDiv = document.getElementById("ccpFields");
    const edahabiaDiv = document.getElementById("edahabiaFields");
    const cashDiv = document.getElementById("cashFields");
    if (baridimobDiv) baridimobDiv.classList.add("hidden");
    if (ccpDiv) ccpDiv.classList.add("hidden");
    if (edahabiaDiv) edahabiaDiv.classList.add("hidden");
    if (cashDiv) cashDiv.classList.add("hidden");
    switch(method) {
      case "baridimob": if (baridimobDiv) baridimobDiv.classList.remove("hidden"); break;
      case "ccp": if (ccpDiv) ccpDiv.classList.remove("hidden"); break;
      case "edahabia": if (edahabiaDiv) edahabiaDiv.classList.remove("hidden"); break;
      case "cash": if (cashDiv) cashDiv.classList.remove("hidden"); break;
    }
  }
  
  // ===== التحقق من صحة بيانات الدفع =====
  function validatePaymentData() {
    let isValid = true;
    let errorMessage = "";
    switch(selectedPaymentMethod) {
      case "baridimob":
        const phoneVal = baridimobPhone ? baridimobPhone.value.trim() : "";
        const codeVal = baridimobCode ? baridimobCode.value.trim() : "";
        if (!phoneVal) { errorMessage = "الرجاء إدخال رقم هاتف BaridiMob"; isValid = false; }
        else if (!/^\d{10}$/.test(phoneVal)) { errorMessage = "رقم الهاتف يجب أن يكون 10 أرقام"; isValid = false; }
        else if (!codeVal) { errorMessage = "الرجاء إدخال رمز التحقق"; isValid = false; }
        else if (codeVal.length < 4) { errorMessage = "رمز التحقق يجب أن يكون 4 أرقام على الأقل"; isValid = false; }
        break;
      case "ccp":
        const ccpNum = ccpNumber ? ccpNumber.value.trim() : "";
        const ccpK = ccpKey ? ccpKey.value.trim() : "";
        if (!ccpNum) { errorMessage = "الرجاء إدخال رقم CCP"; isValid = false; }
        else if (!/^\d{6,8}-\d{2}$/.test(ccpNum) && !/^\d{8,10}$/.test(ccpNum)) { errorMessage = "رقم CCP غير صحيح (مثال: 123456-78)"; isValid = false; }
        else if (!ccpK) { errorMessage = "الرجاء إدخال الرقم السري (Clé)"; isValid = false; }
        break;
      case "edahabia":
        const cardNum = edahabiaCard ? edahabiaCard.value.trim() : "";
        const expiry = edahabiaExpiry ? edahabiaExpiry.value.trim() : "";
        const cvv = edahabiaCvv ? edahabiaCvv.value.trim() : "";
        if (!cardNum) { errorMessage = "الرجاء إدخال رقم بطاقة Edahabia"; isValid = false; }
        else if (cardNum.replace(/\s/g, '').length < 16) { errorMessage = "رقم البطاقة يجب أن يكون 16 رقماً"; isValid = false; }
        else if (!expiry) { errorMessage = "الرجاء إدخال تاريخ الانتهاء (MM/YY)"; isValid = false; }
        else if (!/^(0[1-9]|1[0-2])\/\d{2}$/.test(expiry)) { errorMessage = "التاريخ يجب أن يكون بصيغة MM/YY"; isValid = false; }
        else if (!cvv) { errorMessage = "الرجاء إدخال الرقم السري (CVV)"; isValid = false; }
        else if (!/^\d{3}$/.test(cvv)) { errorMessage = "الرمز السري (CVV) يجب أن يكون 3 أرقام"; isValid = false; }
        break;
      case "cash": isValid = true; break;
    }
    if (!isValid) { showToast(errorMessage); return false; }
    return true;
  }
  
  // ===== نظام الدفع =====
  function initPaymentSystem() {
    const paymentMethods = document.querySelectorAll('.payment-method');
    const quantitySelect = document.getElementById("requestQuantity");
    if (quantitySelect) {
      quantitySelect.addEventListener("change", function() { updatePriceByQuantity(); });
      updatePriceByQuantity();
    }
    if (paymentMethods.length > 0) {
      paymentMethods.forEach(method => {
        method.addEventListener("click", function() {
          paymentMethods.forEach(m => m.classList.remove("selected"));
          this.classList.add("selected");
          selectedPaymentMethod = this.getAttribute("data-method");
          let methodName = "";
          switch(selectedPaymentMethod) {
            case "baridimob": methodName = "BaridiMob"; break;
            case "ccp": methodName = "CCP"; break;
            case "edahabia": methodName = "Edahabia"; break;
            case "cash": methodName = "نقدي عند الاستلام"; break;
            default: methodName = "نقدي عند الاستلام";
          }
          const selectedMethodSpan = document.getElementById("selectedMethod");
          if (selectedMethodSpan) selectedMethodSpan.textContent = methodName;
          togglePaymentFields(selectedPaymentMethod);
        });
      });
    }
    togglePaymentFields("cash");
  }
  
  // ===== عرض سوق التدوير =====
  function displayRecyclingMarket() {
    const container = document.getElementById("recyclingList");
    if (!container) return;
    
    let itemsToShow = [];
    if (currentMarketFilter === "all") {
      itemsToShow = [...marketItems];
      for (let i = 0; i < sponsoredAds.length; i++) {
        itemsToShow.unshift({ ...sponsoredAds[i] });
      }
    } else {
      itemsToShow = marketItems.filter(item => item.wasteType === currentMarketFilter);
    }
    
    const resultsCountSpan = document.getElementById("resultsCount");
    if (resultsCountSpan) {
      if (currentMarketFilter === "all") {
        resultsCountSpan.textContent = `${itemsToShow.length} نتيجة (${sponsoredAds.length} إعلان ممول، ${marketItems.length} طلب مستخدم)`;
      } else {
        resultsCountSpan.textContent = `${itemsToShow.length} نتيجة`;
      }
    }
    
    if (itemsToShow.length === 0) {
      container.innerHTML = '<div class="empty-state" style="grid-column:1/-1; text-align:center; padding:40px;"><p>لا توجد نفايات من هذا النوع حالياً</p><p style="font-size:12px;">اضغط على زر + لإضافة نفاياتك</p></div>';
      return;
    }
    
    container.innerHTML = itemsToShow.map(item => {
      if (item.isAd) {
        return `
          <div class="recycling-card sponsored-ad" style="position:relative; border:2px solid #ff9800; background:linear-gradient(135deg,#fff8e1,#fff3e0);">
            <div class="ad-badge" style="position:absolute; top:8px; right:8px; background:#ff9800; color:white; padding:2px 10px; border-radius:20px; font-size:10px; font-weight:bold; z-index:10;">
              <svg width="10" height="10" viewBox="0 0 24 24" fill="none" stroke="white" stroke-width="2" style="display:inline; margin-left:3px;"><polygon points="12 2 15 9 22 9 16 14 19 22 12 17 5 22 8 14 2 9 9 9 12 2"/></svg>
              إعلان ممول
            </div>
            <div class="recycling-image-wrapper">
              <img src="${item.image}" class="recycling-image" alt="${item.title}" loading="lazy" style="width:100%; height:130px; object-fit:cover; border-radius:12px;">
            </div>
            <div class="recycling-info" style="padding:10px;">
              <h4 style="color:#e65100; margin:0 0 4px;">${item.advertiser}</h4>
              <h3 style="font-size:14px; margin:5px 0; color:#1b4332;">${item.title}</h3>
              <p style="font-size:12px; color:#5a8f73; margin:5px 0;">${item.description.substring(0, 60)}${item.description.length > 60 ? '...' : ''}</p>
              <p style="margin:5px 0;">💰 <strong style="color:#2d6a4f;">${item.price}</strong></p>
              <div class="ad-contact" style="display:flex; gap:8px; margin-top:10px; flex-wrap:wrap;">
                <button class="btn-call-ad" onclick="contactAdvertiser('${item.phone}')" style="background:#ff9800; color:white; border:none; padding:6px 12px; border-radius:20px; cursor:pointer; font-size:11px;">
                  <svg width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="white" stroke-width="2" style="display:inline; margin-left:4px;"><path d="M22 16.92v3a2 2 0 0 1-2.18 2 19.79 19.79 0 0 1-8.63-3.07 19.5 19.5 0 0 1-6-6 19.79 19.79 0 0 1-3.07-8.67A2 2 0 0 1 4.11 2h3a2 2 0 0 1 2 1.72c.127.96.362 1.903.7 2.81a2 2 0 0 1-.45 2.11L8.09 9.91a16 16 0 0 0 6 6l1.27-1.27a2 2 0 0 1 2.11-.45c.907.338 1.85.573 2.81.7A2 2 0 0 1 22 16.92z"/></svg>
                  اتصل
                </button>
                <button class="btn-website-ad" onclick="visitAdWebsite('${item.website}')" style="background:#2d6a4f; color:white; border:none; padding:6px 12px; border-radius:20px; cursor:pointer; font-size:11px;">
                  <svg width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="white" stroke-width="2" style="display:inline; margin-left:4px;"><circle cx="12" cy="12" r="10"/><line x1="2" y1="12" x2="22" y2="12"/><path d="M12 2a15.3 15.3 0 0 1 4 10 15.3 15.3 0 0 1-4 10 15.3 15.3 0 0 1-4-10 15.3 15.3 0 0 1 4-10z"/></svg>
                  ${item.cta}
                </button>
              </div>
            </div>
          </div>
        `;
      } else {
        return `
          <div class="recycling-card" data-waste="${item.wasteType}" style="background:white; border-radius:16px; overflow:hidden; box-shadow:0 2px 8px rgba(0,0,0,0.08);">
            <div class="recycling-image-wrapper">
              <img src="${item.image}" class="recycling-image" alt="صورة النفايات" loading="lazy" style="width:100%; height:130px; object-fit:cover;">
            </div>
            <div class="recycling-info" style="padding:10px;">
              <h4 style="color:#2d6a4f; margin:0 0 5px; font-size:14px;">${item.wasteType}</h4>
              <p style="font-size:12px; color:#5a8f73; margin:3px 0;">
                <svg width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" style="display:inline; margin-left:4px;"><path d="M21 10c0 7-9 13-9 13s-9-6-9-13a9 9 0 0 1 18 0z"/><circle cx="12" cy="10" r="3"/></svg>
                ${item.address ? item.address.substring(0, 25) : ''}${item.address && item.address.length > 25 ? '...' : ''}
              </p>
              <p style="font-size:12px; color:#5a8f73; margin:3px 0;">
                <svg width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" style="display:inline; margin-left:4px;"><rect x="2" y="7" width="20" height="14" rx="2" ry="2"/><path d="M16 21V5a2 2 0 0 0-2-2h-4a2 2 0 0 0-2 2v16"/></svg>
                ${item.quantity || ''}
              </p>
              <div class="recycling-contact" style="display:flex; gap:8px; margin-top:10px;">
                <button class="btn-call" onclick="contactMarketOwner('${item.userPhone}')" style="flex:1; background:#2d6a4f; color:white; border:none; padding:6px; border-radius:20px; cursor:pointer; font-size:11px;">
                  <svg width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="white" stroke-width="2" style="display:inline; margin-left:4px;"><path d="M22 16.92v3a2 2 0 0 1-2.18 2 19.79 19.79 0 0 1-8.63-3.07 19.5 19.5 0 0 1-6-6 19.79 19.79 0 0 1-3.07-8.67A2 2 0 0 1 4.11 2h3a2 2 0 0 1 2 1.72c.127.96.362 1.903.7 2.81a2 2 0 0 1-.45 2.11L8.09 9.91a16 16 0 0 0 6 6l1.27-1.27a2 2 0 0 1 2.11-.45c.907.338 1.85.573 2.81.7A2 2 0 0 1 22 16.92z"/></svg>
                  اتصال
                </button>
                <button class="btn-whatsapp" onclick="whatsappMarketOwner('${item.userPhone}')" style="flex:1; background:#25D366; color:white; border:none; padding:6px; border-radius:20px; cursor:pointer; font-size:11px;">
                  <svg width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="white" stroke-width="2" style="display:inline; margin-left:4px;"><path d="M21 11.5a8.38 8.38 0 0 1-.9 3.8 8.5 8.5 0 0 1-7.6 4.7 8.38 8.38 0 0 1-3.8-.9L3 21l1.9-5.7a8.38 8.38 0 0 1-.9-3.8 8.5 8.5 0 0 1 4.7-7.6 8.38 8.38 0 0 1 3.8-.9h.5a8.48 8.48 0 0 1 8 8v.5z"/><path d="M15.8 13.7c-.3-.2-1.6-.8-1.8-.9-.3-.1-.5-.1-.7.2-.2.3-.7.9-.9 1-.2.2-.4.2-.7.1-.3-.1-1.2-.5-2.3-1.4-.9-.8-1.4-1.7-1.6-2-.1-.3 0-.5.2-.6.2-.2.4-.4.5-.6.1-.2.2-.4.2-.6 0-.2-.1-.4-.2-.6-.1-.2-.7-1.6-1-2.2-.2-.6-.5-.5-.7-.5h-.6c-.2 0-.5.1-.8.4-.3.3-1 1-1 2.4 0 1.4 1 2.8 1.2 3 .2.2 2 3.1 4.9 4.3.7.3 1.2.4 1.6.5.7.1 1.3.1 1.8-.1.6-.2 1.6-.7 1.8-1.4.2-.7.2-1.3.1-1.4-.1-.1-.4-.2-.7-.4z"/></svg>
                  واتساب
                </button>
              </div>
            </div>
          </div>
        `;
      }
    }).join('');
  }
  
  window.contactAdvertiser = function(phone) {
    if (confirm(`الاتصال بالمعلن\nالرقم: ${phone}\nهل تريد الاتصال الآن؟`)) {
      window.location.href = `tel:${phone}`;
    }
  };
  
  window.visitAdWebsite = function(url) {
    if (confirm(`سيتم نقلك إلى موقع المعلن\n${url}\nهل تريد المتابعة؟`)) {
      window.open(url, '_blank');
    }
  };
  
  window.contactMarketOwner = function(phone) {
    if (confirm(`الاتصال بصاحب النفايات\nالرقم: ${phone}\nهل تريد الاتصال الآن؟`)) {
      window.location.href = `tel:${phone}`;
    }
  };
  
  window.whatsappMarketOwner = function(phone) {
    window.open(`https://wa.me/${phone}`, '_blank');
  };
  
  // ===== تفعيل أزرار التصفية في سوق التدوير =====
  function initMarketFilters() {
    const filterChips = document.querySelectorAll('.filter-chip');
    filterChips.forEach(chip => {
      chip.removeEventListener('click', null);
      chip.addEventListener('click', function() {
        filterChips.forEach(c => c.classList.remove('active'));
        this.classList.add('active');
        currentMarketFilter = this.getAttribute('data-filter');
        displayRecyclingMarket();
      });
    });
  }
  
  // ===== نافذة إضافة نفايات جديدة =====
  const modal = document.getElementById("addRecyclingModal");
  const addBtn = document.getElementById("addRecyclingBtn");
  const closeModalBtn = document.getElementById("closeModalBtn");
  const modalUploadArea = document.getElementById("modalUploadArea");
  const modalImageInput = document.getElementById("modalImageInput");
  const modalImagePreview = document.getElementById("modalImagePreview");
  const submitAdBtn = document.getElementById("submitRecyclingAdBtn");
  
  let selectedImageData = null;
  
  if (addBtn) {
    addBtn.addEventListener("click", () => { modal.classList.add("show"); });
  }
  
  if (closeModalBtn) {
    closeModalBtn.addEventListener("click", () => {
      modal.classList.remove("show");
      resetModalForm();
    });
  }
  
  window.addEventListener("click", (e) => {
    if (e.target === modal) {
      modal.classList.remove("show");
      resetModalForm();
    }
  });
  
  if (modalUploadArea && modalImageInput) {
    modalUploadArea.addEventListener("click", () => { modalImageInput.click(); });
    modalImageInput.addEventListener("change", (e) => {
      const file = e.target.files[0];
      if (file) {
        const reader = new FileReader();
        reader.onload = function(e) {
          selectedImageData = e.target.result;
          modalImagePreview.innerHTML = '<img src="' + e.target.result + '" alt="معاينة الصورة">';
          modalImagePreview.classList.add("show");
        };
        reader.readAsDataURL(file);
      }
    });
  }
  
  function resetModalForm() {
    document.getElementById("modalAddress").value = "";
    document.getElementById("modalPhone").value = "";
    document.getElementById("modalQuantity").value = "صغير (أقل من 3 م³)";
    document.getElementById("modalWasteType").value = "خرسانة";
    if(modalImageInput) modalImageInput.value = "";
    if(modalImagePreview) {
      modalImagePreview.innerHTML = "";
      modalImagePreview.classList.remove("show");
    }
    selectedImageData = null;
  }
  
  if (submitAdBtn) {
    submitAdBtn.addEventListener("click", () => {
      const address = document.getElementById("modalAddress").value.trim();
      const phone = document.getElementById("modalPhone").value.trim();
      const quantity = document.getElementById("modalQuantity").value;
      const wasteType = document.getElementById("modalWasteType").value;
      
      if (!address) { showToast("❌ الرجاء إدخال الموقع"); return; }
      if (!phone) { showToast("❌ الرجاء إدخال رقم الهاتف"); return; }
      if (!selectedImageData) { showToast("❌ الرجاء رفع صورة للنفايات"); return; }
      
      let user = JSON.parse(localStorage.getItem("user")) || {};
      let userName = (user.firstName && user.lastName) ? user.firstName + " " + user.lastName : "مستخدم";
      
      const newItem = {
        id: Date.now(),
        userName: userName,
        userPhone: phone,
        address: address,
        wasteType: wasteType,
        quantity: quantity,
        image: selectedImageData,
        createdAt: new Date().toISOString(),
        isUserAd: true
      };
      
      marketItems.unshift(newItem);
      localStorage.setItem("recyclingMarket", JSON.stringify(marketItems));
      
      modal.classList.remove("show");
      resetModalForm();
      displayRecyclingMarket();
      showToast("✅ تم نشر إعلانك بنجاح!");
    });
  }
  
  // ===== إظهار/إخفاء حقول الشاحنة عند تغيير الدور =====
  if (role) {
    role.addEventListener("change", function() {
      if (role.value === "صاحب شاحنة") {
        truckFields.style.display = "block";
      } else {
        truckFields.style.display = "none";
      }
    });
  }
  
  // ===== تعيين الحد الأدنى للتاريخ =====
  if (requestDate) {
    const today = new Date().toISOString().split('T')[0];
    requestDate.min = today;
    requestDate.value = today;
  }
  
  // ===== شاشة البداية =====
  if (startBtn) {
    startBtn.addEventListener("click", function() {
      splash.classList.add("hidden");
      login.classList.remove("hidden");
    });
  }
  
  // ===== تسجيل الدخول =====
  if (loginBtn) {
    loginBtn.addEventListener("click", function() {
      if (!firstName.value.trim()) {
        showToast("الرجاء إدخال الاسم");
        firstName.focus();
        return;
      }
      if (!lastName.value.trim()) {
        showToast("الرجاء إدخال اللقب");
        lastName.focus();
        return;
      }
      if (!phone.value.trim()) {
        showToast("الرجاء إدخال رقم الهاتف");
        phone.focus();
        return;
      }
      const phoneRegex = /^\d{10}$/;
      if (!phoneRegex.test(phone.value.trim())) {
        showToast("رقم الهاتف يجب أن يكون 10 أرقام");
        phone.focus();
        return;
      }
      if (role.value === "صاحب شاحنة") {
        if (!truckType.value.trim() || !truckPlate.value.trim()) {
          showToast("الرجاء إدخال نوع الشاحنة ورقم اللوحة");
          return;
        }
      }
      
      userData = {
        firstName: firstName.value.trim(),
        lastName: lastName.value.trim(),
        phone: phone.value.trim(),
        role: role.value,
        truckType: role.value === "صاحب شاحنة" ? truckType.value : null,
        truckPlate: role.value === "صاحب شاحنة" ? truckPlate.value : null
      };
      localStorage.setItem("user", JSON.stringify(userData));
      
      if (role.value === "صاحب شاحنة") {
        const newTruck = {
          id: Date.now(),
          ownerName: firstName.value + " " + lastName.value,
          phone: phone.value,
          type: truckType.value,
          plate: truckPlate.value,
          available: true,
          rating: 0
        };
        trucks.push(newTruck);
        localStorage.setItem("trucks", JSON.stringify(trucks));
      }
      
      loadDemoData();
      login.classList.add("hidden");
      app.classList.remove("hidden");
      
      updateUserProfile();
      showPage("home");
      updateRewards();
      updateStats();
      
      showToast("مرحبا " + firstName.value);
      setTimeout(focusMapOnAinSmara, 500);
    });
  }
  
  // ===== تحديث الملف الشخصي =====
  function updateUserProfile() {
    if (userData && profileName) {
      profileName.textContent = userData.firstName + " " + userData.lastName;
      profilePhone.textContent = userData.phone;
      if (profileRole) {
        profileRole.textContent = "الدور: " + userData.role;
        if (userData.role === "صاحب شاحنة") {
          profileRole.textContent = profileRole.textContent + " - " + userData.truckType + " (" + userData.truckPlate + ")";
        }
      }
      profileReports.textContent = "عدد البلاغات: " + reports.length;
    }
  }
  
  // ===== التحكم في الشريط الجانبي =====
  if (menuToggle) {
    menuToggle.addEventListener("click", function() {
      sidebar.classList.add("open");
    });
  }
  if (closeSidebar) {
    closeSidebar.addEventListener("click", function() {
      sidebar.classList.remove("open");
    });
  }
  document.addEventListener("click", function(e) {
    if (sidebar && sidebar.classList.contains("open") && 
        !sidebar.contains(e.target) && 
        menuToggle && !menuToggle.contains(e.target)) {
      sidebar.classList.remove("open");
    }
  });
  
  // ===== التنقل بين الصفحات =====
  function showPage(page) {
    homePage.classList.remove("active");
    reportPage.classList.remove("active");
    if (truckRequestPage) truckRequestPage.classList.remove("active");
    if (myRequestsPage) myRequestsPage.classList.remove("active");
    if (availableTrucksPage) availableTrucksPage.classList.remove("active");
    statsPage.classList.remove("active");
    rewardsPage.classList.remove("active");
    if (recyclingPage) recyclingPage.classList.remove("active");
    
    if (page === "home") homePage.classList.add("active");
    if (page === "report") reportPage.classList.add("active");
    if (page === "truckRequest" && truckRequestPage) {
      truckRequestPage.classList.add("active");
      if (address && address.value) requestAddress.value = address.value;
    }
    if (page === "myRequests" && myRequestsPage) {
      myRequestsPage.classList.add("active");
      loadRequests();
    }
    if (page === "availableTrucks" && availableTrucksPage) {
      availableTrucksPage.classList.add("active");
      loadAvailableTrucks();
    }
    if (page === "stats") {
      statsPage.classList.add("active");
      updateStats();
    }
    if (page === "rewards") {
      rewardsPage.classList.add("active");
      updateRewards();
    }
    if (page === "recycling" && recyclingPage) {
      recyclingPage.classList.add("active");
      initMarketFilters();
      displayRecyclingMarket();
    }
    
    document.querySelectorAll(".sidebar-item").forEach(function(btn) {
      btn.classList.remove("active");
    });
    
    if (page === "home") homeBtn.classList.add("active");
    if (page === "report") reportBtn.classList.add("active");
    if (page === "truckRequest" && truckRequestBtn) truckRequestBtn.classList.add("active");
    if (page === "myRequests" && myRequestsBtn) myRequestsBtn.classList.add("active");
    if (page === "availableTrucks" && availableTrucksBtn) availableTrucksBtn.classList.add("active");
    if (page === "stats") statsBtn.classList.add("active");
    if (page === "rewards") rewardsBtn.classList.add("active");
    if (page === "recycling" && recyclingBtn) recyclingBtn.classList.add("active");
    
    sidebar.classList.remove("open");
  }
  
  // ===== أحداث أزرار القائمة =====
  if (homeBtn) {
    homeBtn.addEventListener("click", function() {
      showPage("home");
      setTimeout(focusMapOnAinSmara, 100);
    });
  }
  if (reportBtn) reportBtn.addEventListener("click", function() { showPage("report"); });
  if (truckRequestBtn) truckRequestBtn.addEventListener("click", function() { showPage("truckRequest"); });
  if (myRequestsBtn) myRequestsBtn.addEventListener("click", function() { showPage("myRequests"); });
  if (availableTrucksBtn) availableTrucksBtn.addEventListener("click", function() { showPage("availableTrucks"); });
  if (statsBtn) statsBtn.addEventListener("click", function() { showPage("stats"); });
  if (rewardsBtn) rewardsBtn.addEventListener("click", function() { showPage("rewards"); });
  if (recyclingBtn) recyclingBtn.addEventListener("click", function() { showPage("recycling"); });
  
  if (logoutBtn) {
    logoutBtn.addEventListener("click", function() {
      localStorage.clear();
      location.reload();
    });
  }
  
  // ===== إرسال البلاغ =====
  if (submitReportBtn) {
    submitReportBtn.addEventListener("click", function(event) {
      event.preventDefault();
      if (!userData) { showToast("الرجاء تسجيل الدخول أولا"); return; }
      if (!address.value.trim()) { showToast("الرجاء إدخال العنوان"); address.focus(); return; }
      if (!quantity.value) { showToast("الرجاء اختيار الكمية"); quantity.focus(); return; }
      if (!imageInput.files[0]) { showToast("الرجاء اختيار صورة"); return; }
      
      showToast("جاري رفع الصورة...");
      const reader = new FileReader();
      reader.onload = function(e) {
        const newReport = {
          id: Date.now(),
          address: address.value.trim(),
          quantity: quantity.value,
          wasteType: wasteType.value,
          image: e.target.result,
          date: new Date().toLocaleDateString("ar-DZ"),
          time: new Date().toLocaleTimeString("ar-DZ"),
          user: userData ? userData.firstName + " " + userData.lastName : "مستخدم"
        };
        reports.push(newReport);
        localStorage.setItem("reports", JSON.stringify(reports));
        if (reports.length > 0 && reports.length % 50 === 0) {
          balance += 1000;
          localStorage.setItem("balance", balance);
          showToast("مبروك! حصلت على 1000 دينار جزائري");
        } else {
          showToast("تم إرسال البلاغ بنجاح");
        }
        address.value = "";
        quantity.value = "صغير";
        wasteType.value = "خرسانة";
        imageInput.value = "";
        imagePreview.innerHTML = "";
        imagePreview.classList.remove("show");
        updateUserProfile();
        updateRewards();
        if (statsPage && statsPage.classList.contains("active")) updateStats();
      };
      reader.onerror = function() { showToast("حدث خطأ في قراءة الصورة"); };
      reader.readAsDataURL(imageInput.files[0]);
    });
  }
  
  // ===== إرسال طلب شاحنة مع صورة ودفع =====
  if (submitRequestBtn) {
    submitRequestBtn.addEventListener("click", function(event) {
      event.preventDefault();
      if (!userData) { showToast("الرجاء تسجيل الدخول أولا"); return; }
      if (!requestAddress.value.trim()) { showToast("الرجاء إدخال العنوان"); requestAddress.focus(); return; }
      if (!requestDate.value) { showToast("الرجاء اختيار التاريخ"); requestDate.focus(); return; }
      if (!requestImageInput || !requestImageInput.files[0]) { showToast("الرجاء رفع صورة للنفايات"); return; }
      if (!validatePaymentData()) return;
      
      let paymentDetails = {};
      switch(selectedPaymentMethod) {
        case "baridimob": paymentDetails = { phone: baridimobPhone ? baridimobPhone.value.trim() : "", code: baridimobCode ? baridimobCode.value.trim() : "" }; break;
        case "ccp": paymentDetails = { accountNumber: ccpNumber ? ccpNumber.value.trim() : "", key: ccpKey ? ccpKey.value.trim() : "" }; break;
        case "edahabia": paymentDetails = { cardNumber: edahabiaCard ? edahabiaCard.value.trim() : "", expiry: edahabiaExpiry ? edahabiaExpiry.value.trim() : "", cvv: edahabiaCvv ? edahabiaCvv.value.trim() : "" }; break;
        case "cash": paymentDetails = { note: "الدفع نقداً عند الاستلام" }; break;
      }
      
      showToast("جاري معالجة الطلب...");
      const reader = new FileReader();
      reader.onload = function(e) {
        const newRequest = {
          id: Date.now(),
          userId: userData.id || Date.now(),
          userName: userData.firstName + " " + userData.lastName,
          userPhone: userData.phone,
          address: requestAddress.value.trim(),
          wasteType: requestWasteType.value,
          quantity: requestQuantity.value,
          requestedTruckType: requestTruckType.value,
          date: requestDate.value,
          time: requestTime.value,
          notes: requestNotes.value,
          image: e.target.result,
          status: "pending",
          paymentMethod: selectedPaymentMethod,
          paymentDetails: paymentDetails,
          price: selectedQuantityPrice,
          createdAt: new Date().toISOString()
        };
        truckRequests.push(newRequest);
        localStorage.setItem("truckRequests", JSON.stringify(truckRequests));
        
        let methodName = "";
        switch(selectedPaymentMethod) {
          case "baridimob": methodName = "BaridiMob"; break;
          case "ccp": methodName = "CCP"; break;
          case "edahabia": methodName = "Edahabia"; break;
          case "cash": methodName = "نقدي عند الاستلام"; break;
          default: methodName = "نقدي عند الاستلام";
        }
        showToast("تم إرسال الطلب بنجاح!\n المبلغ: " + selectedQuantityPrice + " دج\nطريقة الدفع: " + methodName);
        
        requestAddress.value = "";
        requestWasteType.value = "خرسانة";
        requestQuantity.value = "صغير";
        requestTruckType.value = "أي نوع";
        requestNotes.value = "";
        requestImageInput.value = "";
        requestImagePreview.innerHTML = "";
        requestImagePreview.classList.remove("show");
        if (baridimobPhone) baridimobPhone.value = "";
        if (baridimobCode) baridimobCode.value = "";
        if (ccpNumber) ccpNumber.value = "";
        if (ccpKey) ccpKey.value = "";
        if (edahabiaCard) edahabiaCard.value = "";
        if (edahabiaExpiry) edahabiaExpiry.value = "";
        if (edahabiaCvv) edahabiaCvv.value = "";
        
        updatePriceByQuantity();
        updateStats();
        showPage("myRequests");
      };
      reader.readAsDataURL(requestImageInput.files[0]);
    });
  }
  
  // ===== تحميل الطلبات =====
  function loadRequests() {
    if (!pendingRequests || !acceptedRequests || !completedRequests) return;
    const userRequests = truckRequests.filter(function(r) {
      return r.userName === (userData.firstName + " " + userData.lastName) || r.userPhone === userData.phone;
    });
    const pending = userRequests.filter(function(r) { return r.status === "pending"; });
    const accepted = userRequests.filter(function(r) { return r.status === "accepted"; });
    const completed = userRequests.filter(function(r) { return r.status === "completed"; });
    
    pendingRequests.innerHTML = pending.length === 0 ? '<p class="no-data">لا توجد طلبات معلقة</p>' : pending.map(r => createRequestCard(r, true)).join('');
    acceptedRequests.innerHTML = accepted.length === 0 ? '<p class="no-data">لا توجد طلبات مقبولة</p>' : accepted.map(r => createRequestCard(r)).join('');
    completedRequests.innerHTML = completed.length === 0 ? '<p class="no-data">لا توجد طلبات منجزة</p>' : completed.map(r => createRequestCard(r)).join('');
  }
  
  // ===== إنشاء بطاقة طلب =====
  function createRequestCard(request, showActions) {
    let methodName = "";
    switch(request.paymentMethod) {
      case "baridimob": methodName = "BaridiMob"; break;
      case "ccp": methodName = "CCP"; break;
      case "edahabia": methodName = "Edahabia"; break;
      case "cash": methodName = "نقدي عند الاستلام"; break;
      default: methodName = request.paymentMethod || "غير محدد";
    }
    return '<div class="request-card status-' + request.status + '">' +
      '<div class="request-header">' +
        '<span class="request-id">طلب #' + request.id.toString().slice(-6) + '</span>' +
        '<span class="request-status status-' + request.status + '">' + getStatusText(request.status) + '</span>' +
      '</div>' +
      '<div class="request-body">' +
        '<p><strong> العنوان:</strong> ' + request.address + '</p>' +
        '<p><strong> نوع المخلفات:</strong> ' + request.wasteType + '</p>' +
        '<p><strong> الكمية:</strong> ' + request.quantity + '</p>' +
        '<p><strong> نوع الشاحنة:</strong> ' + request.requestedTruckType + '</p>' +
        '<p><strong>التاريخ:</strong> ' + request.date + ' الساعة ' + request.time + '</p>' +
        (request.notes ? '<p><strong> ملاحظات:</strong> ' + request.notes + '</p>' : '') +
        '<p><strong> الهاتف:</strong> ' + request.userPhone + '</p>' +
        (request.price ? '<p><strong> السعر:</strong> ' + request.price + ' دج</p>' : '') +
        (request.paymentMethod ? '<p><strong> طريقة الدفع:</strong> ' + methodName + '</p>' : '') +
      '</div>' +
      (showActions ? '<div class="request-actions"><button class="cancel-request-btn" onclick="cancelRequest(' + request.id + ')" style="background:none; border:1px solid #ef6c6c; color:#ef6c6c; padding:6px 14px; border-radius:30px; cursor:pointer; font-size:11px; margin-top:10px;"> إلغاء الطلب</button></div>' : '') +
    '</div>';
  }
  
  function getStatusText(status) {
    if (status === "pending") return "معلق";
    if (status === "accepted") return "مقبول";
    if (status === "completed") return "منجز";
    return status;
  }
  
  // ===== تحميل الشاحنات المتاحة =====
  function loadAvailableTrucks() {
    if (!availableTrucksList) return;
    var filter = filterTruckType ? filterTruckType.value : "الكل";
    var filteredTrucks = trucks.filter(function(t) { return t.available === true; });
    if (filter !== "الكل") {
      filteredTrucks = filteredTrucks.filter(function(t) { return t.type === filter; });
    }
    if (filteredTrucks.length === 0) {
      availableTrucksList.innerHTML = '<p class="no-data">لا توجد شاحنات متاحة حاليا</p>';
    } else {
      availableTrucksList.innerHTML = filteredTrucks.map(function(truck) {
        return '<div class="truck-card">' +
          '<div class="truck-icon"></div>' +
          '<div class="truck-info">' +
            '<h4>' + truck.ownerName + '</h4>' +
            '<p> ' + getIcon("phone") + ' ' + truck.phone + '</p>' +
            '<p> ' + truck.type + ' - لوحة: ' + truck.plate + '</p>' +
            '<div class="truck-rating"> ' + (truck.rating || 0) + '</div>' +
          '</div>' +
          '<button class="contact-truck-btn" onclick="contactTruck(\'' + truck.phone + '\')" style="background:#2d6a4f; color:white; border:none; padding:8px 18px; border-radius:30px; cursor:pointer; font-size:11px;"> اتصال</button>' +
        '</div>';
      }).join('');
    }
  }
  
  if (filterTruckType) {
    filterTruckType.addEventListener("change", loadAvailableTrucks);
  }
  
  window.contactTruck = function(phone) {
    showToast("رقم الشاحنة: " + phone);
  };
  
  window.cancelRequest = function(requestId) {
    var index = -1;
    for (var i = 0; i < truckRequests.length; i++) {
      if (truckRequests[i].id === requestId) {
        index = i;
        break;
      }
    }
    if (index !== -1 && truckRequests[index].status === "pending") {
      truckRequests.splice(index, 1);
      localStorage.setItem("truckRequests", JSON.stringify(truckRequests));
      showToast("تم إلغاء الطلب");
      loadRequests();
      updateStats();
    } else {
      showToast("لا يمكن إلغاء هذا الطلب");
    }
  };
  
  // ===== تحديث المكافآت =====
  function updateRewards() {
    if (count) count.textContent = reports.length;
    if (money) money.textContent = balance;
    if (remaining) {
      var nextReward = 50 - (reports.length % 50);
      remaining.textContent = nextReward === 50 ? 0 : nextReward;
    }
    if (progressFill) {
      var progress = (reports.length % 50) * 2;
      progressFill.style.width = progress + "%";
    }
  }
  
  // ===== تحديث الإحصائيات =====
  function updateStats() {
    if (totalReports) totalReports.textContent = reports.length;
    if (totalBalance) totalBalance.textContent = balance;
    if (totalTruckRequests) totalTruckRequests.textContent = truckRequests.length;
    var completedCount = 0;
    for (var i = 0; i < truckRequests.length; i++) {
      if (truckRequests[i].status === "completed") completedCount++;
    }
    if (completedRequestsCount) completedRequestsCount.textContent = completedCount;
    
    var totalQuantity = 0;
    for (var j = 0; j < reports.length; j++) {
      totalQuantity += getQuantityValue(reports[j].quantity);
    }
    if (avgQuantity) {
      var avg = reports.length ? (totalQuantity / reports.length).toFixed(1) : 0;
      avgQuantity.textContent = avg;
    }
    
    var wasteStats = { خرسانة: 0, طوب: 0, أخشاب: 0, حجارة: 0, رمل: 0, حديد: 0 };
    for (var k = 0; k < reports.length; k++) {
      if (wasteStats.hasOwnProperty(reports[k].wasteType)) {
        wasteStats[reports[k].wasteType]++;
      }
    }
    if (concreteCount) concreteCount.textContent = wasteStats.خرسانة;
    if (brickCount) brickCount.textContent = wasteStats.طوب;
    if (woodCount) woodCount.textContent = wasteStats.أخشاب;
    if (stoneCount) stoneCount.textContent = wasteStats.حجارة;
    
    var total = reports.length || 1;
    if (concretePercent) concretePercent.style.width = ((wasteStats.خرسانة / total) * 100) + "%";
    if (brickPercent) brickPercent.style.width = ((wasteStats.طوب / total) * 100) + "%";
    if (woodPercent) woodPercent.style.width = ((wasteStats.أخشاب / total) * 100) + "%";
    if (stonePercent) stonePercent.style.width = ((wasteStats.حجارة / total) * 100) + "%";
    
    displayRecentReports();
  }
  
  // ===== عرض آخر البلاغات =====
  function displayRecentReports() {
    if (!recentReports) return;
    var lastThree = reports.slice().reverse().slice(0, 3);
    if (lastThree.length === 0) {
      recentReports.innerHTML = '<p class="no-data">لا توجد بلاغات بعد</p>';
      return;
    }
    recentReports.innerHTML = lastThree.map(function(report) {
      return '<div class="recent-report-item" style="background:white; padding:12px; border-radius:22px; display:flex; align-items:center; gap:12px; margin-bottom:10px;">' +
        '<img src="' + report.image + '" class="report-thumb" alt="صورة البلاغ" style="width:52px; height:52px; border-radius:16px; object-fit:cover;">' +
        '<div class="report-details">' +
          '<h4 style="font-size:13px; margin-bottom:4px; color:#1b4332;">' + (report.address.substring(0, 20) + (report.address.length > 20 ? '...' : '')) + '</h4>' +
          '<p style="font-size:11px; color:#8bbaa3;">' + report.quantity + ' • ' + report.wasteType + '</p>' +
          '<p style="font-size:11px; color:#8bbaa3;">' + report.date + '</p>' +
        '</div>' +
        '<span class="report-type" style="margin-right:auto; padding:4px 10px; background:#e8f5e9; color:#2d6a4f; border-radius:25px; font-size:10px;">' + report.wasteType + '</span>' +
      '</div>';
    }).join('');
  }
  
  // ===== تركيز الخريطة على عين السمارة =====
  function focusMapOnAinSmara() {
    var mapFrame = document.querySelector('.mapFrame');
    if (mapFrame) {
      mapFrame.src = "https://www.openstreetmap.org/export/embed.html?bbox=6.485,36.257,6.525,36.277&amp;layer=mapnik&amp;marker=36.2674,6.50135&amp;lang=ar";
    }
  }
  
  // ===== إظهار رسالة Toast =====
  function showToast(message) {
    if (!toast) return;
    toast.textContent = message;
    toast.style.display = "block";
    setTimeout(function() {
      toast.style.display = "none";
    }, 3000);
  }
  
  // ===== التهيئة عند تحميل الصفحة =====
  function initialize() {
    initPaymentSystem();
    initMarketData();
    loadDemoData();
    
    if (userData) {
      app.classList.remove("hidden");
      login.classList.add("hidden");
      splash.classList.add("hidden");
      updateUserProfile();
      updateRewards();
      updateStats();
      showPage("home");
      setTimeout(focusMapOnAinSmara, 500);
    }
    if (statsPage && statsPage.classList.contains("active")) {
      updateStats();
    }
  }
  
  initialize();
});