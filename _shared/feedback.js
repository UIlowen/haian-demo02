(function () {
  if (window.miniToast && window.miniConfirm) return;

  let toastEl = null;
  let toastTimer = null;
  let maskEl = null;
  let confirmTextEl = null;
  let confirmOkHandler = null;
  let confirmCancelHandler = null;

  function ensureUI() {
    if (!document.getElementById("mini-feedback-style")) {
      const style = document.createElement("style");
      style.id = "mini-feedback-style";
      style.textContent = `
        .mini-toast {
          position: fixed;
          left: 50%;
          bottom: 96px;
          transform: translate(-50%, 18px);
          max-width: 84%;
          padding: 10px 14px;
          border-radius: 999px;
          background: rgba(24, 48, 37, 0.92);
          color: #fff;
          font-size: 12px;
          font-weight: 600;
          line-height: 1.35;
          opacity: 0;
          visibility: hidden;
          transition: all 0.2s ease;
          z-index: 9999;
          text-align: center;
          pointer-events: none;
          box-shadow: 0 10px 24px rgba(17, 35, 26, 0.28);
        }
        .mini-toast.show {
          opacity: 1;
          visibility: visible;
          transform: translate(-50%, 0);
        }
        .mini-confirm-mask {
          position: fixed;
          inset: 0;
          background: rgba(16, 34, 25, 0.38);
          display: none;
          align-items: center;
          justify-content: center;
          z-index: 10000;
          padding: 18px;
        }
        .mini-confirm-mask.show {
          display: flex;
        }
        .mini-confirm {
          width: min(320px, 92vw);
          background: #fff;
          border-radius: 16px;
          border: 1px solid #dfece4;
          box-shadow: 0 14px 36px rgba(17, 35, 26, 0.24);
          padding: 16px 14px 12px;
        }
        .mini-confirm-title {
          font-size: 16px;
          font-weight: 700;
          color: #173227;
          line-height: 1.25;
        }
        .mini-confirm-desc {
          margin-top: 8px;
          font-size: 13px;
          color: #506e5f;
          line-height: 1.45;
        }
        .mini-confirm-actions {
          margin-top: 14px;
          display: grid;
          grid-template-columns: 1fr 1fr;
          gap: 8px;
        }
        .mini-confirm-btn {
          border: none;
          border-radius: 999px;
          min-height: 36px;
          padding: 0 12px;
          font-size: 12px;
          font-weight: 700;
        }
        .mini-confirm-btn.cancel {
          background: #eef4f0;
          color: #466354;
        }
        .mini-confirm-btn.ok {
          background: linear-gradient(90deg, #2fb56d, #4fc985);
          color: #fff;
        }
      `;
      document.head.appendChild(style);
    }

    if (!toastEl) {
      toastEl = document.createElement("div");
      toastEl.className = "mini-toast";
      document.body.appendChild(toastEl);
    }

    if (!maskEl) {
      maskEl = document.createElement("div");
      maskEl.className = "mini-confirm-mask";
      maskEl.innerHTML = `
        <div class="mini-confirm" role="dialog" aria-modal="true">
          <div class="mini-confirm-title">操作确认</div>
          <div class="mini-confirm-desc"></div>
          <div class="mini-confirm-actions">
            <button type="button" class="mini-confirm-btn cancel">取消</button>
            <button type="button" class="mini-confirm-btn ok">确认</button>
          </div>
        </div>
      `;
      confirmTextEl = maskEl.querySelector(".mini-confirm-desc");
      const cancelBtn = maskEl.querySelector(".mini-confirm-btn.cancel");
      const okBtn = maskEl.querySelector(".mini-confirm-btn.ok");

      cancelBtn.addEventListener("click", () => closeConfirm(false));
      okBtn.addEventListener("click", () => closeConfirm(true));
      maskEl.addEventListener("click", (event) => {
        if (event.target === maskEl) closeConfirm(false);
      });

      document.body.appendChild(maskEl);
    }
  }

  function closeConfirm(confirmed) {
    if (!maskEl) return;
    maskEl.classList.remove("show");
    const okHandler = confirmOkHandler;
    const cancelHandler = confirmCancelHandler;
    confirmOkHandler = null;
    confirmCancelHandler = null;
    if (confirmed) {
      if (typeof okHandler === "function") okHandler();
    } else if (typeof cancelHandler === "function") {
      cancelHandler();
    }
  }

  function miniToast(message, duration) {
    ensureUI();
    toastEl.textContent = String(message || "");
    toastEl.classList.add("show");
    clearTimeout(toastTimer);
    toastTimer = setTimeout(() => {
      toastEl.classList.remove("show");
    }, Number(duration) > 0 ? Number(duration) : 1600);
  }

  function miniConfirm(message, onConfirm, onCancel) {
    ensureUI();
    confirmTextEl.textContent = String(message || "是否继续该操作？");
    confirmOkHandler = onConfirm;
    confirmCancelHandler = onCancel;
    maskEl.classList.add("show");
  }

  window.miniToast = miniToast;
  window.miniConfirm = miniConfirm;
})();
