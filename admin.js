//alert("ADMIN.JS ESTÁ FUNCIONANDO");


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
// ELEMENTOS Y VARIABLES
// ==========================================

const $ = id => document.getElementById(id);

let currentUser = null;
let products = [];

const formatPrice = value =>
  Number(value || 0).toLocaleString("es-MX", {
    style: "currency",
    currency: "MXN"
  });

function escapeHTML(value = "") {
  return String(value).replace(/[&<>"']/g, char => ({
    "&": "&amp;",
    "<": "&lt;",
    ">": "&gt;",
    '"': "&quot;",
    "'": "&#039;"
  })[char]);
}

function showMessage(id, message, error = false) {
  const element = $(id);
  if (!element) return;

  element.textContent = message;
  element.classList.toggle("error", error);
}

// ==========================================
// INICIAR SESIÓN
// ==========================================

$("loginForm").addEventListener("submit", async event => {
  event.preventDefault();

  const email = $("email").value.trim();
  const password = $("password").value;

  const button = $("loginForm").querySelector(
    'button[type="submit"]'
  );

  button.disabled = true;
  button.textContent = "Ingresando...";

  showMessage("loginMessage", "Verificando acceso...");

  try {
    const { data, error } = await db.auth.signInWithPassword({
      email,
      password
    });

    if (error) throw error;

    await enterAdmin(data.user);

  } catch (error) {
    showMessage(
      "loginMessage",
      error.message || "No fue posible iniciar sesión.",
      true
    );
  } finally {
    button.disabled = false;
    button.textContent = "Entrar al panel";
  }
});

// ==========================================
// VERIFICAR QUE SEA ADMINISTRADOR
// ==========================================

async function enterAdmin(user) {
  const { data, error } = await db
    .from("admin_users")
    .select("user_id")
    .eq("user_id", user.id)
    .maybeSingle();

  if (error) {
    await db.auth.signOut();
    throw new Error(
      "No pudimos verificar tus permisos de administrador: " +
      error.message
    );
  }

  if (!data) {
    await db.auth.signOut();
    throw new Error(
      "Esta cuenta no tiene permisos para administrar la tienda."
    );
  }

  currentUser = user;

  $("loginSection").classList.add("hidden");
  $("adminSection").classList.remove("hidden");
  $("logoutButton").classList.remove("hidden");

  await loadOptions();
  await loadProducts();
}

// ==========================================
// COMPROBAR SESIÓN EXISTENTE
// ==========================================

async function checkSession() {
  const { data, error } = await db.auth.getSession();

  if (error) {
    showMessage("loginMessage", error.message, true);
    return;
  }

  if (data.session) {
    try {
      await enterAdmin(data.session.user);
    } catch (error) {
      showMessage("loginMessage", error.message, true);
    }
  }
}

// ==========================================
// CERRAR SESIÓN
// ==========================================

$("logoutButton").addEventListener("click", async () => {
  await db.auth.signOut();
  currentUser = null;

  $("adminSection").classList.add("hidden");
  $("loginSection").classList.remove("hidden");
  $("logoutButton").classList.add("hidden");

  $("password").value = "";
  showMessage("loginMessage", "Sesión cerrada.");
});

// ==========================================
// CARGAR CATEGORÍAS Y MATERIALES
// ==========================================

async function loadOptions() {
  await Promise.all([
    loadSelect("categories", "category", "Selecciona una categoría"),
    loadSelect("materials", "material", "Selecciona un material")
  ]);
}

async function loadSelect(table, selectId, placeholder) {
  const select = $(selectId);

  const { data, error } = await db
    .from(table)
    .select("name")
    .order("name");

  if (error) {
    console.error(error);
    showMessage(
      "formMessage",
      "Error al cargar " + table + ": " + error.message,
      true
    );
    return;
  }

  const previousValue = select.value;

  select.innerHTML = "";

  const first = document.createElement("option");
  first.value = "";
  first.textContent = placeholder;
  select.appendChild(first);

  (data || []).forEach(item => {
    const option = document.createElement("option");
    option.value = item.name;
    option.textContent = item.name;
    select.appendChild(option);
  });

  if ([...select.options].some(o => o.value === previousValue)) {
    select.value = previousValue;
  }
}

// ==========================================
// AGREGAR CATEGORÍA
// ==========================================

