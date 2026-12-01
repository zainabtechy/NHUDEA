"use strict";

const formatPrice = function (price) {
  return `₦${price.toLocaleString("en-NG")}`;
};

const modal = document.querySelector(".modal");
const overlay = document.querySelector(".overlay");
const btnCloseModal = document.querySelector(".btn-close-modal");
const btnsOpenModal = document.querySelectorAll(".btn-distributor");
const modalForm = document.querySelector(".modal-form");

///////////////////////////////////////////////////////
// LAZY IMAGES FADE-IN

document.documentElement.classList.add("js-enabled");

const markImageLoaded = function (e) {
  if (e.target.matches("img[loading='lazy']")) {
    e.target.classList.add("img--loaded");
  }
};

// "load" and "error" don't bubble up, so we listen in the capture phase (the true)
document.addEventListener("load", markImageLoaded, true);
document.addEventListener("error", markImageLoaded, true);

// Images that finished loading before this script ran
document.querySelectorAll("img[loading='lazy']").forEach(function (img) {
  if (img.complete) img.classList.add("img--loaded");
});

///////////////////////////////////////////////////////
// MOBILE NAVIGATION

const headerEl = document.querySelector(".header");
const btnMobileNav = document.querySelector(".btn-mobile-nav");
const mobileNav = document.querySelector(".mobile-nav");

btnMobileNav.addEventListener("click", function () {
  headerEl.classList.toggle("nav-open");
});

// Close the menu when a link inside it is clicked
mobileNav.addEventListener("click", function (e) {
  if (e.target.closest("a, button")) {
    headerEl.classList.remove("nav-open");
  }
});

///////////////////////////////////////////////////////
// HEADER BACKGROUND ON SCROLL

const announcementEl = document.querySelector(".announcement");

const headerObserver = new IntersectionObserver(
  function (entries) {
    const [entry] = entries;
    headerEl.classList.toggle("header--scrolled", !entry.isIntersecting);
  },
  { root: null, threshold: 0 }
);

headerObserver.observe(announcementEl);

const openModal = function () {
  modal.classList.remove("hidden");
  overlay.classList.remove("hidden");
};

const closeModal = function () {
  modal.classList.add("hidden");
  overlay.classList.add("hidden");
};

btnsOpenModal.forEach((btn) => btn.addEventListener("click", openModal));

btnCloseModal.addEventListener("click", closeModal);
overlay.addEventListener("click", closeModal);

document.addEventListener("keydown", function (e) {
  if (e.key === "Escape" && !modal.classList.contains("hidden")) closeModal();
});

const whatsappNumber = "2348146188009";

modalForm.addEventListener("submit", function (e) {
  e.preventDefault();

  const name = modalForm.elements.name.value;
  const phone = modalForm.elements.phone.value;
  const city = modalForm.elements.city.value;
  const message = modalForm.elements.message.value;

  const text = `Hello NHÛDEA, I'd like to become a distributor.

Name: ${name}
Phone: ${phone}
City: ${city}
Message: ${message}`;

  const url = `https://wa.me/${whatsappNumber}?text=${encodeURIComponent(text)}`;

  window.open(url, "_blank");

  modalForm.reset();
  closeModal();
});

///////////////////////////////////////////////////////
// CART

const cartPanel = document.querySelector(".cart");
const cartOverlay = document.querySelector(".cart-overlay");
const btnOpenCart = document.querySelector(".btn-cart");
const btnCloseCart = document.querySelector(".btn-close-cart");
const cartItemsEl = document.querySelector(".cart-items");
const cartEmpty = document.querySelector(".cart-empty");
const cartTotalEl = document.querySelector(".cart-total-price");
const cartCountEl = document.querySelector(".cart-count");
const btnCheckout = document.querySelector(".btn-checkout");
const btnClearCart = document.querySelector(".btn-clear-cart");
let cart = [];

// Save and load
const saveCart = function () {
  localStorage.setItem("nhudeaCart", JSON.stringify(cart));
};

