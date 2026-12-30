
/* =========================================
   ANCESTRALES - ESTILOS GENERALES
========================================= */

* {
  margin: 0;
  padding: 0;
  box-sizing: border-box;
}

html {
  scroll-behavior: smooth;
  scroll-padding-top: 90px;
}

body {
  font-family: Arial, sans-serif;
  background: #faf8f5;
  color: #292522;
  overflow-x: hidden;
}

img {
  max-width: 100%;
}

button, a, select, input {
  -webkit-tap-highlight-color: transparent;
}

button {
  cursor: pointer;
  border: none;
}


/* =========================================
   ENCABEZADO
========================================= */

.header {
  background: #292522;
  color: white;
  padding: 18px 6%;
  display: flex;
  justify-content: space-between;
  align-items: center;
  position: sticky;
  top: 0;
  z-index: 10;
}

.logo {
  color: #e7bd87;
  font-size: 25px;
  font-weight: bold;
  text-decoration: none;
}

nav {
  display: flex;
  gap: 25px;
}

nav a {
  color: white;
  text-decoration: none;
  font-size: 15px;
}

nav a:hover {
  color: #e7bd87;
}

/* Carrito completamente oculto */

#cartButton,
#cartPanel,
.cart-button,
.cart-panel {
  display: none !important;
}


/* =========================================
   PORTADA
========================================= */

.hero {
  height: 460px;
  position: relative;
  overflow: hidden;
}

.hero img {
  width: 100%;
  height: 100%;
  object-fit: cover;
  object-position: center;
  filter: brightness(55%);
  transition: opacity .5s;
}

.hero-text {
  position: absolute;
  top: 50%;
  left: 10%;
  right: 8%;
  transform: translateY(-50%);
  color: white;
}

.hero-text h1 {
  font-size: clamp(32px, 5vw, 55px);
  margin: 15px 0 25px;
}

.hero-text p {
  line-height: 1.6;
}

.main-button {
  display: inline-block;
  background: #b66c3e;
  color: white;
  padding: 14px 24px;
  border-radius: 5px;
  text-decoration: none;
  font-weight: bold;
  cursor: pointer;
}

.main-button:hover {
  opacity: .85;
}


/* =========================================
   CATÁLOGO
========================================= */

.catalog {
  width: 100%;
  max-width: 1500px;
  margin: auto;
  padding: 55px 5%;
}

.catalog-heading {
  display: flex;
  justify-content: space-between;
  align-items: center;
  gap: 15px;
  margin-bottom: 30px;
}

.catalog-heading h2 {
  font-size: 30px;
  margin-bottom: 10px;
  color: #49352b;
}

.catalog-heading p {
  color: #777;
  font-size: 14px;
}


/* =========================================
   BOTÓN DE FILTROS
========================================= */

.filter-button {
  display: inline-flex;
  align-items: center;
  justify-content: center;
  gap: 9px;
  padding: 12px 18px;
  min-height: 44px;
  background: #49352b;
  color: white;
  border-radius: 30px;
  font-size: 15px;
  font-weight: bold;
  flex-shrink: 0;
  transition: .25s;
}

.filter-button:hover {
  background: #704f3d;
  transform: translateY(-2px);
}


/* =========================================
   CUADRÍCULA DE PRODUCTOS
   COMPUTADORAS Y LAPTOPS
========================================= */

#productList.products {
  display: grid !important;

  /* Cinco productos por fila */
  grid-template-columns: repeat(5, minmax(0, 1fr)) !important;

  gap: 20px;
  width: 100%;
  align-items: start;
}

.product {
  width: 100%;
  min-width: 0;
  max-width: 100%;
  overflow: hidden;
  background: white;
  border-radius: 10px;
  box-shadow: 0 4px 15px #00000010;
  padding-bottom: 12px;
  text-align: left;
  transition: transform .2s;
}

.product:hover {
  transform: translateY(-3px);
}


/* =========================================
   FOTOGRAFÍAS DE PRODUCTOS
========================================= */

#productList .product img {
  display: block;
  width: 100% !important;

  /* Altura controlada para evitar imágenes enormes */
  height: 155px !important;
  max-height: 155px !important;

  object-fit: contain !important;
  object-position: center;

  background: #fffdf9;
  padding: 8px;

  cursor: zoom-in;
}


/* =========================================
   INFORMACIÓN DE PRODUCTOS
========================================= */

.product h3 {
  font-size: 15px;
  line-height: 1.35;
  margin: 10px 12px;
  color: #49352b;
}

.product p {
  font-size: 12px;
  line-height: 1.5;
  color: #777;
  margin: 8px 12px;
}

.product strong {
  display: block;
  color: #a45e34;
  font-size: 16px;
  margin: 9px 12px;
}

.product-measures {
  font-size: 11px !important;
  color: #74665d !important;
  line-height: 1.5;
}


