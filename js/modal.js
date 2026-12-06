/*
 * The product view: opens a poster full size with its details, zooms the
 * photo under the pointer inside its frame, and closes on the close
 * button, the backdrop or Escape.
 */
const productBgc = document.querySelector(".product__bgc");
const menuItems = document.querySelector(".product");

function showMenuItems(item) {
  productBgc.style.display = "block";
  menuItems.innerHTML = `
  <div class="product__body ">
  <div class="product__box">
    <i class="product__icon fa-solid fa-magnifying-glass"></i>
        <img
          src="${item.img}"
          alt="${item.alt}"
          class="product__img print print--${item.shape}"
        />
  </div>

    <div class="product__content container">
      <div>
        <p class="product__category">${categoryLabel[item.category]}</p>
        <h2 class="product__title">${item.title}</h2>
        <h3 class="product__price">$${item.price}</h3>
      </div>
      <hr class="product__hr">
      <div class="product__description">
    <p class="product__text">Size: <span class="product__text-span">${item.size}</span></p>
    <p class="product__text">Photo: <span class="product__text-span">${item.photo}, ${item.licence}</span></p>
    <p class="product__text">Product Code: <span class="product__text-span">${item.code}</span></p>
    <p class="product__text">Availability: <span class="product__text-span">${item.instock}</span></p>
      </div>
      <hr class="product__hr">
      <button class="product__button" type="button" onclick='addToCart(${item.id})'>Add To Cart</button>
      <a class="product__credit" href="credits.html">Photo credits and licences</a>
			<button class="product__close fa-solid fa-x" type="button" aria-label="Close product preview"></button>
    </div>
    </div>
  `;

  const closeBtn = document.querySelector(".product__close");

  const closeModal = (e) => {
    if (
      e.target === closeBtn ||
      e.key === "Escape" ||
      e.target === productBgc
    ) {
      productBgc.style.display = "none";
    }
  };
  closeBtn.addEventListener("click", closeModal);
  productBgc.addEventListener("click", closeModal);
  window.addEventListener("keyup", closeModal);
}

const productView = document.querySelectorAll(".cars__btn-view");

productView.forEach((image, index) => {
  image.addEventListener("click", () => {
    if (index < modalProduct.length) {
      showMenuItems(modalProduct[index]);
      const imgProduct = document.querySelector(".product__img");
      const imgContainer = document.querySelector(".product__box");

      const zoomImg = (e) => {
        const x = e.clientX - imgContainer.getBoundingClientRect().left;
        const y = e.clientY - imgContainer.getBoundingClientRect().top;

        const imgX = imgProduct.offsetLeft;
        const imgY = imgProduct.offsetTop;

        const newX = (imgX - x) * -1;
        const newY = (imgY - y) * -1;

        imgProduct.style.transformOrigin = `${newX}px ${newY}px`;
        imgProduct.classList.add("product__zoom");
      };

      const resetImg = () => {
        imgProduct.classList.remove("product__zoom");
      };

      imgProduct.addEventListener("mousemove", zoomImg);
      imgProduct.addEventListener("mouseout", resetImg);
    }
  });
});
