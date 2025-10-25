

    const translations = {
      ar: {
        logo: "🛍️محلات ابو حمزة",
        search: "بحث",
        login: "👤 تسجيل دخول",
        cart: "🛒 السلة",
        home: "الصفحة الرئيسية",
        electronics: "الإلكترونيات",
        fashion: "الأزياء",
        perfumes: "العطور",
        about: "من نحن",
        contact: "اتصل بنا",
        rights: "جميع الحقوق محفوظة © 2025 محلات ابو حمزة"
      },
      en: {
        logo: "🛍️Abu Hamza Stores",
        search: "Search",
        login: "👤 Login",
        cart: "🛒 Cart",
        home: "Home",
        electronics: "Electronics",
        fashion: "Fashion",
        perfumes: "Perfumes",
        about: "About Us",
        contact: "Contact Us",
        rights: "All rights reserved © 2025 Abu Hamza Stores"
      }
    };

    const switcher = document.getElementById("languageSwitcher");

    switcher.addEventListener("change", (e) => {
      const lang = e.target.value;
      document.documentElement.lang = lang;
      document.documentElement.dir = lang === "ar" ? "rtl" : "ltr";

      // تغيير النصوص
      document.querySelectorAll("[data-lang]").forEach(el => {
        const key = el.getAttribute("data-lang");
        el.textContent = translations[lang][key];
      });

      // تحديث placeholder لحقل البحث
      const searchInput = document.getElementById("searchInput");
      searchInput.placeholder = lang === "ar"
        ? searchInput.dataset.placeholderAr
        : searchInput.dataset.placeholderEn;
    });
