/* =========================================================
   1. 데이터  (나중에 데이터베이스 표로 옮길 부분)
   ========================================================= */

// 사진: 위키미디어 공용의 무료 라이선스 사진. 만든 사람 표시는 "사진 출처" 화면에 나옵니다.
const PHOTOS = {
  madeleine: { file: "Madeleines de Commercy.jpg", subject: "마들렌", author: "Bernard Leprêtre", license: "CC BY-SA 2.5", licenseUrl: "https://creativecommons.org/licenses/by-sa/2.5/" },
  canele: { file: "Canelés on a stone plate, 2015.jpg", subject: "까눌레", author: "DimiTalen", license: "CC0", licenseUrl: "https://creativecommons.org/publicdomain/zero/1.0/" },
  financier: { file: "Two rectangular financiers.jpg", subject: "휘낭시에", author: "Kikaineko", license: "CC BY-SA 3.0", licenseUrl: "https://creativecommons.org/licenses/by-sa/3.0/" },
  strawberryCake: { file: "Takano's strawberry shortcake.jpg", subject: "딸기 생크림 케이크", author: "ysishikawa", license: "CC BY 2.0", licenseUrl: "https://creativecommons.org/licenses/by/2.0/" },
  cheesecake: { file: "San Sebastian Cheesecake.jpg", subject: "바스크 치즈케이크", author: "Stolbovsky", license: "CC BY-SA 3.0", licenseUrl: "https://creativecommons.org/licenses/by-sa/3.0/" },
  rollCake: { file: "プレミアムロールケーキ.jpg", subject: "롤케이크", author: "Popbeans", license: "CC BY-SA 4.0", licenseUrl: "https://creativecommons.org/licenses/by-sa/4.0/" },
  strawberryMochi: { file: "Ichigo daifuku 001.jpg", subject: "생딸기 찹쌀떡", author: "Ocdp", license: "CC0", licenseUrl: "https://creativecommons.org/publicdomain/zero/1.0/" },
  beanMochi: { file: "Daifuku 002.jpg", subject: "콩 찹쌀떡", author: "Ocdp", license: "CC0", licenseUrl: "https://creativecommons.org/publicdomain/zero/1.0/" }
};
const PHOTO_SITE = "https://commons.wikimedia.org/wiki/";
const photoUrl = (key, width = 960) => `${PHOTO_SITE}Special:FilePath/${encodeURIComponent(PHOTOS[key].file)}?width=${width}`;

// 상품 분류
const CATEGORIES = [
  { name: "구움과자", image: photoUrl("madeleine"), description: "겉은 바삭, 속은 촉촉해요" },
  { name: "케이크", image: photoUrl("strawberryCake"), description: "크림과 시트가 부드러워요" },
  { name: "찹쌀떡", image: photoUrl("strawberryMochi"), description: "말랑하고 쫀득해요" }
];

// 상품
const PRODUCTS = [
  { id: 1, name: "버터 마들렌", category: "구움과자", price: 2800, stock: 40, image: photoUrl("madeleine"), description: "버터 향이 진한 조개 모양 구움과자예요. 가장자리는 바삭하고 가운데는 폭신합니다.", storage: "실온 3일", allergy: "밀, 달걀, 우유" },
  { id: 2, name: "바닐라 까눌레", category: "구움과자", price: 3800, stock: 30, image: photoUrl("canele"), description: "겉을 진하게 캐러멜화해 바삭하고, 속은 바닐라 커스터드처럼 촉촉해요.", storage: "실온 1일", allergy: "밀, 달걀, 우유" },
  { id: 3, name: "아몬드 휘낭시에", category: "구움과자", price: 3200, stock: 35, image: photoUrl("financier"), description: "태운 버터와 아몬드 가루로 고소하게 구운 네모난 구움과자예요.", storage: "실온 3일", allergy: "밀, 달걀, 우유, 견과류" },
  { id: 4, name: "딸기 생크림 케이크", category: "케이크", price: 7800, stock: 30, image: photoUrl("strawberryCake"), description: "폭신한 시트에 생크림과 딸기를 올린 케이크 한 조각이에요.", storage: "냉장 2일", allergy: "밀, 달걀, 우유" },
  { id: 5, name: "바스크 치즈케이크", category: "케이크", price: 7500, stock: 25, image: photoUrl("cheesecake"), description: "윗면을 짙게 구워 쌉싸름하고, 속은 크림처럼 진한 치즈케이크 한 조각이에요.", storage: "냉장 3일", allergy: "밀, 달걀, 우유" },
  { id: 6, name: "우유 크림 롤케이크", category: "케이크", price: 6500, stock: 20, image: photoUrl("rollCake"), description: "폭신한 시트로 우유 크림을 듬뿍 감싼 롤케이크 한 조각이에요. 차갑게 먹으면 더 맛있어요.", storage: "냉장 3일", allergy: "밀, 달걀, 우유" },
  { id: 7, name: "생딸기 찹쌀떡", category: "찹쌀떡", price: 3500, stock: 30, image: photoUrl("strawberryMochi"), description: "딸기 한 알을 팥앙금으로 감싸고 얇은 찹쌀떡을 입혔어요.", storage: "냉장, 받은 날 드세요", allergy: "밀, 우유를 쓰는 주방에서 만들어요" },
  { id: 8, name: "콩 찹쌀떡", category: "찹쌀떡", price: 3300, stock: 30, image: photoUrl("beanMochi"), description: "고소한 콩이 콕콕 박힌 떡 속에 달콤한 팥앙금을 넣었어요.", storage: "냉장 2일", allergy: "대두" }
];