const loadCart = function () {
  try {
    const data = localStorage.getItem("nhudeaCart");
    if (data) cart = JSON.parse(data);
  } catch (err) {
    cart = [];
  }

  // Remove anything that is no longer in products.js
  cart = cart.filter((item) => products.find((p) => p.id === item.id));
};

// Open and close
const openCart = function () {
  cartPanel.classList.add("cart--open");
  cartOverlay.classList.remove("hidden");
};

const closeCart = function () {
  cartPanel.classList.remove("cart--open");
  cartOverlay.classList.add("hidden");
};

btnOpenCart.addEventListener("click", openCart);
btnCloseCart.addEventListener("click", closeCart);
cartOverlay.addEventListener("click", closeCart);

document.addEventListener("keydown", function (e) {
  if (e.key === "Escape") closeCart();
});

// Show the cart on the page
const renderCart = function () {
  cartItemsEl.innerHTML = "";

  let total = 0;
  let count = 0;

  cart.forEach(function (item) {
    const product = products.find((p) => p.id === item.id);

    total += product.price * item.qty;
    count += item.qty;

    const html = `
      <li class="cart-item">
        <img class="cart-item-img" src="${product.image}" alt="${product.name}" />
        <div class="cart-item-info">
          <p class="cart-item-name">${product.name}</p>
          <p class="cart-item-size">${product.type} · ${product.size}</p>
          <p class="cart-item-price">${formatPrice(product.price * item.qty)}</p>
          <div class="qty">
            <button class="qty-btn" data-action="minus" data-id="${item.id}" aria-label="Decrease quantity">−</button>
            <span>${item.qty}</span>
            <button class="qty-btn" data-action="plus" data-id="${item.id}" aria-label="Increase quantity">+</button>
          </div>
        </div>
        <button class="cart-item-remove" data-action="remove" data-id="${item.id}" aria-label="Remove ${product.name}">&times;</button>
      </li>
    `;

    cartItemsEl.insertAdjacentHTML("beforeend", html);
  });

  cartTotalEl.textContent = formatPrice(total);
  cartCountEl.textContent = count;

  cartEmpty.classList.toggle("hidden", cart.length > 0);
btnCheckout.disabled = cart.length === 0;
btnClearCart.disabled = cart.length === 0;
};

// Add to cart
const addToCart = function (id) {
  const item = cart.find((i) => i.id === id);

  if (item) {
    item.qty++;
  } else {
    cart.push({ id: id, qty: 1 });
  }

  saveCart();
  renderCart();
  openCart();
};

// Plus, minus and remove buttons
cartItemsEl.addEventListener("click", function (e) {
  const btn = e.target.closest("button");
  if (!btn) return;

  const id = btn.dataset.id;
  const action = btn.dataset.action;
  const item = cart.find((i) => i.id === id);

  if (action === "plus") item.qty++;
  if (action === "minus") item.qty--;

  if (action === "remove" || item.qty === 0) {
    cart = cart.filter((i) => i.id !== id);
  }

  saveCart();
  renderCart();
});

// Clear the cart
btnClearCart.addEventListener("click", function () {
  cart = [];
  saveCart();
  renderCart();
});

// Checkout on WhatsApp
btnCheckout.addEventListener("click", function () {
  if (cart.length === 0) return;

  let total = 0;
  let lines = "";

  cart.forEach(function (item) {
    const product = products.find((p) => p.id === item.id);
    const subtotal = product.price * item.qty;

    total += subtotal;
    lines += `• ${product.name} (${product.size}) x${item.qty} - ${formatPrice(subtotal)}\n`;
  });

  const text = `Hello NHÛDEA, I'd like to place an order:

${lines}
Total: ${formatPrice(total)}

Please confirm availability, delivery fee and payment details.`;

  const url = `https://wa.me/${whatsappNumber}?text=${encodeURIComponent(text)}`;
  window.open(url, "_blank");
});

// Start
loadCart();
renderCart();

///////////////////////////////////////////////////////
// SHOP PAGE

const productGrid = document.querySelector(".product-grid--shop");

