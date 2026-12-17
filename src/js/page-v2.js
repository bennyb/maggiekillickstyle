function initGallery(gallery) {
  const slides = [...gallery.querySelectorAll(".photo-gallery__slides img")];
  if (!slides.length) return;
  let current = Math.max(0, slides.findIndex((slide) => !slide.hidden));
  slides[current].hidden = false;
  if (slides.length === 1) return;

  const dots = document.createElement("div");
  dots.className = "photo-gallery__dots";

  function show(index) {
    current = (index + slides.length) % slides.length;
    slides.forEach((slide, i) => {
      slide.hidden = i !== current;
      dots.children[i].setAttribute("aria-pressed", String(i === current));
    });
  }

  slides.forEach((slide, i) => {
    const dot = document.createElement("button");
    dot.type = "button";
    dot.setAttribute("aria-label", `Photo ${i + 1} of ${slides.length}, ${slide.alt}`);
    dot.addEventListener("click", () => show(i));
    dots.append(dot);
  });
  gallery.append(dots);
  show(current);

  dots.addEventListener("keydown", (event) => {
    if (event.key !== "ArrowRight" && event.key !== "ArrowLeft") return;
    event.preventDefault();
    show(current + (event.key === "ArrowRight" ? 1 : -1));
    dots.children[current].focus();
  });

  let start;
  gallery.addEventListener("touchstart", (event) => {
    start = event.touches[0];
  }, { passive: true });
  gallery.addEventListener("touchend", (event) => {
    if (!start) return;
    const end = event.changedTouches[0];
    const dx = end.clientX - start.clientX;
    if (Math.abs(dx) > 40 && Math.abs(dx) > Math.abs(end.clientY - start.clientY)) {
      show(current + (dx < 0 ? 1 : -1));
    }
  });
}

function initProductOrder(form) {
  const status = form.querySelector(".product-order__status");
  form.addEventListener("change", () => {
    if (status) status.textContent = "";
  });
  form.addEventListener("submit", (event) => {
    event.preventDefault();
    const size = form.querySelector('input[name="size"]:checked');
    if (!size) return;

    const url = (size.dataset.stripeUrl || "").trim();
    if (url) {
      window.location.assign(url);
    } else if (status) {
      status.textContent = `Size ${size.value} selected. Checkout is not connected in this preview.`;
    }
  });
}

// Resolve each fragment locally even when MODX sets a site-wide <base> URL.
function followPageLink(event) {
  const link = event.currentTarget;
  const target = document.getElementById(link.hash.slice(1));
  if (!target) return;

  let focus;
  if (target.matches("details")) {
    target.open = true;
    focus = target.querySelector("summary");
  } else if (target.matches(".product-order")) {
    focus = target.querySelector('input[name="size"]:checked') || target.querySelector('input[name="size"]');
  } else {
    return;
  }
  event.preventDefault();
  if (focus) focus.focus({ preventScroll: true });
  target.scrollIntoView();
}

document.querySelectorAll(".photo-gallery").forEach(initGallery);
document.querySelectorAll("form.product-order").forEach(initProductOrder);
document.querySelectorAll('a.page-link[href^="#"], a.page-button[href^="#"]').forEach((link) => {
  link.addEventListener("click", followPageLink);
});
