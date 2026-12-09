"use strict";

const burger = document.querySelector(".header__burger");
const nav = document.querySelector(".header__nav");
const toggle = document.querySelector(".header__toggle");
const dropdown = document.querySelector(".header__dropdown");
const cta = document.querySelector(".header__cta");
const headerInner = document.querySelector(".header__inner");
const hoverDesktop = window.matchMedia(
  "(min-width: 901px) and (hover: hover) and (pointer: fine)",
);
const mobileCta = window.matchMedia("(max-width: 700px)");
const navBreakpoint = window.matchMedia("(max-width: 900px)");

function setDropdown(open) {
  dropdown.classList.toggle("header__dropdown--open", open);
}
function setNavigation(open) {
  nav.classList.toggle("header__nav--open", open);
  if (!open) setDropdown(false);
}
function moveCta() {
  const inMenu = mobileCta.matches;
  if (inMenu) nav.append(cta);
  else headerInner.insertBefore(cta, burger);
  cta.classList.toggle("header__cta--in-menu", inMenu);
}

burger.addEventListener("click", () => {
  setNavigation(!nav.classList.contains("header__nav--open"));
});
toggle.addEventListener("click", () => {
  setDropdown(!dropdown.classList.contains("header__dropdown--open"));
});
dropdown.addEventListener("pointerenter", (event) => {
  if (hoverDesktop.matches && event.pointerType === "mouse") setDropdown(true);
});
dropdown.addEventListener("pointerleave", (event) => {
  if (
    hoverDesktop.matches &&
    event.pointerType === "mouse" &&
    !dropdown.querySelector(".header__submenu").contains(document.activeElement)
  )
    setDropdown(false);
});
dropdown.addEventListener("focusout", (event) => {
  if (
    !dropdown.contains(event.relatedTarget) &&
    !(hoverDesktop.matches && dropdown.matches(":hover"))
  )
    setDropdown(false);
});
nav.addEventListener("click", (event) => {
  if (event.target.closest("a")) setNavigation(false);
});
document.addEventListener("click", (event) => {
  if (!dropdown.contains(event.target)) setDropdown(false);
  if (!event.target.closest(".header")) setNavigation(false);
});
document.addEventListener("keydown", (event) => {
  if (event.key !== "Escape" || document.querySelector(".start-modal").open)
    return;
  if (dropdown.classList.contains("header__dropdown--open")) {
    setDropdown(false);
    toggle.focus();
  } else if (nav.classList.contains("header__nav--open")) {
    setNavigation(false);
    burger.focus();
  }
});
navBreakpoint.addEventListener("change", () => setNavigation(false));
mobileCta.addEventListener("change", moveCta);
moveCta();

const categories = document.querySelectorAll(".nutrition__category");
categories.forEach((category) =>
  category.addEventListener("click", () => {
    categories.forEach((item) =>
      item.classList.toggle("nutrition__category--active", item === category),
    );
  }),
);

const modal = document.querySelector(".start-modal");
const modalClose = document.querySelector(".start-modal__close");
let modalTrigger;
document.querySelectorAll(".js-get-started").forEach((button) => {
  button.addEventListener("click", () => {
    modalTrigger = button;
    setNavigation(false);
    modal.showModal();
    document.body.classList.add("modal-open");
  });
});
modalClose.addEventListener("click", () => modal.close());
modal.addEventListener("click", (event) => {
  if (event.target === modal) modal.close();
});
modal.addEventListener("close", () => {
  document.body.classList.remove("modal-open");
  if (modalTrigger && modalTrigger.getClientRects().length)
    modalTrigger.focus();
  else if (burger.getClientRects().length) burger.focus();
});

document.querySelectorAll(".contact-form").forEach((form) => {
  form.addEventListener("submit", (event) => {
    event.preventDefault();
    form.reset();
    if (form.contains(needs)) {
      needsText.textContent = needs.options[needs.selectedIndex].textContent;
      needsOptions.forEach((item) =>
        item.classList.remove("needs-select__option--selected"),
      );
      needsMenu.classList.remove("needs-select--invalid");
      closeNeeds();
    }
  });
});

