const LIMIT = 12; //한번에 보일 개수
let isLoading = false;

const grid = document.querySelector(".product-grid");

//상품 조회
async function fetchProducts() {
  if (isLoading) return; //상품 로딩중에는 작업 중지
  isLoading = true; //상품 로딩중

  try {
    const res = await fetch("./data/products.json");
    const data = await res.json();
    const products = data.products.slice(0, 12);
    /**
     * 빈 fragment를 생성
     * products의 마다 할 일
     *  빈 요소에 12개의 article를 생성
     *
     * product-grid에 fragment의 내용을 html 태그로 생성
     */

    const frag = document.createDocumentFragment();
    products.forEach((p) => {frag.appendChild(productCard(p));});
    grid.appendChild(frag);
  } catch (err) {
    console.log(err);
  } finally {
    isLoading = false; // 상품 로딩 종료
  }
}
fetchProducts();

function productCard(p) {
  const card = document.createElement("article");
  card.className = "product-card";
  card.innerHTML = `
    <img src="${p.thumbnail}" alt="${p.title}">
    <div class="product-info">
      <h3>${escapeHTML(p.title)}</h3>
      <p>${escapeHTML(p.brand)}</p>
      <div class="product-bottom">
        <strong>${p.price}</strong>
        <button type="button" class="cart-add" aria-label="${escapeHTML(p.title)} 장바구니 담기"></button>
      </div>
    </div>
  `;
  return card;
}

function escapeHTML(str) {
  return String(str)
    .replaceAll("&", "&amp;")
    .replaceAll("<", "&lt;")
    .replaceAll(">", "&gt;")
    .replaceAll('"', "&quot;")
    .replaceAll("'", "&#039;");
}