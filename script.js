const openBtn = document.getElementById("open-dialog-btn");
const closeBtn = document.getElementById("close-btn");
const overlay = document.getElementById("modal-overlay");
const modal = document.getElementById("modal-container");
const mainContent = document.getElementById("main-content");

let previousFocusedElement;

function showModal() {
  previousFocusedElement = document.activeElement;

  overlay.hidden = false;
  document.body.classList.add("modal-open");

  mainContent.setAttribute("inert", "true");

  modal.focus();

  document.addEventListener("keydown", handleKeyDown);
}

function hideModal() {
  overlay.hidden = true;
  document.body.classList.remove("modal-open");

  mainContent.removeAttribute("inert");

  document.removeEventListener("keydown", handleKeyDown);

  if (previousFocusedElement) {
    previousFocusedElement.focus();
  }
}

function handleKeyDown(e) {
  if (e.key === "Escape") {
    hideModal();
    return;
  }

  if (e.key !== "Tab") return;

  const focusableSelectors =
    'button:not([disabled]), input:not([disabled]), [tabindex]:not([tabindex="-1"])';
  const focusableElements = modal.querySelectorAll(focusableSelectors);

  if (focusableElements.length === 0) return;

  const firstElement = focusableElements[0];
  const lastElement = focusableElements[focusableElements.length - 1];

  if (e.shiftKey) {
    if (document.activeElement === firstElement) {
      lastElement.focus();
      e.preventDefault();
    }
  } else {
    if (document.activeElement === lastElement) {
      firstElement.focus();
      e.preventDefault();
    }
  }
}

openBtn.addEventListener("click", showModal);
closeBtn.addEventListener("click", hideModal);

overlay.addEventListener("click", function (e) {
  if (e.target === overlay) {
    hideModal();
  }
});