/* =========================================
   DISPONIBILIDAD
========================================= */

.product-status {
  display: inline-block;
  padding: 5px 9px;
  margin: 5px 12px;
  border-radius: 15px;
  font-size: 11px;
  font-weight: 600;
}

.product-status.available {
  background: #e5f3e8;
  color: #27643a;
}

.product-status.unavailable {
  background: #f5e8e5;
  color: #b83225;
}

.sold-out-message {
  color: #b83225 !important;
  font-size: 12px;
  font-weight: 600;
}


/* =========================================
   OCULTAR FUNCIONES DE COMPRA
========================================= */

.add-button,
.add-cart-button,
.whatsapp-button {
  display: none !important;
}


/* =========================================
   PRODUCTOS SIN RESULTADOS
========================================= */

.no-products {
  grid-column: 1 / -1;
  padding: 45px 15px;
  color: #777;
  text-align: center;
}


/* =========================================
   PANEL LATERAL DE FILTROS
========================================= */

.filter-overlay {
  position: fixed;
  inset: 0;
  background: rgba(0,0,0,.45);
  z-index: 39;
  opacity: 0;
  visibility: hidden;
  transition: .3s;
}

.filter-overlay.open {
  opacity: 1;
  visibility: visible;
  cursor: pointer;
}

.filter-panel {
  position: fixed;
  top: 0;
  right: 0;
  width: min(400px, 90%);
  height: 100vh;
  background: #fffdf9;
  z-index: 40;
  padding: 25px;
  box-shadow: -5px 0 25px #0002;
  transform: translateX(105%);
  transition: transform .35s ease;
  display: flex;
  flex-direction: column;
  overflow-y: auto;
}

.filter-panel.open {
  transform: translateX(0);
}

.filter-heading {
  display: flex;
  justify-content: space-between;
  align-items: center;
  padding-bottom: 20px;
  border-bottom: 1px solid #e8ded4;
}

.filter-heading h2 {
  font-size: 22px;
  color: #49352b;
}

.filter-heading button {
  background: transparent;
  font-size: 25px;
  color: #49352b;
}

.filter-content {
  display: flex;
  flex-direction: column;
  gap: 12px;
  padding-top: 25px;
}

.filter-content label {
  font-weight: bold;
  color: #49352b;
  margin-top: 10px;
}

.filter-content select {
  width: 100%;
  padding: 13px;
  border: 1px solid #ded3c8;
  border-radius: 8px;
  background: white;
  color: #49352b;
  font-size: 15px;
}

.filter-content select:focus {
  outline: none;
  border-color: #b66c3e;
}

.filter-actions {
  display: flex;
  flex-direction: column;
  gap: 12px;
  margin-top: auto;
  padding-top: 25px;
}

.clear-filters {
  background: transparent;
  border: 1px solid #b66c3e;
  color: #a45e34;
  padding: 13px;
  border-radius: 6px;
  font-weight: bold;
}

.filter-actions .main-button {
  width: 100%;
}


/* =========================================
   GALERÍA DE FOTOGRAFÍAS Y VIDEOS
========================================= */

.modal {
  display: none;
  position: fixed;
  inset: 0;
  background: rgba(0,0,0,.93);
  z-index: 50;
  align-items: center;
  justify-content: center;
  gap: 15px;
  padding: 20px;
}

.modal.open {
  display: flex;
}

.modal img {
  max-width: 75%;
  max-height: 80vh;
  width: auto;
  height: auto;
  object-fit: contain;
}

.modal button {
  background: white;
  color: #292522;
  border-radius: 50%;
  padding: 12px;
  min-width: 42px;
  min-height: 42px;
  font-size: 18px;
}

.modal .modal-close {
  position: absolute;
  top: 20px;
  right: 25px;
  background: transparent;
  color: white;
  font-size: 28px;
}

#galleryVideo {
  max-width: 75%;
  max-height: 80vh;
  width: auto;
  height: auto;
  object-fit: contain;
  border-radius: 8px;
  background: black;
}


/* =========================================
   PIE DE PÁGINA
========================================= */

.footer {
  background: #49352b;
  color: #fffdf9;
  text-align: center;
  padding: 45px 20px;
  margin-top: 40px;
  line-height: 1.8;
}

.footer h2 {
  color: #e6a36a;
  font-size: 28px;
  margin-bottom: 10px;
}

.social-links {
  display: flex;
  justify-content: center;
  flex-wrap: wrap;
  gap: 15px;
  margin: 25px 0;
}

.social {
  display: inline-flex;
  align-items: center;
  justify-content: center;
  gap: 8px;
  padding: 12px 20px;
  border-radius: 30px;
  color: white;
  text-decoration: none;
  font-weight: bold;
  font-size: 14px;
  transition: transform .2s;
}

.social:hover {
  transform: translateY(-4px);
}