// Only run this code on the shop page
if (productGrid) {
  const filterBtns = document.querySelectorAll(".filter-btn");
  const filters = document.querySelector(".filters");

  const renderProducts = function (category) {
    productGrid.innerHTML = "";

    const list =
      category === "all"
        ? products
        : products.filter((product) => product.category === category);

    list.forEach(function (product) {
      const html = `
  <article class="product">
    <img class="product-img" loading="lazy" src="${product.image}" alt="${product.name} ${product.type}" />
    <h3 class="product-name">${product.name}</h3>
    <ul class="product-details">
      <li>${product.type}</li>
      <li>${product.size}</li>
    </ul>
    <p class="product-price">${formatPrice(product.price)}</p>
    <button class="btn btn--full btn-add" data-id="${product.id}">
      Add to cart
    </button>
  </article>
`;

      productGrid.insertAdjacentHTML("beforeend", html);
    });
  };

  const setActiveFilter = function (category) {
    filterBtns.forEach(function (btn) {
      btn.classList.toggle(
        "filter-btn--active",
        btn.dataset.category === category,
      );
    });
  };

  // Click on "Add to cart"
  productGrid.addEventListener("click", function (e) {
    const btn = e.target.closest(".btn-add");
    if (!btn) return;

    addToCart(btn.dataset.id);
  });

  // Click on a filter button
  filters.addEventListener("click", function (e) {
    const btn = e.target.closest(".filter-btn");
    if (!btn) return;

    const category = btn.dataset.category;
    setActiveFilter(category);
    renderProducts(category);
  });

  // When the page loads, check the address for ?cat=
  const params = new URLSearchParams(window.location.search);
  const startCategory = params.get("cat") || "all";

  setActiveFilter(startCategory);
  renderProducts(startCategory);
}

///////////////////////////////////////////////////////
// JOURNAL PAGE

const journalGrid = document.querySelector(".journal-grid--page");

if (journalGrid) {
  const journalFilters = document.querySelector(".filters");
  const journalFilterBtns = document.querySelectorAll(".filter-btn");

  const renderPosts = function (category) {
    journalGrid.innerHTML = "";

    const list =
      category === "all"
        ? posts
        : posts.filter((post) => post.category === category);

    list.forEach(function (post) {
      const html = `
        <a href="article.html?id=${post.id}" class="post">
          <img class="post-img" loading="lazy" src="${post.image}" alt="${post.title}" />
          <p class="post-category">${post.category}</p>
          <h3 class="post-title">${post.title}</h3>
          <p class="post-time">${post.time}</p>
        </a>
      `;

      journalGrid.insertAdjacentHTML("beforeend", html);
    });
  };

  journalFilters.addEventListener("click", function (e) {
    const btn = e.target.closest(".filter-btn");
    if (!btn) return;

    journalFilterBtns.forEach(function (b) {
      b.classList.toggle("filter-btn--active", b === btn);
    });

    renderPosts(btn.dataset.category);
  });

  renderPosts("all");
}

///////////////////////////////////////////////////////
// ARTICLE PAGE

const articleEl = document.querySelector(".article");

if (articleEl) {
  const params = new URLSearchParams(window.location.search);
  const id = params.get("id");
  const post = posts.find((p) => p.id === id);

  if (!post) {
    articleEl.innerHTML = `
      <a href="journal.html" class="article-back">← Back to journal</a>
      <h1 class="heading-page">Article not found</h1>
      <p class="page-text">Sorry, we couldn't find that article.</p>
    `;
  } else {
    document.title = `${post.title} | NHÛDEA`;

    const paragraphs = post.content.map((text) => `<p>${text}</p>`).join("");

    articleEl.innerHTML = `
      <a href="journal.html" class="article-back">← Back to journal</a>
      <p class="article-category">${post.category}</p>
      <h1 class="heading-page">${post.title}</h1>
      <p class="article-meta">${post.time}</p>
      <img class="article-img" src="${post.image}" alt="${post.title}" />
      <div class="article-body">${paragraphs}</div>
    `;
  }
}