$("addCategoryButton").addEventListener("click", async () => {
  const name = prompt("Escribe el nombre de la nueva categoría:");

  if (!name || !name.trim()) return;

  const { error } = await db
    .from("categories")
    .insert({ name: name.trim() });

  if (error) {
    alert("No se pudo agregar la categoría: " + error.message);
    return;
  }

  await loadSelect(
    "categories",
    "category",
    "Selecciona una categoría"
  );

  $("category").value = name.trim();
  alert("¡Categoría agregada!");
});

// ==========================================
// AGREGAR MATERIAL
// ==========================================

$("addMaterialButton").addEventListener("click", async () => {
  const name = prompt("Escribe el nombre del nuevo material:");

  if (!name || !name.trim()) return;

  const { error } = await db
    .from("materials")
    .insert({ name: name.trim() });

  if (error) {
    alert("No se pudo agregar el material: " + error.message);
    return;
  }

  await loadSelect(
    "materials",
    "material",
    "Selecciona un material"
  );

  $("material").value = name.trim();
  alert("¡Material agregado!");
});

// ==========================================
// CARGAR PRODUCTOS
// ==========================================

async function loadProducts() {
  const container = $("productsList");

  container.innerHTML = "<p>Cargando productos...</p>";

  const { data, error } = await db
    .from("products")
    .select("*")
    .order("id", { ascending: false });

  if (error) {
    container.innerHTML = "<p>Error: " +
      escapeHTML(error.message) + "</p>";
    return;
  }

  products = data || [];
  renderProducts();
}

// ==========================================
// MOSTRAR PRODUCTOS
// ==========================================

function renderProducts() {
  const container = $("productsList");

  if (!products.length) {
    container.innerHTML = "<p>Aún no hay productos registrados.</p>";
    return;
  }

  container.innerHTML = products.map(product => {
    const image = product.images?.[0] || "";

    const statusText = {
      available: "Disponible",
      unavailable: "No disponible",
      hidden: "Oculto"
    }[product.status] || product.status;

    return `
      <article class="admin-product">

        ${image ? `
          <img
            src="${escapeHTML(image)}"
            alt="${escapeHTML(product.name)}"
            style="width:100px;height:100px;object-fit:contain"
          >
        ` : ""}

        <div>
          <h3>${escapeHTML(product.name)}</h3>
          <p>${formatPrice(product.price)}</p>
          <p>${escapeHTML(product.category || "")}</p>
          <p>${escapeHTML(product.material || "")}</p>
          <p>${escapeHTML(statusText)}</p>

          <button type="button" data-edit="${product.id}">
            Editar
          </button>

          <button type="button" data-delete="${product.id}">
            Eliminar
          </button>
        </div>

      </article>
    `;
  }).join("");
}

// ==========================================
// SUBIR FOTOGRAFÍAS
// ==========================================

async function uploadPhotos(files) {
  const urls = [];

  for (const file of files) {
    const safeName = file.name.replace(/[^a-zA-Z0-9._-]/g, "_");

    const path =
      currentUser.id + "/" + Date.now() + "-" +
      Math.random().toString(36).slice(2) + "-" + safeName;

    const { error } = await db.storage
      .from("product-images")
      .upload(path, file, {
        contentType: file.type,
        upsert: false
      });

    if (error) throw error;

    const { data } = db.storage
      .from("product-images")
      .getPublicUrl(path);

    urls.push(data.publicUrl);
  }

  return urls;
}



// ==========================================
// SUBIR VIDEOS
// ==========================================

async function uploadVideos(files) {
  const urls = [];

  for (const file of files) {
    if (!file.type.startsWith("video/")) {
      throw new Error("Selecciona solamente archivos de video.");
    }

    const safeName = file.name.replace(/[^a-zA-Z0-9._-]/g, "_");

    const path =
      currentUser.id + "/" + Date.now() + "-" +
      Math.random().toString(36).slice(2) + "-" + safeName;

    const { error } = await db.storage
      .from("product-videos")
      .upload(path, file, {
        contentType: file.type,
        upsert: false
      });

    if (error) throw error;

    const { data } = db.storage
      .from("product-videos")
      .getPublicUrl(path);

    urls.push(data.publicUrl);
  }

  return urls;
}









// ==========================================
// GUARDAR PRODUCTO
// ==========================================

