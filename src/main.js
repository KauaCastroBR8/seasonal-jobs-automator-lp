import { SITE_CONFIG } from "./config.js";

document.addEventListener("DOMContentLoaded", () => {
  // 1. Inicializa ícones Lucide
  if (window.lucide) {
    window.lucide.createIcons();
  }

  // 2. Injeta configurações centralizadas (Link Kiwify e Preços)
  document.querySelectorAll("[data-checkout-link]").forEach((el) => {
    el.setAttribute("href", SITE_CONFIG.checkoutUrl);
  });

  document.querySelectorAll("[data-current-price]").forEach((el) => {
    el.textContent = SITE_CONFIG.currentPrice;
  });

  document.querySelectorAll("[data-original-price]").forEach((el) => {
    el.textContent = SITE_CONFIG.originalPrice;
  });

  const installmentsEl = document.querySelector("[data-installments]");
  if (installmentsEl) {
    installmentsEl.textContent = SITE_CONFIG.installmentsNote;
  }

  // 3. Menu Mobile
  const mobileBtn = document.getElementById("mobile-menu-btn");
  const navLinks = document.getElementById("nav-links");

  if (mobileBtn && navLinks) {
    mobileBtn.addEventListener("click", () => {
      navLinks.classList.toggle("open");
    });

    navLinks.querySelectorAll("a").forEach((link) => {
      link.addEventListener("click", () => navLinks.classList.remove("open"));
    });
  }

  // 4. Acordeão FAQ
  document.querySelectorAll(".faq-question").forEach((btn) => {
    btn.addEventListener("click", () => {
      const item = btn.parentElement;
      const answer = item.querySelector(".faq-answer");
      const isOpen = item.classList.contains("open");

      // Fecha os outros itens
      document.querySelectorAll(".faq-item").forEach((other) => {
        other.classList.remove("open");
        other.querySelector(".faq-question").setAttribute("aria-expanded", "false");
        other.querySelector(".faq-answer").style.maxHeight = null;
      });

      if (!isOpen) {
        item.classList.add("open");
        btn.setAttribute("aria-expanded", "true");
        answer.style.maxHeight = answer.scrollHeight + "px";
      }
    });
  });

  // 5. Simulação Interativa do Mockup Windows
  const step1 = document.getElementById("pipe-step-1");
  const step2 = document.getElementById("pipe-step-2");
  const step3 = document.getElementById("pipe-step-3");
  const logEl = document.getElementById("terminal-log");
  const statusBadge = document.getElementById("sim-status-badge");
  const replayBtn = document.getElementById("replay-sim-btn");

  function runSimulation() {
    [step1, step2, step3].forEach((s) => s && s.classList.remove("active"));
    if (statusBadge) statusBadge.textContent = "Processando...";
    if (logEl) logEl.textContent = "Log: Consultando vagas ativas em SeasonalJobs.dol.gov...";

    setTimeout(() => {
      step1?.classList.add("active");
      if (logEl) logEl.textContent = "Log: Vaga ETA identificada. Analisando currículo PDF com IA...";
    }, 450);

    setTimeout(() => {
      step2?.classList.add("active");
      if (logEl) logEl.textContent = "Log: Carta de apresentação gerada. Autenticando SMTP Gmail...";
    }, 1150);

    setTimeout(() => {
      step3?.classList.add("active");
      if (statusBadge) statusBadge.textContent = "Concluído";
      if (logEl) logEl.textContent = "Log: Candidatura enviada com sucesso • Sem duplicidade.";
    }, 1850);
  }

  replayBtn?.addEventListener("click", runSimulation);
});