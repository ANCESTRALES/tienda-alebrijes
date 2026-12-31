// ==========================================
// CONEXIÓN CON SUPABASE
// ==========================================

const SUPABASE_URL = "https://fuwgvvflodjnpuxybhgs.supabase.co";
const SUPABASE_ANON_KEY = "sb_publishable_vrc9e4bGxkafYmnMJZfznA_x1AxJdfV";

const db = window.supabase.createClient(
SUPABASE_URL,
SUPABASE_ANON_KEY
);

// ==========================================
// PRODUCTOS ORIGINALES (RESPALDO)
// ==========================================

const manualProducts = [
{
id: 1,
name: "Alebrije zorro",
description: "Figura artesanal llena de color y tradición.",
price: 10000,
height: "25 cm",
length: "30 cm",
width: "15 cm",
material: "Madera",
category: "caninos",
status: "available",
images: [
"imagenes/Zorro/ZORRO.jpeg",
"imagenes/Zorro/Zorro5.jpeg",
"imagenes/Zorro/Zorro6.jpeg",
"imagenes/Zorro/Zorro7.jpeg"
],
videos: []
},
{
id: 2,
name: "Alebrije Tapir",
description: "Una pieza decorativa especial.",
price: 7000,
height: "25 cm",
length: "30 cm",
width: "15 cm",
material: "Madera",
category: "salvajes",
status: "available",
images: [
"imagenes/Tapir/Tapir.jpeg",
"imagenes/Tapir/Tapir4.jpeg",
"imagenes/Tapir/Tapir2.jpeg",
"imagenes/Tapir/Tapir3.jpeg"
],
videos: []
},
{
id: 3,
name: "Artesanía Gorila",
description: "Elaborada con detalles únicos.",
price: 20000,
height: "25 cm",
length: "30 cm",
width: "15 cm",
material: "Madera",
category: "salvajes",
status: "available",
images: [
"imagenes/Gorila/Gorila.jpeg",
"imagenes/Gorila/Gorila1.jpeg",
"imagenes/Gorila/Gorila2.jpeg",
"imagenes/Gorila/Gorila3.jpeg"
],
videos: []
},
{
id: 4,
name: "Artesanía Jaguar",
description: "Figura exótica.",
price: 38000,
height: "25 cm",
length: "30 cm",
width: "15 cm",
material: "Madera",
category: "felinos",
status: "available",
images: [
"imagenes/Jaguar/Jaguar.jpeg",
"imagenes/Jaguar/Jaguar2.jpeg"
],
videos: []
}
];

// ==========================================
// VARIABLES GENERALES
// ==========================================

let products = [...manualProducts];
let cart = [];

try {
cart = JSON.parse(localStorage.getItem("alebrijesCart")) || [];
} catch (error) {
cart = [];
}

let currentProduct = null;
let currentImage = 0;
let currentSlide = 0;

const $ = id => document.getElementById(id);

// ==========================================
// FUNCIONES AUXILIARES
// ==========================================

const normalize = value =>
String(value || "")
.normalize("NFD")
.replace(/[\u0300-\u036f]/g, "")
.toLowerCase()
.trim();

const escapeHTML = value =>
  String(value ?? "").replace(/[&<>"']/g, character => ({
    "&": "&amp;",
    "<": "&lt;",
    ">": "&gt;",
    '"': "&quot;",
    "'": "&#39;"
  })[character]);

const formatPrice = value =>
Number(value || 0).toLocaleString("es-MX", {
style: "currency",
currency: "MXN"
});

// ==========================================
// CARGAR PRODUCTOS DESDE SUPABASE
// ==========================================

async function loadProducts() {

const container = $("productList");

if (container) {
container.innerHTML = "<p>Cargando nuestros alebrijes...</p>";
}

try {

const { data, error } = await db  
  .from("products")  
  .select("*")  
  .in("status", ["available", "unavailable"])  
  .order("created_at", { ascending: false });  

if (error) {  
  throw error;  
}  

if (!Array.isArray(data) || data.length === 0) {  
  console.warn("Supabase no devolvió productos. Mostrando respaldo.");  
  products = [...manualProducts];  
} else {  

  products = data.map(product => ({  
    ...product,  
    price: Number(product.price || 0),  
    images: Array.isArray(product.images)  
      ? product.images  
      : [],  
    videos: Array.isArray(product.videos)  
      ? product.videos  
      : [],  
    height: product.height || "",  
    length: product.length || "",  
    width: product.width || ""  
  }));  

}

} catch (error) {

console.error("Error al cargar productos:", error);  
products = [...manualProducts];

}

renderFilterOptions();
renderProducts();

console.log("Productos cargados:", products.length);
}

