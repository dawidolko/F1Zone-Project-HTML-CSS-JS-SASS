/*
 * Renders the bestseller slider and the poster grid from js/data.js, and
 * wires up the filters, search, "view more", the collection links, the
 * cookie notice and the slider arrows.
 */
const thumbnail = (src) => src.replace(/\.webp$/, "-540.webp");
const thumbSize = (item) =>
  item.shape === "square" ? { w: 540, h: 540 } : { w: 540, h: 360 };
const categoryLabel = {
  cars: "Car poster",
  circuits: "Circuit poster",
  helmets: "Helmet poster",
  details: "Detail print",
};

const slideContainer = document.querySelector(".slider__gallery");

const BestsellersId = [20, 21, 22, 24, 25, 23, 32];
const Bestsellers = BestsellersId.map((id) =>
  modalProduct.find((element) => element.id === id),
).filter(Boolean);

const renderSlider = () => {
  Bestsellers.forEach((slider) => {
    const size = thumbSize(slider);
    slideContainer.innerHTML += `
		<div class="slider__box">
			<div class="slider__content">
				<div class="slider__frame">
					<img
						src="${thumbnail(slider.img)}"
						alt="${slider.alt}"
						class="slider__img print print--${slider.shape}"
						loading="lazy"
						width="${size.w}"
						height="${size.h}"
					/>
				</div>
				<div class="slider__details">
					<p class="slider__category">${categoryLabel[slider.category]}</p>
					<h3 class="slider__title">${slider.title}</h3>
					<p class="slider__price">$${slider.price}</p>
					<button class="slider__btn" onclick='addToCart(${slider.id})'>add to cart</button>
				</div>
			</div>
		</div>
		`;
  });
};
renderSlider();

const productsContainer = document.querySelector(".cars__products");

const renderProducts = () => {
  modalProduct.forEach((product) => {
    const size = thumbSize(product);
    productsContainer.innerHTML += `
  <div class="cars__box ${product.visibility}" data-category="${product.category}">
	<div class="cars__img-box">
  <img class="cars__img print print--${product.shape}" src="${thumbnail(product.img)}" alt="${product.alt}" loading="lazy" width="${size.w}" height="${size.h}">
	</div>
  <p class="cars__category">${categoryLabel[product.category]} · ${product.size}</p>
  <h3 class="cars__title">${product.title}</h3>
  <p class="cars__price">$${product.price}</p>
	<div class="cars__buttons">
	<button class="cars__btn cars__btn-view">
								quick view <i class="fa-solid fa-eye"></i>
							</button>
  <button class="cars__btn" onclick='addToCart(${product.id})' >add to cart <i class="fa-solid fa-cart-shopping"></i></button>
  </div>
	</div>
  `;
  });
};
renderProducts();

const sections = document.querySelector(".cars");
const filterButtons = document.querySelectorAll(".cars__filter-btn");
const productsBox = document.querySelectorAll(".cars__box");
const productViewMore = document.querySelector(".product__view-more");
const productsVisible = document.querySelectorAll(".cars__hide");

productViewMore.textContent = "View More";

function ViewMoreBtn() {
  if (productViewMore.textContent === "View Less") {
    window.location.href = "index.html#cars_id";
  }

  if (productViewMore.textContent === "View More") {
    productViewMore.textContent = "View Less";
  } else {
    productViewMore.textContent = "View More";
  }
}

productViewMore.addEventListener("click", () => {
  productsVisible.forEach((el) => {
    setTimeout(() => {
      el.classList.toggle("cars__hide");
    }, 500);
    el.classList.toggle("cars__active_fade");
  });

  ViewMoreBtn();
});

const FilterAll = document.querySelector(".cars__filter-all");

FilterAll.addEventListener("click", () => {
  productViewMore.style.display = "block";
  productsVisible.forEach((el) => {
    el.classList.add("cars__hide");
  });
});

