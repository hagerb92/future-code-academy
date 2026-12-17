// ==========================================
// بداية ملف الجافاسكريبت - أكاديمية كود المستقبل التقنية
// ==========================================

document.addEventListener("DOMContentLoaded", () => {
  // رقم واتساب الأكاديمية بالصيغة الدولية المعتمدة لروابط wa.me
  const whatsappNumber = "966593692409";

  // ==========================================
  // 1. العداد التنازلي الحي مع حركة نبض عند تغير الثواني
  // ==========================================
  const targetDate = new Date("December 31, 2026 23:59:59").getTime();
  const daysEl = document.getElementById("days");
  const hoursEl = document.getElementById("hours");
  const minutesEl = document.getElementById("minutes");
  const secondsEl = document.getElementById("seconds");

  function pulseElement(el) {
    if (!el) return;
    el.classList.remove("tick-pulse");
    void el.offsetWidth; // إعادة تشغيل الأنيميشن بسلاسة
    el.classList.add("tick-pulse");
  }

  function updateCountdown() {
    if (!daysEl || !hoursEl || !minutesEl || !secondsEl) return;

    const now = new Date().getTime();
    const diff = targetDate - now;

    if (diff > 0) {
      const days = String(Math.floor(diff / (1000 * 60 * 60 * 24))).padStart(2, "0");
      const hours = String(Math.floor((diff % (1000 * 60 * 60 * 24)) / (1000 * 60 * 60))).padStart(2, "0");
      const minutes = String(Math.floor((diff % (1000 * 60 * 60)) / (1000 * 60))).padStart(2, "0");
      const seconds = String(Math.floor((diff % (1000 * 60)) / 1000)).padStart(2, "0");

      if (daysEl.textContent !== days) {
        daysEl.textContent = days;
        pulseElement(daysEl);
      }
      if (hoursEl.textContent !== hours) {
        hoursEl.textContent = hours;
        pulseElement(hoursEl);
      }
      if (minutesEl.textContent !== minutes) {
        minutesEl.textContent = minutes;
        pulseElement(minutesEl);
      }
      if (secondsEl.textContent !== seconds) {
        secondsEl.textContent = seconds;
        pulseElement(secondsEl);
      }
    } else {
      daysEl.textContent = "00";
      hoursEl.textContent = "00";
      minutesEl.textContent = "00";
      secondsEl.textContent = "00";
    }
  }

  updateCountdown();
  setInterval(updateCountdown, 1000);
  // نهاية العداد التنازلي الحي

  // ==========================================
  // 2. تبديل العملات الثلاث في قسم الباقات
  // ==========================================
  const currBtns = document.querySelectorAll(".curr-btn");
  const priceVals = document.querySelectorAll(".price-box .val");
  const currencyNote = document.getElementById("currencyNote");

  const notes = {
    sar: "الأسعار بالريال السعودي (SAR)",
    sdg: "باقة دعم الطلاب السودانيين بالجنيه السوداني (SDG) — متاح الدفع على دفعتين",
    usd: "باقة دعم الطلاب السودانيين بالخارج بالدولار الأمريكي (USD)"
  };

  currBtns.forEach((btn) => {
    btn.addEventListener("click", () => {
      currBtns.forEach((b) => b.classList.remove("active"));
      btn.classList.add("active");

      const curr = btn.getAttribute("data-currency");
      if (currencyNote && notes[curr]) {
        currencyNote.textContent = notes[curr];
      }

      priceVals.forEach((el) => {
        const newVal = el.getAttribute(`data-${curr}`);
        if (newVal) {
          el.textContent = newVal;
          pulseElement(el);
        }
      });
    });
  });
  // نهاية تبديل العملات

  // ==========================================
  // 3. زر اختيار الدورة ينقل للنموذج ويحددها تلقائياً
  // ==========================================
  const selectCourseBtns = document.querySelectorAll(".select-course-btn");
  const courseSelect = document.getElementById("courseSelect");
  const registerSection = document.getElementById("register");

  selectCourseBtns.forEach((btn) => {
    btn.addEventListener("click", () => {
      const courseName = btn.getAttribute("data-course");
      if (courseSelect && courseName) {
        courseSelect.value = courseName;
      }
      if (registerSection) {
        registerSection.scrollIntoView({ behavior: "smooth" });
      }
    });
  });
  // نهاية اختيار الدورة التلقائي

  // ==========================================
  // 4. إرسال نموذج الحجز مباشرة إلى واتساب الأكاديمية
  // ==========================================
  const bookingForm = document.getElementById("bookingForm");
  if (bookingForm) {
    bookingForm.addEventListener("submit", (e) => {
      e.preventDefault();

      const nameInput = document.getElementById("fullName");
      const phoneInput = document.getElementById("phone");
      const certSelect = document.getElementById("certType");

      const name = nameInput ? nameInput.value.trim() : "";
      const phone = phoneInput ? phoneInput.value.trim() : "";
      const course = courseSelect ? courseSelect.value : "";
      const cert = certSelect ? certSelect.value : "";

      const rawMessage =
        `مرحباً أكاديمية كود المستقبل، أرغب في حجز مقعد:\n` +
        `- الاسم: ${name}\n` +
        `- جوال الطالب: ${phone}\n` +
        `- الدورة: ${course}\n` +
        `- نوع الشهادة: ${cert}`;

      const whatsappUrl = `https://wa.me/${whatsappNumber}?text=${encodeURIComponent(rawMessage)}`;
      window.open(whatsappUrl, "_blank", "noopener,noreferrer");
    });
  }
  // نهاية إرسال نموذج الحجز إلى الواتساب

  // ==========================================
  // 5. الأسئلة الشائعة (Accordion)
  // ==========================================
  const faqQuestions = document.querySelectorAll(".faq-question");

  faqQuestions.forEach((q) => {
    q.addEventListener("click", () => {
      const item = q.parentElement;
      if (!item) return;

      item.classList.toggle("open");
      const sign = q.querySelector(".faq-icon");
      if (sign) {
        sign.textContent = item.classList.contains("open") ? "−" : "+";
      }
    });
  });
  // نهاية الأسئلة الشائعة

  // ==========================================
  // 6. نافذة واتساب التفاعلية السريعة
  // ==========================================
  const waFloatBtn = document.getElementById("waFloatBtn");
  const waPopup = document.getElementById("waPopup");
  const waCloseBtn = document.getElementById("waCloseBtn");
  const waTags = document.querySelectorAll(".wa-tag");
  const waQuickForm = document.getElementById("waQuickForm");
  const waCustomMsg = document.getElementById("waCustomMsg");

  if (waFloatBtn && waPopup) {
    waFloatBtn.addEventListener("click", () => {
      waPopup.classList.toggle("open");
    });
  }

  if (waCloseBtn && waPopup) {
    waCloseBtn.addEventListener("click", () => {
      waPopup.classList.remove("open");
    });
  }

  waTags.forEach((tag) => {
    tag.addEventListener("click", () => {
      const msg = tag.getAttribute("data-msg") || "";
      window.open(`https://wa.me/${whatsappNumber}?text=${encodeURIComponent(msg)}`, "_blank", "noopener,noreferrer");
    });
  });

  if (waQuickForm && waCustomMsg) {
    waQuickForm.addEventListener("submit", (e) => {
      e.preventDefault();
      const text = waCustomMsg.value.trim();
      if (!text) return;
      window.open(`https://wa.me/${whatsappNumber}?text=${encodeURIComponent(text)}`, "_blank", "noopener,noreferrer");
      waCustomMsg.value = "";
    });
  }
  // نهاية نافذة واتساب التفاعلية

  // ==========================================
  // 7. حركة الظهور التدريجي عند التمرير (Scroll Reveal)
  // ==========================================
  const revealItems = document.querySelectorAll(".reveal-item");

  if ("IntersectionObserver" in window) {
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add("is-visible");
            observer.unobserve(entry.target);
          }
        });
      },
      { threshold: 0.12 }
    );

    revealItems.forEach((el) => observer.observe(el));
  } else {
    revealItems.forEach((el) => el.classList.add("is-visible"));
  }
  // نهاية حركة الظهور التدريجي
});

// ==========================================
// نهاية ملف الجافاسكريبت
// ==========================================