// ==========================================
// OPCIONES DE FILTROS
// ==========================================

function renderFilterOptions() {

  const categoryFilter = $("categoryFilter");
  const materialFilter = $("materialFilter");

  if (!categoryFilter || !materialFilter) return;

  const selectedCategory = categoryFilter.value;
  const selectedMaterial = materialFilter.value;

  const categories = [
    ...new Set(products.map(product => product.category).filter(Boolean))
  ];

  const materials = [
    ...new Set(products.map(product => product.material).filter(Boolean))
  ];

  categoryFilter.innerHTML =
    '<option value="">Todas las categorías</option>' +
    categories.map(category =>
      `<option value="${escapeHTML(category)}">${escapeHTML(category)}</option>`
    ).join("");

  materialFilter.innerHTML =
    '<option value="">Todos los materiales</option>' +
    materials.map(material =>
      `<option value="${escapeHTML(material)}">${escapeHTML(material)}</option>`
    ).join("");

  categoryFilter.value = categories.includes(selectedCategory)
    ? selectedCategory
    : "";

  materialFilter.value = materials.includes(selectedMaterial)
    ? selectedMaterial
    : "";
}

// ==========================================
// MOSTRAR CATÁLOGO
// ==========================================

function renderProducts() {

const container = $("productList");

if (!container) return;

const category = $("categoryFilter")?.value || "";
const material = $("materialFilter")?.value || "";

const filteredProducts = products.filter(product => {

const matchesCategory =  
  !category ||  
  normalize(product.category) === normalize(category);  

const matchesMaterial =  
  !material ||  
  normalize(product.material) === normalize(material);  

return matchesCategory && matchesMaterial;

});

if (filteredProducts.length === 0) {

container.innerHTML = `  
  <p class="no-products">  
    No encontramos piezas con esos filtros.  
  </p>  
`;  

return;

}

container.innerHTML = filteredProducts.map(product => {

const firstImage =  
  product.images?.[0] || "imagenes/LOGO.jpeg";  

const available = product.status === "available";  

return `  
  <article class="product">  

    <img  
      src="${escapeHTML(firstImage)}"  
      alt="${escapeHTML(product.name)}"  
      data-gallery="${escapeHTML(product.id)}"  
    >  

    <h3>${escapeHTML(product.name)}</h3>  

    <span class="product-status ${available ? "available" : "unavailable"}">  
      ${available ? "Disponible" : "No disponible"}  
    </span>  

    <p>${escapeHTML(product.description || "")}</p>  

    <p class="product-measures">  
      Alto: ${escapeHTML(product.height || "Consultar")} ·  
      Largo: ${escapeHTML(product.length || "Consultar")} ·  
      Ancho: ${escapeHTML(product.width || "Consultar")}  
    </p>  

    <p>  
      Material: ${escapeHTML(product.material || "Consultar")}  
    </p>  

    <strong>${formatPrice(product.price)}</strong>  

    ${available ? `  
      <button class="add-cart-button" data-add-cart="${escapeHTML(product.id)}">  
        Agregar al carrito  
      </button>  
    ` : `  
      <p class="sold-out-message">Esta pieza no está disponible</p>  
    `}  

  </article>  
`;

}).join("");
}

// ==========================================
// GALERÍA DE FOTOGRAFÍAS Y VIDEOS
// ==========================================

const modal = $("galleryModal");
const galleryImage = $("galleryImage");

let galleryVideo = document.createElement("video");
let galleryMedia = [];

galleryVideo.id = "galleryVideo";
galleryVideo.controls = true;
galleryVideo.playsInline = true;
galleryVideo.preload = "metadata";
galleryVideo.style.display = "none";

// Insertar video solamente si existe la fotografía de la galería.
if (galleryImage && galleryImage.parentNode) {
galleryImage.insertAdjacentElement("afterend", galleryVideo);
}

function stopGalleryVideo() {

galleryVideo.pause();
galleryVideo.removeAttribute("src");
galleryVideo.load();

}

// Abrir galería

function openGallery(productId) {

currentProduct = products.find(
product => String(product.id) === String(productId)
);

if (!currentProduct || !modal || !galleryImage) return;

const images = Array.isArray(currentProduct.images)
? currentProduct.images
: [];

const videos = Array.isArray(currentProduct.videos)
? currentProduct.videos
: [];

galleryMedia = [

...images.map(url => ({  
  type: "image",  
  url  
})),  

...videos.map(url => ({  
  type: "video",  
  url  
}))

];

if (!galleryMedia.length) return;

currentImage = 0;

showGalleryImage();

modal.classList.add("open");

}

// Mostrar fotografía o video