const Filters = document.querySelectorAll(".cars__filter-mwk");
Filters.forEach((el) => {
  el.addEventListener("click", () => {
    productViewMore.textContent = "View More";
    productViewMore.style.display = "none";
    productsVisible.forEach((el) => {
      el.classList.remove("cars__hide");
      el.classList.remove("cars__active_fade");
    });
  });
});

filterButtons.forEach((button) => {
  button.addEventListener("click", () => {
    filterButtons.forEach((btn) => btn.classList.remove("cars__active"));
    button.classList.add("cars__active");

    const category = button.getAttribute("data-category");

    productsBox.forEach((product) => {
      if (
        category.toLowerCase() === "all" ||
        product.getAttribute("data-category") === category
      ) {
        product.classList.remove("hidden");
        product.classList.add("cars__transition");
        setTimeout(() => {
          product.classList.remove("cars__transition");
        }, 300);
      } else {
        product.classList.add("hidden");
        product.classList.remove("cars__transition");
      }
    });
  });
});

document.querySelectorAll("[data-filter]").forEach((link) => {
  link.addEventListener("click", () => {
    const button = document.querySelector(
      `.cars__filter-btn[data-category="${link.dataset.filter}"]`,
    );
    if (button) button.click();
  });
});

const searchIcon = document.querySelector(".cars__search-icon");
const searchInput = document.querySelector(".cars__search-input");
const products = document.querySelectorAll(".cars__box");

searchIcon.addEventListener("click", () => {
  searchInput.classList.toggle("cars__search-active");

  if (!searchInput.classList.contains("cars__search-active")) {
    searchInput.value = "";
    products.forEach((product) => {
      product.style.display = "flex";
    });
  }
});

function handleSearch(searchInput, products) {
  searchInput.addEventListener("input", () => {
    const searchQuery = searchInput.value.trim().toLowerCase();
    products.forEach((product) => {
      const productName = product
        .querySelector(".cars__title")
        .innerText.toLowerCase();
      if (productName.includes(searchQuery) || searchQuery === "") {
        product.style.display = "flex";
        productViewMore.style.display = "none";
        productsVisible.forEach((el) => {});
      } else {
        product.style.display = "none";
        productViewMore.style.display = "none";
        productsVisible.forEach((el) => {});
      }
    });
  });
}
handleSearch(searchInput, products);

const cookieBox = document.querySelector(".cookie");
const cookieBtn = document.querySelector(".cookie__btn");

const showCookie = () => {
  const cookieEaten = localStorage.getItem("cookie");
  if (cookieEaten) {
    cookieBox.style.display = "none";
  }
};

const handleCookieBox = () => {
  localStorage.setItem("cookie", "true");
  cookieBox.style.display = "none";
};
cookieBtn.addEventListener("click", handleCookieBox);
showCookie();

let scrollContainer = document.querySelector(".slider__gallery");
let sliderLeft = document.querySelector(".slider__left");
let sliderRight = document.querySelector(".slider__right");

scrollContainer.addEventListener("scroll", () => {
  updateButtonColors();
});

function updateButtonColors() {
  const maxScrollLeft =
    scrollContainer.scrollWidth - scrollContainer.clientWidth;

  if (scrollContainer.scrollLeft >= maxScrollLeft) {
    sliderRight.style.color = "grey";
  } else {
    sliderRight.style.color = "";
  }

  if (scrollContainer.scrollLeft <= 0) {
    sliderLeft.style.color = "grey";
  } else {
    sliderLeft.style.color = "";
  }
}

sliderRight.addEventListener("click", () => {
  scrollContainer.style.scrollBehavior = "smooth";
  scrollContainer.scrollLeft += 300;
  updateButtonColors();
});

sliderLeft.addEventListener("click", () => {
  scrollContainer.style.scrollBehavior = "smooth";
  scrollContainer.scrollLeft -= 300;
  updateButtonColors();
});
