/* =========================================================
   F Hasan Production — shared behaviour
   - accessible mobile navigation
   - portfolio category filter
   - before/after demonstration slider
   - contact form validation + WhatsApp handoff
   ========================================================= */

(() => {
  "use strict";

  const WHATSAPP_NUMBER = "6283189578421";
  const EMAIL_ADDRESS = "cukakamu55@gmail.com";

  /* ---------- Footer year ---------- */
  const year = String(new Date().getFullYear());
  document.querySelectorAll("[data-year]").forEach((node) => {
    node.textContent = year;
  });

  /* ---------- Mobile navigation ---------- */
  const menuToggle = document.querySelector("[data-menu-toggle]");
  const mobileMenu = document.getElementById("mobile-menu");

  if (menuToggle && mobileMenu) {
    const setMenuOpen = (open) => {
      menuToggle.setAttribute("aria-expanded", String(open));
      menuToggle.setAttribute(
        "aria-label",
        open ? "Tutup menu navigasi" : "Buka menu navigasi"
      );
      mobileMenu.hidden = !open;
      mobileMenu.classList.toggle("is-open", open);
    };

    setMenuOpen(false);

    menuToggle.addEventListener("click", () => {
      const isOpen = menuToggle.getAttribute("aria-expanded") === "true";
      setMenuOpen(!isOpen);

      if (!isOpen) {
        const firstLink = mobileMenu.querySelector("a");
        if (firstLink) firstLink.focus();
      }
    });

    mobileMenu.querySelectorAll("a").forEach((link) => {
      link.addEventListener("click", () => setMenuOpen(false));
    });

    document.addEventListener("keydown", (event) => {
      if (
        event.key === "Escape" &&
        menuToggle.getAttribute("aria-expanded") === "true"
      ) {
        setMenuOpen(false);
        menuToggle.focus();
      }
    });

    document.addEventListener("click", (event) => {
      if (menuToggle.getAttribute("aria-expanded") !== "true") return;
      if (
        !mobileMenu.contains(event.target) &&
        !menuToggle.contains(event.target)
      ) {
        setMenuOpen(false);
      }
    });

    const desktopQuery = window.matchMedia("(min-width: 861px)");
    const handleDesktopChange = (event) => {
      if (event.matches) setMenuOpen(false);
    };

    if (typeof desktopQuery.addEventListener === "function") {
      desktopQuery.addEventListener("change", handleDesktopChange);
    } else if (typeof desktopQuery.addListener === "function") {
      desktopQuery.addListener(handleDesktopChange);
    }
  }

  /* ---------- Portfolio filter ---------- */
  const filterGroup = document.querySelector("[data-portfolio-filters]");
  const portfolioGrid = document.querySelector("[data-portfolio-grid]");
  const portfolioEmpty = document.querySelector("[data-portfolio-empty]");
  const portfolioCount = document.querySelector("[data-portfolio-count]");

  if (filterGroup && portfolioGrid) {
    const filterButtons = Array.from(
      filterGroup.querySelectorAll("[data-filter]")
    );
    const portfolioCards = Array.from(
      portfolioGrid.querySelectorAll("[data-category]")
    );

    const applyFilter = (filter) => {
      let visibleCount = 0;

      portfolioCards.forEach((card) => {
        const matches = filter === "all" || card.dataset.category === filter;
        card.hidden = !matches;
        if (matches) visibleCount += 1;
      });

      filterButtons.forEach((button) => {
        button.setAttribute(
          "aria-pressed",
          String(button.dataset.filter === filter)
        );
      });

      if (portfolioEmpty) portfolioEmpty.hidden = visibleCount !== 0;

      if (portfolioCount) {
        portfolioCount.textContent =
          visibleCount === 1
            ? "1 contoh ditampilkan"
            : `${visibleCount} contoh ditampilkan`;
      }
    };

    filterButtons.forEach((button) => {
      button.addEventListener("click", () => {
        applyFilter(button.dataset.filter || "all");
      });
    });

    applyFilter("all");
  }

  /* ---------- Before/after demonstration slider ---------- */
  document.querySelectorAll("[data-ba-slider]").forEach((slider) => {
    const range = slider.querySelector("[data-ba-range]");
    if (!range) return;

    const updateSlider = () => {
      const value = Number(range.value);
      const safeValue = Number.isFinite(value)
        ? Math.min(100, Math.max(0, value))
        : 50;

      slider.style.setProperty("--pos", `${safeValue}%`);
      range.setAttribute(
        "aria-valuetext",
        `${safeValue}% tampilan sesudah, ${100 - safeValue}% tampilan sebelum`
      );
    };

    range.addEventListener("input", updateSlider);
    updateSlider();
  });

  /* ---------- Contact form ---------- */
  const contactForm = document.querySelector("[data-contact-form]");

  if (contactForm) {
    const statusBox = contactForm.querySelector("[data-form-status]");
    const fields = {
      name: contactForm.querySelector("#contact-name"),
      phone: contactForm.querySelector("#contact-phone"),
      category: contactForm.querySelector("#contact-category"),
      message: contactForm.querySelector("#contact-message"),
    };

    const setFieldError = (field, message) => {
      if (!field) return;
      const errorNode = contactForm.querySelector(
        `[data-error-for="${field.id}"]`
      );
      if (errorNode) errorNode.textContent = message;
      field.setAttribute("aria-invalid", message ? "true" : "false");
    };

    const getCategoryLabel = () => {
      if (!fields.category || !fields.category.value) return "";
      const option = fields.category.options[fields.category.selectedIndex];
      return option ? option.textContent.trim() : fields.category.value;
    };

    const validateForm = () => {
      let firstInvalid = null;

      const markInvalid = (field) => {
        if (!firstInvalid && field) firstInvalid = field;
      };

      const nameValue = fields.name ? fields.name.value.trim() : "";
      let nameError = "";
      if (!nameValue) {
        nameError = "Nama wajib diisi.";
      } else if (nameValue.length < 2) {
        nameError = "Nama minimal 2 karakter.";
      } else if (nameValue.length > 80) {
        nameError = "Nama maksimal 80 karakter.";
      }
      setFieldError(fields.name, nameError);
      if (nameError) markInvalid(fields.name);

      const phoneValue = fields.phone ? fields.phone.value.trim() : "";
      const phoneDigits = phoneValue.replace(/\D/g, "");
      let phoneError = "";
      if (!phoneValue) {
        phoneError = "Nomor WhatsApp wajib diisi.";
      } else if (phoneDigits.length < 8 || phoneDigits.length > 15) {
        phoneError = "Masukkan nomor WhatsApp yang valid (8–15 digit).";
      }
      setFieldError(fields.phone, phoneError);
      if (phoneError) markInvalid(fields.phone);

      const categoryValue = fields.category ? fields.category.value : "";
      let categoryError = "";
      if (!categoryValue) {
        categoryError = "Pilih kategori layanan.";
      }
      setFieldError(fields.category, categoryError);
      if (categoryError) markInvalid(fields.category);

      const messageValue = fields.message ? fields.message.value.trim() : "";
      let messageError = "";
      if (!messageValue) {
        messageError = "Jelaskan kebutuhan Anda.";
      } else if (messageValue.length < 10) {
        messageError = "Tuliskan kebutuhan minimal 10 karakter.";
      } else if (messageValue.length > 1500) {
        messageError = "Kebutuhan maksimal 1500 karakter.";
      }
      setFieldError(fields.message, messageError);
      if (messageError) markInvalid(fields.message);

      return firstInvalid;
    };

    const setStatus = (type, text) => {
      if (!statusBox) return;
      statusBox.className = `form-status ${type}`;
      statusBox.textContent = text;
    };

    contactForm.addEventListener("submit", (event) => {
      event.preventDefault();

      const firstInvalid = validateForm();

      if (firstInvalid) {
        setStatus("error", "Periksa kembali kolom yang ditandai.");
        firstInvalid.focus();
        return;
      }

      const nameValue = fields.name.value.trim();
      const phoneValue = fields.phone.value.trim();
      const categoryLabel = getCategoryLabel();
      const messageValue = fields.message.value.trim();

      const messageText = [
        "Halo F Hasan Production, saya ingin berkonsultasi.",
        "",
        `Nama: ${nameValue}`,
        `Nomor WhatsApp: ${phoneValue}`,
        `Kategori layanan: ${categoryLabel}`,
        "",
        "Kebutuhan:",
        messageValue,
        "",
        "Saya menghubungi melalui halaman Kontak di fhasan.my.id.",
      ].join("\n");

      const waUrl = `https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(
        messageText
      )}`;
      const mailUrl = `mailto:${EMAIL_ADDRESS}?subject=${encodeURIComponent(
        `Konsultasi: ${categoryLabel}`
      )}&body=${encodeURIComponent(messageText)}`;

      const launchLink = document.createElement("a");
      launchLink.href = waUrl;
      launchLink.target = "_blank";
      launchLink.rel = "noopener noreferrer";
      document.body.appendChild(launchLink);
      launchLink.click();
      launchLink.remove();

      if (statusBox) {
        statusBox.className = "form-status success";
        statusBox.textContent = "";

        const primary = document.createElement("p");
        primary.textContent =
          "WhatsApp dibuka di tab baru. Pesan belum terkirim sampai Anda menekan tombol Kirim di WhatsApp.";

        const secondary = document.createElement("p");
        secondary.className = "small";

        const waFallback = document.createElement("a");
        waFallback.href = waUrl;
        waFallback.target = "_blank";
        waFallback.rel = "noopener noreferrer";
        waFallback.textContent = "Buka WhatsApp lagi";

        const mailFallback = document.createElement("a");
        mailFallback.href = mailUrl;
        mailFallback.textContent = "Kirim lewat email";

        secondary.append(
          waFallback,
          document.createTextNode(" \u00b7 "),
          mailFallback
        );
        statusBox.append(primary, secondary);
      }
    });

    Object.values(fields).forEach((field) => {
      if (!field) return;
      field.addEventListener("input", () => {
        if (field.getAttribute("aria-invalid") === "true") {
          setFieldError(field, "");
        }
      });
      field.addEventListener("change", () => {
        if (field.getAttribute("aria-invalid") === "true") {
          setFieldError(field, "");
        }
      });
    });
  }
})();