// 회원 등급: minSpent = 누적 결제 금액(원), rate = 적립률(%)
const GRADES = [
  { id: 1, name: "한 입", smile: ":-)", minSpent: 0, rate: 1 },
  { id: 2, name: "한 조각", smile: ":-))", minSpent: 100000, rate: 3 },
  { id: 3, name: "한 접시", smile: ":-)))", minSpent: 300000, rate: 5 },
  { id: 4, name: "한 상자", smile: ":-))))", minSpent: 600000, rate: 7 }
];

const JOIN_POINTS = 3000;             // 가입 축하 포인트
const HOME_PICKS = [4, 1, 7, 6];      // 첫 화면에 보여줄 상품 id
const SLIDE_SECONDS = 6;              // 슬라이드 교차 간격(초)


/* =========================================================
   2. 저장소  (지금은 브라우저, 나중에는 데이터베이스)
   아래 load / save 만 데이터베이스 요청으로 바꾸면 됩니다.
   - users     : { id, name, email, salt, passwordHash, points, totalSpent, createdAt }
   - orders    : { id, userId, items, subtotal, usedPoints, paid, earnedPoints, rate, receiver, address, createdAt }
   - pointLogs : { id, userId, amount, memo, createdAt }
   - sold      : { 상품id: 팔린 수량 }
   - carts     : { 회원id 또는 guest: [{ productId, quantity }] }
   - session   : 로그인한 회원 id
   ========================================================= */
const STORE_PREFIX = "dessert-shop:";
const memoryStore = {};   // 브라우저 저장이 막혀 있을 때 대신 사용

function load(table, fallback) {
  try {
    const text = localStorage.getItem(STORE_PREFIX + table);
    if (text !== null) return JSON.parse(text);
  } catch (e) { /* 아래 memoryStore 사용 */ }
  return table in memoryStore ? JSON.parse(memoryStore[table]) : fallback;
}
function save(table, value) {
  const text = JSON.stringify(value);
  try {
    localStorage.setItem(STORE_PREFIX + table, text);
    delete memoryStore[table];
  } catch (e) {
    memoryStore[table] = text;
  }
}
function newId() {
  return Date.now().toString(36).toUpperCase() + Math.random().toString(36).slice(2, 6).toUpperCase();
}


/* =========================================================
   3. 공통 도구
   ========================================================= */
const $ = (selector, root = document) => root.querySelector(selector);
const $$ = (selector, root = document) => Array.from(root.querySelectorAll(selector));
const won = (n) => n.toLocaleString("ko-KR") + "원";
const point = (n) => n.toLocaleString("ko-KR") + "P";
const dateText = (iso) => new Date(iso).toLocaleDateString("ko-KR", { year: "numeric", month: "long", day: "numeric" });