function showGalleryImage() {

if (!currentProduct || !galleryMedia.length) return;
if (!galleryImage) return;

const media = galleryMedia[currentImage];

stopGalleryVideo();

if (media.type === "image") {

galleryVideo.style.display = "none";  
galleryImage.style.display = "block";  

galleryImage.src = media.url;  
galleryImage.alt = currentProduct.name;

} else {

galleryImage.style.display = "none";  
galleryVideo.style.display = "block";  

galleryVideo.src = media.url;  
galleryVideo.load();

}

}

// Abrir galería al tocar fotografías

$("productList")?.addEventListener("click", event => {

const image = event.target.closest("[data-gallery]");

if (image) {
openGallery(image.dataset.gallery);
}

});

// Cerrar galería

$("closeGallery")?.addEventListener("click", () => {

stopGalleryVideo();

modal?.classList.remove("open");

if (galleryImage) {
galleryImage.style.display = "block";
}

galleryVideo.style.display = "none";

currentProduct = null;
galleryMedia = [];

});

// Botón anterior

$("previousImage")?.addEventListener("click", () => {

if (!galleryMedia.length) return;

currentImage =
(currentImage - 1 + galleryMedia.length) %
galleryMedia.length;

showGalleryImage();

});

// Botón siguiente

$("nextImage")?.addEventListener("click", () => {

if (!galleryMedia.length) return;

currentImage =
(currentImage + 1) % galleryMedia.length;

showGalleryImage();

});

// ==========================================
// CARRITO
// ==========================================

function saveCart() {

localStorage.setItem("alebrijesCart", JSON.stringify(cart));

renderCart();

}

function renderCart() {

const container = $("cartItems");

if (!container) return;

container.innerHTML = cart.length

? cart.map(product => `  

  <div class="cart-item">  

    <img  
      src="${escapeHTML(product.images?.[0] || "imagenes/LOGO.jpeg")}"  
      alt="${escapeHTML(product.name)}"  
    >  

    <div class="cart-item-info">  

      <b>${escapeHTML(product.name)}</b>  

      <p>${formatPrice(product.price)}</p>  

      <button class="quantity-button"  
        data-minus="${escapeHTML(product.id)}">−</button>  

      ${Number(product.quantity)}  

      <button class="quantity-button"  
        data-plus="${escapeHTML(product.id)}">+</button>  

      <br>  

      <button class="remove-button"  
        data-remove="${escapeHTML(product.id)}">  
        Eliminar  
      </button>  

    </div>  

  </div>  

`).join("")  

: "<p>Tu carrito está vacío 🛒</p>";

const subtotal = cart.reduce(
(sum, product) =>
sum + Number(product.price) * Number(product.quantity),
0
);

const count = cart.reduce(
(sum, product) =>
sum + Number(product.quantity),
0
);

const shipping = 150;

if ($("cartCount")) {
$("cartCount").textContent = count;
}

if ($("subtotal")) {
$("subtotal").textContent = formatPrice(subtotal);
}

if ($("shippingCost")) {
$("shippingCost").textContent = formatPrice(shipping);
}

if ($("total")) {
$("total").textContent =
formatPrice(subtotal + (cart.length ? shipping : 0));
}

}

// ==========================================
// AGREGAR PRODUCTOS AL CARRITO
// ==========================================

$("productList")?.addEventListener("click", event => {

const button = event.target.closest("[data-add-cart]");

if (!button) return;

const product = products.find(
item => String(item.id) === String(button.dataset.addCart)
);

if (!product) return;

const existing = cart.find(
item => String(item.id) === String(product.id)
);

if (existing) {

existing.quantity++;

} else {

cart.push({  
  ...product,  
  quantity: 1  
});

}

saveCart();

alert("¡Producto agregado al carrito! 🛒");

});

// ==========================================
// MODIFICAR Y ELIMINAR PRODUCTOS DEL CARRITO
// ==========================================

$("cartItems")?.addEventListener("click", event => {

const plus = event.target.dataset.plus;
const minus = event.target.dataset.minus;
const remove = event.target.dataset.remove;

if (plus) {

const product = cart.find(  
  item => String(item.id) === String(plus)  
);  

if (product) product.quantity++;

}

if (minus) {

const product = cart.find(  
  item => String(item.id) === String(minus)  
);  

if (product) {  

  product.quantity--;  

  if (product.quantity <= 0) {  

    cart = cart.filter(  
      item => String(item.id) !== String(minus)  
    );  

  }  

}

}

if (remove) {

cart = cart.filter(  
  item => String(item.id) !== String(remove)  
);

}

saveCart();

});

// ==========================================
// ABRIR Y CERRAR FILTROS
// ==========================================