.whatsapp {
  background: #25d366;
}

.instagram {
  background: #c13584;
}

.facebook {
  background: #1877f2;
}

.tiktok {
  background: #000;
}

.email {
  background: #704f21;
}

.copyright {
  font-size: 13px;
  margin-top: 30px;
  opacity: .8;
}


/* =========================================
   LAPTOPS MEDIANAS
   4 PRODUCTOS POR FILA
========================================= */

@media screen and (min-width: 901px) and (max-width: 1199px) {

  .catalog {
    padding: 35px 3%;
  }

  #productList.products {
    grid-template-columns: repeat(4, minmax(0, 1fr)) !important;
    gap: 16px;
  }

  #productList .product img {
    height: 155px !important;
    max-height: 155px !important;
  }

}


/* =========================================
   COMPUTADORAS Y LAPTOPS GRANDES
   5 PRODUCTOS POR FILA
========================================= */

@media screen and (min-width: 1200px) {

  .catalog {
    max-width: 1500px;
    padding: 40px 35px;
  }

  #productList.products {
    grid-template-columns: repeat(5, minmax(0, 1fr)) !important;
    gap: 20px;
  }

  #productList .product img {
    height: 155px !important;
    max-height: 155px !important;
  }

}


/* =========================================
   TABLETS HORIZONTALES
========================================= */

@media screen and (min-width: 768px) and (max-width: 900px) {

  .catalog {
    padding: 40px 4%;
  }

  #productList.products {
    grid-template-columns: repeat(4, minmax(0, 1fr)) !important;
    gap: 13px;
  }

  #productList .product img {
    height: 145px !important;
    max-height: 145px !important;
  }

  .product h3 {
    font-size: 13px;
  }

  .product p {
    font-size: 11px;
  }

}


/* =========================================
   TABLETS VERTICALES
========================================= */

@media screen and (min-width: 601px) and (max-width: 767px) {

  .catalog {
    padding: 40px 4%;
  }

  #productList.products {
    grid-template-columns: repeat(3, minmax(0, 1fr)) !important;
    gap: 12px;
  }

  #productList .product img {
    height: 135px !important;
    max-height: 135px !important;
  }

}


/* =========================================
   CELULARES
========================================= */

@media screen and (max-width: 600px) {

  .header {
    padding: 15px;
    flex-wrap: wrap;
    gap: 14px;
  }

  .logo {
    font-size: 21px;
  }

  nav {
    gap: 15px;
  }

  nav a {
    font-size: 14px;
  }

  .hero {
    height: 380px;
  }

  .hero-text {
    left: 6%;
    right: 6%;
  }

  .hero-text h1 {
    line-height: 1.15;
    font-size: 36px;
  }

  .catalog {
    padding: 40px 5%;
  }

  .catalog-heading {
    gap: 10px;
    margin-bottom: 22px;
  }

  .catalog-heading h2 {
    font-size: 23px;
  }

  .catalog-heading p {
    font-size: 12px;
  }

  .filter-button {
    padding: 10px 12px;
    font-size: 13px;
  }

  #productList.products {
    grid-template-columns: repeat(2, minmax(0, 1fr)) !important;
    gap: 12px;
  }

  #productList .product {
    border-radius: 9px;
    padding-bottom: 10px;
  }

  #productList .product img {
    height: auto !important;
    max-height: none !important;
    aspect-ratio: 1 / 1;
    object-fit: contain !important;
    padding: 5px;
  }

  .product h3 {
    font-size: 14px;
    margin: 8px 9px;
  }

  .product p {
    font-size: 11px;
    margin: 6px 9px;
  }

  .product strong {
    font-size: 15px;
    margin: 8px 9px;
  }

  .product-status {
    font-size: 10px;
    margin: 4px 9px;
  }

  .product-measures {
    font-size: 10px !important;
  }

  .filter-panel {
    width: 90%;
    padding: 22px;
  }

  .modal {
    gap: 7px;
    padding: 10px;
  }

  .modal img {
    max-width: calc(100% - 80px);
    max-height: 70vh;
  }

  #galleryVideo {
    max-width: 90%;
    max-height: 65vh;
    width: 90%;
  }

  .modal button {
    min-width: 35px;
    min-height: 35px;
    padding: 8px;
    font-size: 15px;
  }

  .social-links {
    gap: 10px;
  }

  .social {
    padding: 11px 13px;
    font-size: 12px;
  }

  .footer {
    padding: 35px 15px;
  }

}


/* =========================================
   CELULARES MUY PEQUEÑOS
========================================= */

@media screen and (max-width: 360px) {

  .catalog-heading h2 {
    font-size: 20px;
  }

  .filter-button {
    padding: 9px;
  }

  #productList.products {
    gap: 9px;
  }

  .product h3 {
    font-size: 12px;
  }

  .product p {
    font-size: 10px;
  }

}