$("productForm").addEventListener("submit", async event => {
  event.preventDefault();

  const button = $("saveButton");
  button.disabled = true;
  button.textContent = "Guardando...";

  try {
    const id = $("productId").value;

    const images = $("imageUrls").value
      .split("\n")
      .map(url => url.trim())
      .filter(Boolean);

    const files = Array.from($("photos").files);
const videoFiles = Array.from($("videos").files);

const newImages = await uploadPhotos(files);
const newVideos = await uploadVideos(videoFiles);

const videos = $("videoUrls").value
  .split("\n")
  .map(url => url.trim())
  .filter(Boolean);

    const product = {
  name: $("name").value.trim(),
  description: $("description").value.trim(),
  price: Number($("price").value),
  height: $("height").value.trim(),
  length: $("length").value.trim(),
  width: $("width").value.trim(),
  material: $("material").value,
  category: $("category").value,
  status: $("status").value,

  images: [...images, ...newImages],
  videos: [...videos, ...newVideos]
};

    if (!product.material || !product.category) {
      throw new Error("Selecciona un material y una categoría.");
    }

    let result;

    if (id) {
      result = await db
        .from("products")
        .update(product)
        .eq("id", id);
    } else {
      result = await db
        .from("products")
        .insert(product);
    }

    if (result.error) throw result.error;

    showMessage(
      "formMessage",
      id ? "¡Producto actualizado!" : "¡Producto agregado!"
    );

    resetForm();
    await loadProducts();

  } catch (error) {
    showMessage(
      "formMessage",
      "No se pudo guardar: " + error.message,
      true
    );
  } finally {
    button.disabled = false;
    button.textContent = "Guardar producto";
  }
});

// ==========================================
// EDITAR PRODUCTO
// ==========================================

async function editProduct(id) {
  const product = products.find(p => String(p.id) === String(id));

  if (!product) return;

  $("productId").value = product.id;
  $("name").value = product.name || "";
  $("description").value = product.description || "";
  $("price").value = product.price || "";
  $("height").value = product.height || "";
  $("length").value = product.length || "";
  $("width").value = product.width || "";
  $("material").value = product.material || "";
  $("category").value = product.category || "";
  $("status").value = product.status || "available";
  $("imageUrls").value = (product.images || []).join("\n");
  $("photos").value = "";
  $("videoUrls").value = (product.videos || []).join("\n");
  $("videos").value = "";

  $("formTitle").textContent = "Editar alebrije";
  $("saveButton").textContent = "Actualizar producto";

  window.scrollTo({ top: 0, behavior: "smooth" });
}

// ==========================================
// ELIMINAR PRODUCTO
// ==========================================

async function deleteProduct(id) {
  const product = products.find(p => String(p.id) === String(id));

  if (!product) return;

  if (!confirm(`¿Seguro que deseas eliminar "${product.name}"?`)) {
    return;
  }

  const { error } = await db
    .from("products")
    .delete()
    .eq("id", id);

  if (error) {
    alert("No se pudo eliminar: " + error.message);
    return;
  }

  alert("Producto eliminado.");
  await loadProducts();
}

// ==========================================
// BOTONES DE EDITAR Y ELIMINAR
// ==========================================

$("productsList").addEventListener("click", event => {
  const editId = event.target.dataset.edit;
  const deleteId = event.target.dataset.delete;

  if (editId) editProduct(editId);
  if (deleteId) deleteProduct(deleteId);
});

// ==========================================
// LIMPIAR FORMULARIO
// ==========================================

function resetForm() {
  $("productForm").reset();

  $("productId").value = "";
  $("imageUrls").value = "";
  $("videoUrls").value = "";
  $("videos").value = "";

  $("formTitle").textContent = "Agregar alebrije";
  $("saveButton").textContent = "Guardar producto";
}

$("newProductButton").addEventListener("click", resetForm);
$("cancelButton").addEventListener("click", resetForm);

$("refreshButton").addEventListener("click", async () => {
  await loadOptions();
  await loadProducts();
});




const togglePassword = document.getElementById("togglePassword");
const passwordInput = document.getElementById("password");

togglePassword.addEventListener("click", () => {
  const isPassword = passwordInput.type === "password";

  passwordInput.type = isPassword ? "text" : "password";

  togglePassword.textContent = isPassword ? "🙈" : "👁️";

  togglePassword.setAttribute(
    "aria-label",
    isPassword ? "Ocultar contraseña" : "Mostrar contraseña"
  );
});




const togglePassword = document.getElementById("togglePassword");
const passwordInput = document.getElementById("password");

togglePassword.addEventListener("click", () => {
  const mostrar = passwordInput.type === "password";

  passwordInput.type = mostrar ? "text" : "password";

  togglePassword.textContent = mostrar ? "🙈" : "👁️";
});





// ==========================================
// INICIAR ADMINISTRADOR
// ==========================================

checkSession();