const filterPanel = $("filterPanel");
const filterOverlay = $("filterOverlay");

$("openFilters")?.addEventListener("click", () => {

filterPanel?.classList.add("open");
filterOverlay?.classList.add("open");

});

$("closeFilters")?.addEventListener("click", () => {

filterPanel?.classList.remove("open");
filterOverlay?.classList.remove("open");

});

$("filterOverlay")?.addEventListener("click", () => {

filterPanel?.classList.remove("open");
filterOverlay?.classList.remove("open");

});

$("applyFilters")?.addEventListener("click", () => {

renderProducts();

filterPanel?.classList.remove("open");
filterOverlay?.classList.remove("open");

});

$("clearFilters")?.addEventListener("click", () => {

if ($("categoryFilter")) $("categoryFilter").value = "";
if ($("materialFilter")) $("materialFilter").value = "";

renderProducts();

});

// ==========================================
// ABRIR Y CERRAR CARRITO
// ==========================================

const cartPanel = $("cartPanel");

$("cartButton")?.addEventListener("click", () => {
cartPanel?.classList.add("open");
});

$("closeCart")?.addEventListener("click", () => {
cartPanel?.classList.remove("open");
});

// ==========================================
// PRESENTACIÓN AUTOMÁTICA DEL INICIO
// ==========================================

const slides = [
"imagenes/LOGO.jpeg",
"imagenes/Zorro/ZORRO.jpeg",
"imagenes/Tapir/Tapir.jpeg",
"imagenes/Gorila/Gorila.jpeg",
"imagenes/Jaguar/Jaguar.jpeg"
];

if ($("heroImage")) {

setInterval(() => {

currentSlide = (currentSlide + 1) % slides.length;  

$("heroImage").src = slides[currentSlide];

}, 4000);

}

// ==========================================
// ENVÍO DE DEMOSTRACIÓN
// ==========================================

$("destination")?.addEventListener("input", event => {

const message = $("shippingMessage");

if (!message) return;

message.textContent = /^\d{5}$/.test(event.target.value)
? "Costo de envío estimado: $150 MXN (demostración)"
: "Ingresa un código postal de 5 dígitos.";

});

// ==========================================
// FINALIZAR COMPRA
// ==========================================

$("checkoutButton")?.addEventListener("click", () => {

const postalCode = $("destination")?.value || "";

if (!cart.length) {
alert("Tu carrito está vacío.");
return;
}

if (!/^\d{5}$/.test(postalCode)) {
alert("Ingresa un código postal válido.");
return;
}

alert(
"¡Excelente! Tu pedido está listo para el siguiente paso. " +
"Todavía falta conectar el sistema de pagos y los envíos."
);

});


/* ===================================
   CURSOR ARTESANAL ANCESTRALES
=================================== */

document.addEventListener("DOMContentLoaded", () => {

  const pincel = document.getElementById("cursorPincel");

  if (!pincel || window.matchMedia("(pointer: coarse)").matches) {
    return;
  }

  const coloresArtesanales = [
    "#C85A32",
    "#2B5B84",
    "#D99B26",
    "#3E7B67"
  ];

  let mouseX = -100;
  let mouseY = -100;

  let currentX = -100;
  let currentY = -100;

  let animacionActiva = true;

  window.addEventListener("mousemove", (e) => {
    mouseX = e.clientX;
    mouseY = e.clientY;
  });

  window.addEventListener("mousedown", (e) => {

    pincel.classList.add("presionado");

    crearMancha(e.clientX, e.clientY);

  });

  window.addEventListener("mouseup", () => {
    pincel.classList.remove("presionado");
  });

  window.addEventListener("blur", () => {
    pincel.classList.remove("presionado");
  });

  function crearMancha(x, y) {

    const mancha = document.createElement("div");

    mancha.classList.add("gota-pintura");

    const colorRandom =
      coloresArtesanales[
        Math.floor(Math.random() * coloresArtesanales.length)
      ];

    mancha.style.backgroundColor = colorRandom;
    mancha.style.left = `${x}px`;
    mancha.style.top = `${y}px`;

    document.body.appendChild(mancha);

    setTimeout(() => {
      mancha.remove();
    }, 600);

  }

  function animarCursor() {

    if (!animacionActiva) return;

    currentX += (mouseX - currentX) * 0.45;
    currentY += (mouseY - currentY) * 0.45;

    pincel.style.transform =
      `translate3d(${currentX}px, ${currentY}px, 0)`;

    requestAnimationFrame(animarCursor);

  }

  animarCursor();

});





// ==========================================
// INICIAR TIENDA
// ==========================================

renderCart();
loadProducts();