// 사용자가 입력한 글자가 코드로 실행되지 않게 바꿔 줍니다.
function esc(text) {
  const map = { "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" };
  return String(text).replace(/[&<>"']/g, (c) => map[c]);
}

let toastTimer;
function toast(message) {
  const box = $("#toast");
  box.textContent = message;
  box.classList.add("is-on");
  clearTimeout(toastTimer);
  toastTimer = setTimeout(() => box.classList.remove("is-on"), 2600);
}

function setError(form, name, message) {
  const box = $(`[data-error="${name}"]`, form);
  if (box) box.textContent = message;
  const input = form.elements[name];
  if (input) input.setAttribute("aria-invalid", message ? "true" : "false");
}
// errors = { 칸 이름: 안내 문구 }. 오류가 있으면 첫 칸으로 이동하고 true 를 돌려줍니다.
function showErrors(form, names, errors) {
  names.forEach((name) => setError(form, name, errors[name] || ""));
  const first = names.find((name) => errors[name]);
  if (first) form.elements[first].focus();
  return Boolean(first);
}


/* =========================================================
   4. 상품 · 재고 · 회원 · 장바구니
   ========================================================= */
const findProduct = (id) => PRODUCTS.find((p) => p.id === Number(id));
const stockOf = (product) => Math.max(0, product.stock - (load("sold", {})[product.id] || 0));

const currentUser = () => load("users", []).find((u) => u.id === load("session", null)) || null;
const gradeOf = (totalSpent) => GRADES.filter((g) => totalSpent >= g.minSpent).pop();

function updateUser(id, changes) {
  save("users", load("users", []).map((u) => (u.id === id ? { ...u, ...changes } : u)));
}
function addPointLog(userId, amount, memo) {
  const logs = load("pointLogs", []);
  logs.push({ id: newId(), userId, amount, memo, createdAt: new Date().toISOString() });
  save("pointLogs", logs);
}

// 비밀번호는 그대로 저장하지 않고 되돌릴 수 없는 값으로 바꿔 저장합니다.
async function hashPassword(password, salt) {
  const encoder = new TextEncoder();
  const key = await crypto.subtle.importKey("raw", encoder.encode(password), "PBKDF2", false, ["deriveBits"]);
  const bits = await crypto.subtle.deriveBits({ name: "PBKDF2", hash: "SHA-256", salt: encoder.encode(salt), iterations: 100000 }, key, 256);
  return Array.from(new Uint8Array(bits), (b) => b.toString(16).padStart(2, "0")).join("");
}

const cartKey = () => { const user = currentUser(); return user ? user.id : "guest"; };
const getCart = () => (load("carts", {})[cartKey()] || []).filter((row) => findProduct(row.productId));
function setCart(rows, key = cartKey()) {
  const carts = load("carts", {});
  carts[key] = rows;
  save("carts", carts);
  renderHeader();
}
const cartTotal = (rows) => rows.reduce((sum, row) => sum + findProduct(row.productId).price * row.quantity, 0);
const cartProblem = (rows) => rows.find((row) => row.quantity > stockOf(findProduct(row.productId)));

function addToCart(productId, quantity) {
  const product = findProduct(productId);
  const rows = getCart();
  const row = rows.find((r) => r.productId === product.id);
  const already = row ? row.quantity : 0;
  if (already + quantity > stockOf(product)) {
    toast(already ? `재고가 ${stockOf(product)}개예요. 장바구니에 이미 ${already}개 있어요.` : "지금은 품절이에요.");
    return;
  }
  if (row) row.quantity += quantity;
  else rows.push({ productId: product.id, quantity });
  setCart(rows);
  toast(`${product.name} ${quantity}개를 장바구니에 담았어요.`);
}

// 로그인하면 로그인 전에 담은 상품을 회원 장바구니로 옮깁니다.
function startSession(userId) {
  const guestRows = load("carts", {}).guest || [];
  save("session", userId);
  const rows = getCart();
  guestRows.forEach((guestRow) => {
    const product = findProduct(guestRow.productId);
    if (!product) return;
    const row = rows.find((r) => r.productId === guestRow.productId);
    const quantity = Math.min(stockOf(product), (row ? row.quantity : 0) + guestRow.quantity);
    if (row) row.quantity = quantity;
    else if (quantity > 0) rows.push({ productId: guestRow.productId, quantity });
  });
  setCart([], "guest");
  setCart(rows, userId);
}


/* =========================================================
   5. 화면 그리기
   ========================================================= */
function productCard(product) {
  const soldout = stockOf(product) === 0;
  return `
    <article class="product ${soldout ? "is-soldout" : ""}">
      <a class="product-photo" href="#/product?id=${product.id}" tabindex="-1" aria-hidden="true">
        <img src="${product.image}" alt="" width="800" height="800" loading="lazy">
        ${soldout ? '<span class="soldout-tag">품절</span>' : ""}
      </a>
      <h3 class="product-name"><a href="#/product?id=${product.id}">${product.name}</a></h3>
      <p class="product-price">${won(product.price)}</p>
      <button class="btn-line" type="button" data-action="add" data-id="${product.id}" aria-label="${product.name} ${soldout ? "품절" : "담기"}" ${soldout ? "disabled" : ""}>${soldout ? "품절" : "담기"}</button>
    </article>`;
}

function emptyBox(title, text, href, linkText) {
  return `<div class="empty"><h2 class="sub-title">${title}</h2><p>${text}</p><a class="btn" href="${href}">${linkText}</a></div>`;
}

function stepper(action, id, quantity, max, name) {
  return `
    <div class="stepper" role="group" aria-label="${name} 수량">
      <button type="button" data-action="${action}" data-id="${id}" data-step="-1" aria-label="한 개 줄이기" ${quantity <= 1 ? "disabled" : ""}>−</button>
      <output aria-live="polite">${quantity}</output>
      <button type="button" data-action="${action}" data-id="${id}" data-step="1" aria-label="한 개 늘리기" ${quantity >= max ? "disabled" : ""}>+</button>
    </div>`;
}

function renderHeader() {
  const user = currentUser();
  const link = $("#accountLink");
  link.textContent = user ? "마이페이지" : "로그인";
  link.href = user ? "#/mypage" : "#/login";
  $("#cartCount").textContent = getCart().reduce((sum, row) => sum + row.quantity, 0);
}

function renderNav(route, params) {
  const items = [{ text: "전체 상품", href: "#/products", on: route === "products" && !params.get("category") }]
    .concat(CATEGORIES.map((c) => ({ text: c.name, href: `#/products?category=${c.name}`, on: route === "products" && params.get("category") === c.name })))
    .concat({ text: "등급 혜택", href: "#/grades", on: route === "grades" });
  $("#navList").innerHTML = items.map((i) => `<li><a href="${i.href}" ${i.on ? 'aria-current="page"' : ""}>${i.text}</a></li>`).join("");
}

function renderHome() {
  $("#catList").innerHTML = CATEGORIES.map((c) => `
    <a class="cat-item" href="#/products?category=${c.name}">
      <img src="${c.image}" alt="" width="800" height="800">
      <div><h3>${c.name}</h3><p>${c.description}</p></div>
    </a>`).join("");
  $("#pickGrid").innerHTML = HOME_PICKS.map((id) => productCard(findProduct(id))).join("");
  $("#joinPointText").textContent = point(JOIN_POINTS);
  $("#gradeList").innerHTML = GRADES.map((g) => `
    <li>
      <span class="grade-smile" aria-hidden="true">${g.smile}</span>
      <h3>${g.name}</h3>
      <p class="grade-rate">${g.rate}% 적립</p>
      <p class="grade-cond">${g.minSpent ? `누적 ${g.minSpent / 10000}만 원부터` : "가입하면 바로"}</p>
    </li>`).join("");
}

function productsUrl(category, query) {
  const params = new URLSearchParams();
  if (category) params.set("category", category);
  if (query) params.set("q", query);
  const text = params.toString();
  return "#/products" + (text ? "?" + text : "");
}

function renderProducts(params) {
  const category = params.get("category") || "";
  const query = (params.get("q") || "").trim();
  const word = query.toLowerCase().replace(/\s/g, "");
  const list = PRODUCTS.filter((p) =>
    (!category || p.category === category) &&
    (!word || (p.name + p.category + p.description).toLowerCase().replace(/\s/g, "").includes(word)));

  $("#productsTitle").textContent = category || "전체 상품";
  $("#searchInput").value = query;
  $("#searchForm").dataset.category = category;
  $("#categoryChips").innerHTML = ["", ...CATEGORIES.map((c) => c.name)].map((name) =>
    `<a class="chip" href="${productsUrl(name, query)}" ${name === category ? 'aria-current="true"' : ""}>${name || "전체"}</a>`).join("");
  $("#resultText").textContent = query ? `'${query}' 검색 결과 ${list.length}개` : `상품 ${list.length}개`;
  $("#productGrid").hidden = false;
  $("#productGrid").innerHTML = list.map(productCard).join("");
  if (!list.length) {
    $("#productGrid").innerHTML = "";
    $("#resultText").innerHTML = `${category ? esc(category) + "에서 " : ""}'${esc(query)}'에 맞는 상품이 없어요. 다른 낱말로 찾거나 <a class="text-link" href="#/products">전체 상품</a>을 보세요.`;
  }
}

// 사진 출처 (라이선스에 따라 만든 사람을 밝혀야 합니다)
function renderCredits() {
  $("#creditList").innerHTML = Object.values(PHOTOS).map((p) => `
    <li><strong>${p.subject}</strong>
      <a class="text-link" href="${PHOTO_SITE}File:${encodeURIComponent(p.file)}">${esc(p.file)}</a>, ${esc(p.author)},
      <a class="text-link" href="${p.licenseUrl}">${p.license}</a></li>`).join("");
}

let detailQuantity = 1;
function renderProduct(product) {
  const box = $("#view-product");
  if (!product) {
    box.innerHTML = emptyBox("상품을 찾을 수 없어요", "주소가 바뀌었거나 없는 상품이에요.", "#/products", "전체 상품 보기");
    return;
  }
  const stock = stockOf(product);
  const user = currentUser();
  const rate = (user ? gradeOf(user.totalSpent) : GRADES[0]).rate;
  const earn = Math.floor(product.price * detailQuantity * rate / 100);
  box.innerHTML = `
    <a class="text-link" href="#/products?category=${product.category}">${product.category} 목록</a>
    <div class="detail">
      <img class="detail-photo" src="${product.image}" alt="${product.name}" width="800" height="800">
      <div>
        <h1 tabindex="-1">${product.name}</h1>
        <p class="detail-price">${won(product.price)}</p>
        <p class="detail-desc">${product.description}</p>
        <dl class="info">
          <div><dt>적립</dt><dd>${point(earn)} (${rate}%)${user ? "" : ", 로그인하면 받아요"}</dd></div>
          <div><dt>보관</dt><dd>${product.storage}</dd></div>
          <div><dt>알레르기</dt><dd>${product.allergy}</dd></div>
          <div><dt>재고</dt><dd>${stock ? stock + "개" : "품절"}</dd></div>
        </dl>
        <div class="buy-row">
          ${stock ? stepper("detail-step", product.id, detailQuantity, stock, product.name) : ""}
          <button class="btn" type="button" data-action="add-detail" data-id="${product.id}" ${stock ? "" : "disabled"}>${stock ? `${won(product.price * detailQuantity)} 담기` : "품절"}</button>
        </div>
      </div>
    </div>`;
}

function renderCart() {
  const rows = getCart();
  if (!rows.length) {
    $("#cartBody").innerHTML = emptyBox("아직 비어 있어요", "마음에 드는 디저트를 담으면 여기에 모여요.", "#/products", "디저트 고르러 가기");
    return;
  }
  const problem = cartProblem(rows);
  $("#cartBody").innerHTML = `
    <div class="split">
      <ul>${rows.map((row) => {
        const p = findProduct(row.productId);
        const stock = stockOf(p);
        return `
        <li class="cart-item">
          <a href="#/product?id=${p.id}" tabindex="-1" aria-hidden="true"><img src="${p.image}" alt="" width="800" height="800"></a>
          <div>
            <a class="cart-name" href="#/product?id=${p.id}">${p.name}</a>
            <p class="cart-unit">한 개 ${won(p.price)}</p>
            ${row.quantity > stock ? `<p class="error">${stock ? `재고가 ${stock}개로 줄었어요. 수량을 줄여 주세요.` : "품절됐어요. 삭제한 뒤 주문해 주세요."}</p>` : ""}
            <div class="cart-actions">
              ${stepper("cart-step", p.id, row.quantity, stock, p.name)}
              <button class="text-link" type="button" data-action="cart-remove" data-id="${p.id}" aria-label="${p.name} 삭제">삭제</button>
            </div>
          </div>
          <p class="cart-sum">${won(p.price * row.quantity)}</p>
        </li>`;
      }).join("")}</ul>
      <aside class="summary" aria-label="합계">
        <div class="sum-row"><span>상품 수량</span><span>${rows.reduce((s, r) => s + r.quantity, 0)}개</span></div>
        <div class="sum-row sum-total"><span>합계</span><span id="cartTotal">${won(cartTotal(rows))}</span></div>
        <p class="sum-note">포인트는 다음 화면에서 쓸 수 있어요.</p>
        <button class="btn btn-wide" type="button" data-action="go-checkout" ${problem ? "disabled" : ""}>주문하기</button>
      </aside>
    </div>`;
}

// 결제 금액 계산: 포인트는 가진 만큼, 상품 합계까지만 쓸 수 있습니다.
function calcPayment(user, rows, wanted) {
  const subtotal = cartTotal(rows);
  const usedPoints = Math.min(Math.max(0, wanted), user.points, subtotal);
  const paid = subtotal - usedPoints;
  const grade = gradeOf(user.totalSpent);
  return { subtotal, usedPoints, paid, grade, earnedPoints: Math.floor(paid * grade.rate / 100) };
}
const wantedPoints = () => Number($("#usePoints").value.replace(/\D/g, "")) || 0;

function renderCheckout() {
  const user = currentUser();
  $("#receiver").value = user.name;
  $("#address").value = "";
  $("#usePoints").value = "0";
  $("#pointBalance").textContent = `${point(user.points)} 보유`;
  showErrors($("#checkoutForm"), ["receiver", "address"], {});
  renderCheckoutSummary();
}
function renderCheckoutSummary() {
  const rows = getCart();
  const pay = calcPayment(currentUser(), rows, wantedPoints());
  $("#checkoutSummary").innerHTML = `
    <h2 class="sub-title">주문 상품</h2>
    ${rows.map((row) => { const p = findProduct(row.productId); return `<div class="sum-row"><span>${p.name} ${row.quantity}개</span><span>${won(p.price * row.quantity)}</span></div>`; }).join("")}
    <div class="sum-row"><span>포인트 사용</span><span>${pay.usedPoints ? "−" : ""}${point(pay.usedPoints)}</span></div>
    <div class="sum-row sum-total"><span>결제 금액</span><span>${won(pay.paid)}</span></div>
    <p class="sum-note">${pay.grade.name} 등급 ${pay.grade.rate}%, ${point(pay.earnedPoints)} 적립 예정</p>
    <button class="btn btn-wide" type="submit">${won(pay.paid)} 체험 결제하기</button>`;
}

function orderRows(order) {
  return order.items.map((i) => `<div class="sum-row"><span>${esc(i.name)} ${i.quantity}개</span><span>${won(i.price * i.quantity)}</span></div>`).join("") +
    (order.usedPoints ? `<div class="sum-row"><span>포인트 사용</span><span>−${point(order.usedPoints)}</span></div>` : "") +
    `<div class="sum-row"><strong>결제 금액</strong><span><strong>${won(order.paid)}</strong></span></div>` +
    `<div class="sum-row"><span>적립 (${order.rate}%)</span><span>+${point(order.earnedPoints)}</span></div>`;
}

function renderComplete(orderId) {
  const user = currentUser();
  const order = load("orders", []).find((o) => o.id === orderId && o.userId === user.id);
  const box = $("#view-complete");
  if (!order) {
    box.innerHTML = emptyBox("주문을 찾을 수 없어요", "마이페이지에서 주문 내역을 확인해 주세요.", "#/mypage", "마이페이지 보기");
    return;
  }
  const grade = gradeOf(user.totalSpent);
  box.innerHTML = `
    <p class="big-smile" aria-hidden="true">${grade.smile}</p>
    <h1 class="page-title" tabindex="-1">주문이 남았어요</h1>
    <p>주문 번호 ${order.id}</p>
    ${order.gradeUp ? `<p><strong>${order.gradeUp} 등급이 됐어요. 다음 주문부터 ${GRADES.find((g) => g.name === order.gradeUp).rate}% 적립돼요.</strong></p>` : ""}
    <div class="summary complete-table">${orderRows(order)}</div>
    <div class="link-row"><a class="btn" href="#/mypage">주문 내역 보기</a><a class="text-link" href="#/products">더 둘러보기</a></div>`;
}

function renderMypage() {
  const user = currentUser();
  const grade = gradeOf(user.totalSpent);
  const next = GRADES.find((g) => g.minSpent > user.totalSpent);
  const percent = next ? Math.floor((user.totalSpent - grade.minSpent) / (next.minSpent - grade.minSpent) * 100) : 100;
  const orders = load("orders", []).filter((o) => o.userId === user.id).reverse();
  const logs = load("pointLogs", []).filter((l) => l.userId === user.id).reverse();
  $("#view-mypage").innerHTML = `
    <div class="my-head">
      <div><h1 class="page-title" tabindex="-1">${esc(user.name)}님</h1><p class="my-email">${esc(user.email)}</p></div>
      <button class="text-link" type="button" data-action="logout">로그아웃</button>
    </div>
    <div class="my-status">
      <div>
        <h2>회원 등급</h2>
        <p class="my-grade"><span class="big-smile" aria-hidden="true">${grade.smile}</span><span>${grade.name}, ${grade.rate}% 적립</span></p>
        <div class="bar" role="progressbar" aria-label="다음 등급까지" aria-valuemin="0" aria-valuemax="100" aria-valuenow="${percent}"><span style="width:${percent}%"></span></div>
        <p class="my-next">누적 결제 ${won(user.totalSpent)}. ${next ? `${won(next.minSpent - user.totalSpent)} 더 결제하면 ${next.name} 등급이에요.` : "가장 높은 등급이에요."}</p>
      </div>
      <div><h2>내 포인트</h2><p class="my-point">${point(user.points)}</p></div>
    </div>
    <div class="my-cols">
      <div>
        <h2 class="sub-title">주문 내역</h2>
        ${orders.length ? orders.map((o) => `
          <article class="order">
            <div class="order-head"><h3>${dateText(o.createdAt)}</h3><span class="order-no">주문 번호 ${o.id}</span></div>
            ${orderRows(o)}
            <p class="order-no">받는 분 ${esc(o.receiver)}, ${esc(o.address)}</p>
          </article>`).join("") : `<p>아직 주문이 없어요. <a class="text-link" href="#/products">디저트 고르러 가기</a></p>`}
      </div>
      <div>
        <h2 class="sub-title">포인트 내역</h2>
        ${logs.map((l) => `<div class="log"><span>${esc(l.memo)}<small>${dateText(l.createdAt)}</small></span><b>${l.amount > 0 ? "+" : "−"}${point(Math.abs(l.amount))}</b></div>`).join("")}
      </div>
    </div>`;
}


/* =========================================================
   6. 화면 이동  (주소의 # 뒤를 보고 알맞은 화면을 보여줍니다)
   ========================================================= */
let nextAfterLogin = "#/mypage";
let firstVisit = true;

function go(hash) {
  if (location.hash === hash) router();
  else location.hash = hash;
}

function router() {
  const [path, search = ""] = (location.hash || "#/").slice(1).split("?");
  const params = new URLSearchParams(search);
  let route = path.replace(/^\//, "") || "home";
  if (!$(`#view-${route}`) && route !== "grades") route = "home";

  const user = currentUser();
  if (["mypage", "checkout", "complete"].includes(route) && !user) {
    nextAfterLogin = route === "checkout" ? "#/checkout" : "#/mypage";
    return location.replace("#/login");
  }
  if (["login", "signup"].includes(route) && user) return location.replace("#/mypage");
  if (route === "checkout" && (!getCart().length || cartProblem(getCart()))) return location.replace("#/cart");

  const view = $(`#view-${route === "grades" ? "home" : route}`);
  $$(".view").forEach((v) => { v.hidden = v !== view; });
  renderHeader();
  renderNav(route, params);

  if (route === "home" || route === "grades") renderHome();
  if (route === "products") renderProducts(params);
  if (route === "product") { detailQuantity = 1; renderProduct(findProduct(params.get("id"))); }
  if (route === "cart") renderCart();
  if (route === "credits") renderCredits();
  if (route === "checkout") renderCheckout();
  if (route === "complete") renderComplete(params.get("id"));
  if (route === "mypage") renderMypage();
  if (route === "login" || route === "signup") {
    const form = $("form", view);
    form.reset();
    $$(".error", form).forEach((e) => { e.textContent = ""; });
    $$("input", form).forEach((i) => i.removeAttribute("aria-invalid"));
  }

  const heading = route === "grades" ? $("#gradeTitle") : $("h1, h2", view);
  document.title = route === "home" ? "dessert :-))" : `${heading.textContent} | dessert :-))`;
  if (params.get("focus") === "search") $("#searchInput").focus();
  else if (!firstVisit) heading.focus({ preventScroll: true });
  if (route === "grades") $("#grades").scrollIntoView();
  else window.scrollTo(0, 0);
  firstVisit = false;
}


/* =========================================================
   7. 버튼과 입력
   ========================================================= */
// 화면을 다시 그린 뒤에도 방금 누른 버튼에 키보드 초점을 돌려줍니다.
function keepFocus(button, redraw) {
  const { action, id, step } = button.dataset;
  redraw();
  const same = $(`.view:not([hidden]) [data-action="${action}"][data-id="${id}"]${step ? `[data-step="${step}"]` : ""}`);
  if (same) (same.disabled ? $("button:not(:disabled)", same.parentElement) || same : same).focus();
}

document.addEventListener("click", (event) => {
  // 지금 보고 있는 주소의 링크를 다시 누르면 화면을 새로 그립니다.
  const link = event.target.closest('a[href^="#/"]');
  if (link && link.href === location.href) return router();

  const button = event.target.closest("[data-action]");
  if (!button) return;
  const { action, id, step } = button.dataset;

  if (action === "add") addToCart(id, 1);

  if (action === "add-detail") addToCart(id, detailQuantity);

  if (action === "detail-step") {
    const product = findProduct(id);
    detailQuantity = Math.min(stockOf(product), Math.max(1, detailQuantity + Number(step)));
    keepFocus(button, () => renderProduct(product));
  }

  if (action === "cart-step") {
    const stock = stockOf(findProduct(id));
    setCart(getCart().map((row) => row.productId === Number(id)
      ? { ...row, quantity: Math.max(1, Math.min(stock, row.quantity + Number(step))) } : row));
    keepFocus(button, renderCart);
  }

  if (action === "cart-remove") {
    setCart(getCart().filter((row) => row.productId !== Number(id)));
    renderCart();
    $("#cartTitle").focus();
    toast(`${findProduct(id).name} 상품을 삭제했어요.`);
  }

  if (action === "go-checkout") {
    if (!currentUser()) toast("로그인하면 주문을 이어갈 수 있어요.");
    go("#/checkout");
  }

  if (action === "use-all-points") {
    const pay = calcPayment(currentUser(), getCart(), Infinity);
    $("#usePoints").value = pay.usedPoints.toLocaleString("ko-KR");
    renderCheckoutSummary();
  }

  if (action === "logout") {
    save("session", null);
    nextAfterLogin = "#/mypage";
    toast("로그아웃했어요.");
    go("#/");
  }
});

// 검색
$("#searchForm").addEventListener("submit", (event) => {
  event.preventDefault();
  go(productsUrl(event.target.dataset.category, $("#searchInput").value.trim()));
});

// 포인트 입력: 가진 포인트와 상품 합계를 넘지 않게 맞춥니다.
$("#usePoints").addEventListener("input", (event) => {
  const digits = event.target.value.replace(/\D/g, "");
  const pay = calcPayment(currentUser(), getCart(), Number(digits) || 0);
  event.target.value = digits === "" ? "" : pay.usedPoints.toLocaleString("ko-KR");
  renderCheckoutSummary();
});

// 회원가입
$("#signupForm").addEventListener("submit", async (event) => {
  event.preventDefault();
  const form = event.target;
  const name = form.elements.name.value.trim();
  const email = form.elements.email.value.trim().toLowerCase();
  const password = form.elements.password.value;
  const errors = {};
  if (!name) errors.name = "이름을 적어 주세요.";
  if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) errors.email = "name@example.com 형식으로 적어 주세요.";
  else if (load("users", []).some((u) => u.email === email)) errors.email = "이미 가입한 이메일이에요. 로그인해 주세요.";
  if (password.length < 8) errors.password = "비밀번호를 8자 이상으로 적어 주세요.";
  if (password !== form.elements.password2.value) errors.password2 = "비밀번호가 서로 달라요.";
  if (showErrors(form, ["name", "email", "password", "password2"], errors)) return;

  const button = $("#signupButton");
  button.disabled = true;
  try {
    const salt = newId() + newId();
    const user = { id: newId(), name, email, salt, passwordHash: await hashPassword(password, salt), points: JOIN_POINTS, totalSpent: 0, createdAt: new Date().toISOString() };
    save("users", load("users", []).concat(user));
    addPointLog(user.id, JOIN_POINTS, "가입 축하");
    startSession(user.id);
    toast(`가입했어요. ${point(JOIN_POINTS)}를 드렸어요.`);
    go(nextAfterLogin);
    nextAfterLogin = "#/mypage";
  } catch (e) {
    setError(form, "password2", "이 주소에서는 가입할 수 없어요. https:// 로 시작하는 주소로 열어 주세요.");
  } finally {
    button.disabled = false;
  }
});

// 로그인
$("#loginForm").addEventListener("submit", async (event) => {
  event.preventDefault();
  const form = event.target;
  const email = form.elements.email.value.trim().toLowerCase();
  const password = form.elements.password.value;
  if (!email || !password) return setError(form, "login", "이메일과 비밀번호를 모두 적어 주세요.");
  try {
    const user = load("users", []).find((u) => u.email === email);
    if (!user || user.passwordHash !== await hashPassword(password, user.salt)) {
      return setError(form, "login", "이메일 또는 비밀번호가 맞지 않아요.");
    }
    startSession(user.id);
    toast(`${user.name}님, 반가워요.`);
    go(nextAfterLogin);
    nextAfterLogin = "#/mypage";
  } catch (e) {
    setError(form, "login", "이 주소에서는 로그인할 수 없어요. https:// 로 시작하는 주소로 열어 주세요.");
  }
});

// 체험 결제: 돈은 오가지 않고 주문 내역, 재고, 포인트, 등급만 바뀝니다.
$("#checkoutForm").addEventListener("submit", (event) => {
  event.preventDefault();
  const form = event.target;
  const receiver = form.elements.receiver.value.trim();
  const address = form.elements.address.value.trim();
  const errors = {};
  if (!receiver) errors.receiver = "받는 분 이름을 적어 주세요.";
  if (!address) errors.address = "배송지를 적어 주세요.";
  if (showErrors(form, ["receiver", "address"], errors)) return;

  const user = currentUser();
  const rows = getCart();
  if (!user || !rows.length) return router();
  if (cartProblem(rows)) {
    toast("재고가 바뀐 상품이 있어요. 수량을 확인해 주세요.");
    return go("#/cart");
  }

  const pay = calcPayment(user, rows, wantedPoints());
  const totalSpent = user.totalSpent + pay.paid;
  const newGrade = gradeOf(totalSpent);
  const order = {
    id: newId(), userId: user.id,
    items: rows.map((row) => { const p = findProduct(row.productId); return { productId: p.id, name: p.name, price: p.price, quantity: row.quantity }; }),
    subtotal: pay.subtotal, usedPoints: pay.usedPoints, paid: pay.paid, earnedPoints: pay.earnedPoints, rate: pay.grade.rate,
    gradeUp: newGrade.id > pay.grade.id ? newGrade.name : "",
    receiver, address, createdAt: new Date().toISOString()
  };
  save("orders", load("orders", []).concat(order));

  const sold = load("sold", {});
  rows.forEach((row) => { sold[row.productId] = (sold[row.productId] || 0) + row.quantity; });
  save("sold", sold);

  updateUser(user.id, { points: user.points - pay.usedPoints + pay.earnedPoints, totalSpent });
  if (pay.usedPoints) addPointLog(user.id, -pay.usedPoints, "주문에 사용");
  if (pay.earnedPoints) addPointLog(user.id, pay.earnedPoints, `주문 적립 ${pay.grade.rate}%`);
  setCart([]);
  location.replace("#/complete?id=" + order.id);
});


/* =========================================================
   8. 첫 화면 슬라이드
   ========================================================= */
(function startSlider() {
  const photos = $$("#heroPhotos img");
  photos.forEach((img) => { img.src = photoUrl(img.dataset.photo, 1280); });
  const texts = $$("#heroTexts .hero-text");
  const pause = $("#heroPause");
  let now = 0;
  let timer = null;

  $("#heroDots").innerHTML = photos.map((_, i) => `<button type="button" aria-label="${i + 1}번째 사진 보기"></button>`).join("");
  const dots = $$("#heroDots button");

  function show(index) {
    now = index % photos.length;
    photos.forEach((el, i) => { el.classList.toggle("is-active", i === now); el.setAttribute("aria-hidden", i !== now); });
    texts.forEach((el, i) => el.classList.toggle("is-active", i === now));
    dots.forEach((el, i) => (i === now ? el.setAttribute("aria-current", "true") : el.removeAttribute("aria-current")));
  }
  function play() {
    clearInterval(timer);
    timer = setInterval(() => show(now + 1), SLIDE_SECONDS * 1000);
    pause.textContent = "멈춤";
  }
  function stop() {
    clearInterval(timer);
    timer = null;
    pause.textContent = "재생";
  }
  dots.forEach((dot, i) => dot.addEventListener("click", () => { show(i); if (timer) play(); }));
  pause.addEventListener("click", () => (timer ? stop() : play()));
  show(0);
  play();
})();

// 다른 탭에서 로그인하거나 담은 내용도 반영합니다.
window.addEventListener("storage", renderHeader);
window.addEventListener("hashchange", router);
router();