///////////////////////////////////////////////////////
// DISCOVER QUIZ

const quizEl = document.querySelector(".quiz");

if (quizEl) {
  const quizBox = document.querySelector(".quiz-box");
  const quizProgress = document.querySelector(".quiz-progress");
  const quizQuestion = document.querySelector(".quiz-question");
  const quizOptions = document.querySelector(".quiz-options");
  const quizResult = document.querySelector(".quiz-result");

  let currentQuestion = 0;
  let scores = {};

  const showQuestion = function () {
    const q = quizQuestions[currentQuestion];

    quizProgress.textContent = `Question ${currentQuestion + 1} of ${
      quizQuestions.length
    }`;
    quizQuestion.textContent = q.question;
    quizOptions.innerHTML = "";

    q.answers.forEach(function (answer, i) {
      const html = `
        <button class="quiz-option" data-index="${i}">${answer.text}</button>
      `;
      quizOptions.insertAdjacentHTML("beforeend", html);
    });
  };

  const showResult = function () {
    // Find the product with the most points
    let winnerId;
    let highest = 0;

    Object.keys(scores).forEach(function (id) {
      if (scores[id] > highest) {
        highest = scores[id];
        winnerId = id;
      }
    });

    const product = products.find((p) => p.id === winnerId);

    quizResult.innerHTML = `
      <img class="quiz-result-img" src="${product.image}" alt="${product.name}" />
      <div>
        <p class="quiz-result-label">Your signature scent</p>
        <h2 class="quiz-result-name">${product.name}</h2>
        <p class="quiz-result-details">${product.type} · ${product.size}</p>
        <p class="quiz-result-price">${formatPrice(product.price)}</p>
        <p class="quiz-result-text">${quizResults[winnerId]}</p>
        <div class="quiz-result-buttons">
          <button class="btn btn--full" data-action="add" data-id="${product.id}">Add to cart</button>
          <button class="btn btn--outline-dark" data-action="retake">Retake quiz</button>
        </div>
      </div>
    `;

    quizBox.classList.add("hidden");
    quizResult.classList.remove("hidden");
  };

  const startQuiz = function () {
    currentQuestion = 0;
    scores = {};

    quizResult.classList.add("hidden");
    quizBox.classList.remove("hidden");

    showQuestion();
  };

  // Click on an answer
  quizOptions.addEventListener("click", function (e) {
    const btn = e.target.closest(".quiz-option");
    if (!btn) return;

    const answer = quizQuestions[currentQuestion].answers[btn.dataset.index];
    scores[answer.result] = (scores[answer.result] || 0) + 1;

    currentQuestion++;

    if (currentQuestion < quizQuestions.length) {
      showQuestion();
    } else {
      showResult();
    }
  });

  // Click on the result buttons
  quizResult.addEventListener("click", function (e) {
    const btn = e.target.closest("button");
    if (!btn) return;

    if (btn.dataset.action === "add") addToCart(btn.dataset.id);
    if (btn.dataset.action === "retake") startQuiz();
  });

  startQuiz();
}

///////////////////////////////////////////////////////
// WHATSAPP CHAT

const btnChat = document.querySelector(".btn-chat");

btnChat.addEventListener("click", function () {
  const text = "Hi NHÛDEA, I'd love to make an enquiry.";
  const url = `https://wa.me/${whatsappNumber}?text=${encodeURIComponent(text)}`;

  window.open(url, "_blank");
});


///////////////////////////////////////////////////////
// REVEAL SECTIONS ON SCROLL

const allSections = document.querySelectorAll("section:not(.section-hero)");

const revealSection = function (entries, observer) {
  entries.forEach(function (entry) {
    if (!entry.isIntersecting) return;

    entry.target.classList.remove("section--hidden");
    observer.unobserve(entry.target);
  });
};

const sectionObserver = new IntersectionObserver(revealSection, {
  root: null,
  threshold: 0.1,
});

allSections.forEach(function (section) {
  section.classList.add("section--hidden");
  sectionObserver.observe(section);
});