const needs = modal.querySelector('select[name="needs"]');
const needsField = needs.parentElement;
const needsMenu = document.createElement("div");
needsMenu.className = "needs-select";
needs.before(needsMenu);
needsMenu.append(needs);
needs.classList.add("needs-select__native");

const needsToggle = document.createElement("button");
needsToggle.type = "button";
needsToggle.className = "needs-select__toggle";
const needsText = document.createElement("span");
needsText.textContent = needs.options[0].textContent;
const needsArrow = document.createElement("span");
needsArrow.className = "needs-select__arrow";
needsToggle.append(needsText, needsArrow);
const needsList = document.createElement("ul");
needsList.className = "needs-select__list";
needsMenu.append(needsToggle, needsList);
const needsOptions = [];

function closeNeeds() {
  needsMenu.classList.remove("needs-select--open");
}
function openNeeds() {
  needsMenu.classList.add("needs-select--open");
  if (needsList.getBoundingClientRect().bottom > window.innerHeight - 16) {
    needsList.scrollIntoView({ block: "end", behavior: "instant" });
  }
}
function selectNeeds(index) {
  needs.selectedIndex = index;
  needsText.textContent = needs.options[index].textContent;
  needsOptions.forEach((item, i) =>
    item.classList.toggle("needs-select__option--selected", i === index - 1),
  );
  needsMenu.classList.remove("needs-select--invalid");
  needs.dispatchEvent(new Event("input", { bubbles: true }));
  needs.dispatchEvent(new Event("change", { bubbles: true }));
  closeNeeds();
  needsToggle.focus();
}
Array.from(needs.options)
  .slice(1)
  .forEach((option, i) => {
    const li = document.createElement("li");
    const button = document.createElement("button");
    button.type = "button";
    button.className = "needs-select__option";
    button.textContent = option.textContent;
    button.addEventListener("click", () => selectNeeds(i + 1));
    li.append(button);
    needsList.append(li);
    needsOptions.push(button);
  });
needsToggle.addEventListener("click", () => {
  if (needsMenu.classList.contains("needs-select--open")) closeNeeds();
  else openNeeds();
});
needsField.querySelector("label").addEventListener("click", (event) => {
  event.preventDefault();
  needsToggle.focus();
  if (!needsMenu.classList.contains("needs-select--open")) openNeeds();
});
needsMenu.addEventListener("keydown", (event) => {
  if (
    event.key === "Escape" &&
    needsMenu.classList.contains("needs-select--open")
  ) {
    event.preventDefault();
    event.stopPropagation();
    closeNeeds();
    needsToggle.focus();
  }
  if (event.key === "ArrowDown" || event.key === "ArrowUp") {
    event.preventDefault();
    if (!needsMenu.classList.contains("needs-select--open")) openNeeds();
    const index = needsOptions.indexOf(document.activeElement);
    const step = event.key === "ArrowDown" ? 1 : -1;
    const next =
      index === -1
        ? step === 1
          ? 0
          : needsOptions.length - 1
        : (index + step + needsOptions.length) % needsOptions.length;
    needsOptions[next].focus();
  }
});
needsMenu.addEventListener("focusout", (event) => {
  if (event.relatedTarget && !needsMenu.contains(event.relatedTarget))
    closeNeeds();
});
modal.addEventListener("click", (event) => {
  if (
    !needsMenu.contains(event.target) &&
    !needsField.querySelector("label").contains(event.target)
  )
    closeNeeds();
});
modal.addEventListener("close", closeNeeds);
window.addEventListener("resize", closeNeeds);
needs.addEventListener("invalid", (event) => {
  event.preventDefault();
  needsMenu.classList.add("needs-select--invalid");
  needsToggle.focus();
});
const broccoli = document.querySelector(".footer__decoration");

if (broccoli) {
  broccoli.addEventListener("click", () => {
    broccoli.classList.add("footer__decoration--rolling");
  });

  broccoli.addEventListener("animationend", () => {
    broccoli.classList.remove("footer__decoration--rolling");
  });
}
