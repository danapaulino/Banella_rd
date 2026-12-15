/** English and Spanish text for the app. The owner app is always Spanish. */

import { useEffect, useState } from "preact/hooks";

import { currentPath } from "./router";
import type { Category, OrderStatus, Tint } from "../types";

export type Lang = "en" | "es";

const LANG_KEY = "banella.lang.v1";

const en = {
  /* Shared */
  "common.loading": "Loading the bakery…",
  "common.dismiss": "Dismiss",
  "common.closeDialog": "Close dialog",
  "common.backHome": "Back to home",
  "common.notFoundTitle": "We could not find that page.",
  "common.notFoundBody": "The bake may have sold out, or the link is old.",
  "common.serverError": "The server said no ({status}).",

  /* Customer navigation and footer */
  "nav.home": "Home",
  "nav.menu": "Menu",
  "nav.story": "Our story",
  "nav.pickup": "Pickup",
  "nav.contact": "Contact",
  "nav.owner": "Owner",
  "nav.cart": "Order",
  "nav.toggle": "Toggle navigation",
  "nav.main": "Main",
  "nav.language": "Language",
  "brand.home": "BANELLA home",
  "footer.explore": "Explore",
  "footer.visit": "Contact",
  "footer.owner": "Owner",
  "footer.ownerSignIn": "Owner sign in",
  "footer.demo": "Demo data for learning.",
  "footer.descriptor": "Sourdough bread and more",

  /* Home */
  "home.eyebrow": "Sourdough bread and more",
  "home.title1": "Baked slowly.",
  "home.title2": "Shared warmly.",
  "home.lead":
    "A home bakery made with love for artisan bread. Every loaf is born from sourdough starter, patience, and many hours of dedication, to reach your home.",
  "home.ctaMenu": "Explore the menu",
  "home.ctaPickup": "How pickup works",
  "home.thisWeek": "This week",
  "home.featured": "Featured bakes",
  "home.seeAll": "See the full menu →",
  "home.storyEyebrow": "Our story",
  "home.storyTitle": "Patience is an ingredient.",
  "home.storyBody":
    "Every loaf starts the day before. We feed the starter, mix by hand, and let time do the work. Nothing is rushed, and nothing is wasted.",
  "home.readStory": "Read our story",
  "home.goodToKnow": "Good to know",
  "home.orderingTitle": "Ordering and pickup",
  "home.orderOnline": "Order online",
  "home.orderOnlineBody":
    "Choose your bakes and a pickup window. Pay at the door.",
  "home.startOrder": "Start an order →",
  "home.pickupTitle": "Pickup",
  "home.pickupDetails": "Pickup details →",
  "home.sayHello": "Say hello",
  "home.contactUs": "Contact us →",
  "home.photoAlt":
    "A loaf of sourdough dough resting in a wicker basket with a jar of starter beside it",

  /* Menu */
  "menu.eyebrow": "The menu",
  "menu.title": "Fresh from the oven",
  "menu.lead":
    "Availability changes with the day, so the menu shows what is on the shelf right now.",
  "menu.filter": "Filter by category",
  "menu.search": "Search bakes",
  "menu.emptyTitle": "No bakes match that search",
  "menu.emptyBody": "Try another word or choose a different category.",

  /* Categories */
  "category.all": "All",
  "category.Sourdough": "Sourdough",
  "category.Sweet bakes": "Sweet bakes",
  "category.Savory": "Savory",
  "category.Pantry": "Pantry",

  /* Product card and detail */
  "card.view": "View {name}",
  "card.soldOut": "Sold out",
  "card.add": "Add",
  "detail.back": "← Back to the menu",
  "detail.availability": "Availability",
  "detail.soldOut": "Sold out",
  "detail.left": "{count} left this week",
  "detail.allergens": "Allergens",
  "detail.soldOutNote":
    "This bake is sold out. Try another loaf from the menu.",
  "detail.decrease": "Decrease quantity",
  "detail.increase": "Increase quantity",
  "detail.add": "Add to order",
  "detail.added":
    "Added to your basket. Use the Order button to check out.",
  "detail.note":
    "Baked fresh for your pickup day. Ingredients and allergens are provided by the bakery.",
  "detail.more": "More {category}",

  /* Story */
  "story.eyebrow": "Our story",
  "story.title": "How was Banella born? 🤎",
  "story.lead":
    "Banella began with the desire to start a business, to find something that kept me busy and, at the same time, allowed me to create something of my own.",
  "story.paragraph2":
    "What started as a restlessness and a wish to do something different slowly became a passion for artisan bread. Among flour, water, sourdough starter, and many hours of dedication, I discovered the satisfaction of making something with my own hands.",
  "story.paragraph3":
    "Today, Banella is much more than a business: it is a project made with love, patience, and dedication, growing with every loaf that reaches your home.",
  "story.paragraph4":
    "And even though the road continues, it fills me with joy to know that it all began with the simple wish to try. 🤎",
  "story.photoAlt": "Hands kneading a loaf of sourdough bread on a wooden table",

  /* Pickup */
  "pickup.eyebrow": "Order and pickup",
  "pickup.title": "Simple, like it should be",
  "pickup.lead":
    "Order online, then collect your bakes at the bakery door. This is how it works.",
  "pickup.step1Title": "Choose your bakes",
  "pickup.step1Body":
    "Browse the menu and add what you like to your basket.",
  "pickup.step2Title": "Pick a window",
  "pickup.step2Body": "Select a pickup day and time that suits you.",
  "pickup.step3Title": "Collect and pay",
  "pickup.step3Body": "Pay at the door when you pick up your order.",
  "pickup.thisWeek": "This week",
  "pickup.windows": "Pickup windows",
  "pickup.capacity":
    "Capacity is limited so every loaf is baked to order.",
  "pickup.closed": "Closed",
  "pickup.full": "Full",
  "pickup.left": "{count} left",
  "pickup.details": "The details",
  "pickup.note": "Pickup note",
  "pickup.orders": "Orders",
  "pickup.openNow": "Open now",
  "pickup.paused": "Paused",
  "pickup.changes": "Changes",
  "pickup.changesBody": "Message us at least 24 hours before pickup.",
  "pickup.allergens": "Allergens",
  "pickup.allergensBody":
    "Bakes are made in a kitchen that handles gluten, dairy, eggs, nuts, and sesame.",
  "pickup.start": "Start an order",

  /* Contact */
  "contact.eyebrow": "Contact",
  "contact.title": "Come say hello",
  "contact.lead":
    "We are a small team. More ways to contact us are coming soon.",
  "contact.bakery": "The bakery",
  "contact.pickup": "Pickup",
  "contact.note": "A note",
  "contact.noteBody":
    "Want to know what is baking this week? The menu is always the freshest place to look.",
  "contact.seeMenu": "See the menu",

  /* Basket */
  "cart.eyebrow": "Your order",
  "cart.title": "Basket",
  "cart.close": "Close basket",
  "cart.emptyTitle": "Your basket is empty",
  "cart.emptyBody": "Add a loaf or a sweet bake from the menu.",
  "cart.each": "{price} each",
  "cart.decrease": "Decrease {name}",
  "cart.increase": "Increase {name}",
  "cart.remove": "Remove",
  "cart.total": "Total",
  "cart.continue": "Continue to pickup",
  "cart.paused": "Ordering is paused right now. Please check back soon.",
  "cart.errFields": "Please add your name, email, and phone.",
  "cart.errPickup": "Please choose a pickup date and time.",
  "cart.errEmpty": "Your order is empty.",
  "cart.errSave": "We could not save your order. Please try again.",
  "cart.name": "Full name",
  "cart.email": "Email",
  "cart.phone": "Phone",
  "cart.date": "Pickup date",
  "cart.time": "Pickup time",
  "cart.notes": "Notes",
  "cart.notesHint": "Optional. Allergies, slicing, gift box.",
  "cart.back": "Back",
  "cart.place": "Place order · {total}",
  "cart.placing": "Placing order…",
  "cart.received": "Order received",
  "cart.thanks": "Thank you.",
  "cart.confirmBefore": "Your order",
  "cart.confirmAfter": "is in. We will have it ready for pickup.",
  "cart.backToBakery": "Back to the bakery",

  /* Orders status */
  "status.new": "New",
  "status.confirmed": "Confirmed",
  "status.ready": "Ready",
  "status.completed": "Completed",
  "status.cancelled": "Cancelled",

  /* Dates */
  "date.today": "Today",
  "date.tomorrow": "Tomorrow",
  "date.yesterday": "Yesterday",

  /* Greetings */
  "greeting.morning": "Good morning",
  "greeting.afternoon": "Good afternoon",
  "greeting.evening": "Good evening",

  /* Tables */
  "table.order": "Order",
  "table.customer": "Customer",
  "table.pickup": "Pickup",
  "table.status": "Status",
  "table.total": "Total",
  "table.items": "Items",
  "table.view": "View",
  "table.item": "Item",
  "table.qty": "Qty",
  "table.price": "Price",
  "table.subtotal": "Subtotal",
  "table.product": "Product",
  "table.category": "Category",
  "table.stock": "Stock",
  "table.ingredient": "Ingredient",
  "table.lowAt": "Low at",
  "table.window": "Window",
  "table.booked": "Booked",
  "table.capacity": "Capacity",

  /* Store messages */
  "store.signInAgain": "Please sign in again.",
  "store.genericError": "Something went wrong.",
  "store.notFound": "We could not find that item.",
  "store.productUnavailable": "One of the products is no longer available.",
  "store.productSoldOut": "A product is sold out or low on stock.",

  /* Owner app */
  "admin.ownerApp": "Owner app",
  "admin.nav.dashboard": "Dashboard",
  "admin.nav.orders": "Orders",
  "admin.nav.products": "Products",
  "admin.nav.inventory": "Inventory",
  "admin.nav.schedule": "Schedule",
  "admin.nav.settings": "Settings",
  "admin.nav.label": "Owner app",
  "admin.viewSite": "View site",
  "admin.signOut": "Sign out",
  "admin.toggleNav": "Toggle owner navigation",

  /* Dashboard */
  "admin.dash.title": "Dashboard",
  "admin.dash.subtitle": "{greeting}. Here is today at the bakery.",
  "admin.dash.todayOrders": "Today's orders",
  "admin.dash.toCollect": "{count} still to collect",
  "admin.dash.revenue": "Today's revenue",
  "admin.dash.paidAtPickup": "Paid at pickup",
  "admin.dash.ready": "Ready for pickup",
  "admin.dash.onShelf": "Waiting on the shelf",
  "admin.dash.lowStock": "Low stock",
  "admin.dash.toCheck": "Ingredients to check",
  "admin.dash.readyOne": "{count} order is ready for pickup.",
  "admin.dash.readyMany": "{count} orders are ready for pickup.",
  "admin.dash.viewOrders": "View orders →",
  "admin.dash.lowOne": "{count} ingredient is low.",
  "admin.dash.lowMany": "{count} ingredients are low.",
  "admin.dash.checkInventory": "Check inventory →",
  "admin.dash.todayPickups": "Today's pickups",
  "admin.dash.allOrders": "All orders",
  "admin.dash.noPickups": "No pickups left for today.",
  "admin.dash.latest": "Latest",
  "admin.dash.recent": "Recent orders",
  "admin.dash.shortcuts": "Shortcuts",
  "admin.dash.quickActions": "Quick actions",
  "admin.dash.addProduct": "Add product",
  "admin.dash.reviewOrders": "Review orders",
  "admin.dash.manageSchedule": "Manage schedule",
  "admin.dash.storeSettings": "Store settings",

  /* Owner orders list */
  "admin.orders.title": "Orders",
  "admin.orders.subtitle": "Every order, newest pickup first.",
  "admin.orders.search": "Search by code, name, or email",
  "admin.orders.searchLabel": "Search orders",
  "admin.orders.filterLabel": "Filter orders by status",
  "admin.orders.allStatuses": "All statuses",
  "admin.orders.emptyTitle": "No orders match",
  "admin.orders.emptyBody": "Try a different search or status filter.",

  /* Owner order detail */
  "admin.order.subtitle": "Placed for {customer}.",
  "admin.order.back": "← Back to orders",
  "admin.order.created": "Created {date}",
  "admin.order.confirm": "Confirm order",
  "admin.order.ready": "Mark ready",
  "admin.order.complete": "Complete order",
  "admin.order.cancel": "Cancel order",
  "admin.order.delete": "Delete",
  "admin.order.marked": "Order marked {status}.",
  "admin.order.cancelledMsg": "Order cancelled.",
  "admin.order.title": "Order",
  "admin.order.customer": "Customer",
  "admin.order.pickupNotes": "Pickup and notes",
  "admin.order.pickupDate": "Pickup date",
  "admin.order.pickupTime": "Pickup time",
  "admin.order.savePickup": "Save pickup",
  "admin.order.pickupSaved": "Pickup details saved.",
  "admin.order.current": "Current: {date} at {time}",
  "admin.order.notes": "Notes",
  "admin.order.saveNotes": "Save notes",
  "admin.order.notesSaved": "Notes saved.",
  "admin.order.customerNote": "Customer note: “{note}”",
  "admin.order.deleteTitle": "Delete this order?",
  "admin.order.keep": "Keep order",
  "admin.order.deleteBtn": "Delete order",
  "admin.order.deleteBody":
    "This removes {code} for {customer}. It cannot be undone in the demo.",

  /* Owner products */
  "admin.products.title": "Products",
  "admin.products.subtitle":
    "What the bakery sells and what is on the shelf.",
  "admin.products.search": "Search products",
  "admin.products.searchLabel": "Search products",
  "admin.products.filterLabel": "Filter products by category",
  "admin.products.allCategories": "All categories",
  "admin.products.add": "Add product",
  "admin.products.emptyTitle": "No products match",
  "admin.products.emptyBody": "Clear the filters or add a new product.",
  "admin.products.available": "Available",
  "admin.products.hidden": "Hidden",
  "admin.products.edit": "Edit",
  "admin.products.delete": "Delete",
  "admin.products.deleteTitle": "Delete this product?",
  "admin.products.keep": "Keep product",
  "admin.products.deleteBtn": "Delete product",
  "admin.products.deleteBody":
    "{name} will be removed from the menu and from any open baskets.",

  /* Owner product form */
  "admin.form.editTitle": "Edit product",
  "admin.form.newTitle": "New product",
  "admin.form.editSubtitle": "Update what customers see on the menu.",
  "admin.form.newSubtitle": "Add a bake to the menu.",
  "admin.form.back": "← Back to products",
  "admin.form.name": "Name",
  "admin.form.namePlaceholder": "Country Sourdough",
  "admin.form.category": "Category",
  "admin.form.price": "Price (RD$)",
  "admin.form.stock": "Stock",
  "admin.form.tint": "Artwork tint",
  "admin.tint.sage": "Sage",
  "admin.tint.wheat": "Wheat",
  "admin.tint.rye": "Rye",
  "admin.tint.cocoa": "Cocoa",
  "admin.form.allergens": "Allergens",
  "admin.form.allergensHint": "Separate with commas. Leave empty for none.",
  "admin.form.allergensPlaceholder": "Gluten, Dairy",
  "admin.form.description": "Description",
  "admin.form.image": "Photo",
  "admin.form.imageHint": "JPG or PNG. The photo is resized automatically.",
  "admin.form.chooseImage": "Choose photo",
  "admin.form.changeImage": "Change photo",
  "admin.form.removeImage": "Remove photo",
  "admin.form.imageError": "We could not read that photo. Try another file.",
  "admin.form.imageType": "Choose an image file, such as JPG or PNG.",
  "admin.form.imageTooBig": "That photo is too big. Use one under 10 MB.",
  "admin.form.previewAlt": "Photo preview",
  "admin.form.featured": "Featured on the home page",
  "admin.form.available": "Available to order",
  "admin.form.save": "Save product",
  "admin.form.cancel": "Cancel",
  "admin.form.delete": "Delete",
  "admin.form.errName": "Give the product a name.",
  "admin.form.errPrice": "Price must be more than zero.",
  "admin.form.deleteBody": "{name} will be removed from the menu.",

  /* Owner inventory */
  "admin.inv.title": "Inventory",
  "admin.inv.subtitle": "{count} ingredients tracked, {low} low.",
  "admin.inv.note": "Amounts are approximate and updated by hand.",
  "admin.inv.add": "Add ingredient",
  "admin.inv.reduce": "Reduce {name}",
  "admin.inv.stockLabel": "{name} stock",
  "admin.inv.increase": "Increase {name}",
  "admin.inv.lowLabel": "{name} low threshold",
  "admin.inv.low": "Low",
  "admin.inv.ok": "OK",
  "admin.inv.delete": "Delete",
  "admin.inv.addTitle": "Add ingredient",
  "admin.inv.name": "Name",
  "admin.inv.namePlaceholder": "Stone-milled flour",
  "admin.inv.stock": "Stock",
  "admin.inv.unit": "Unit",
  "admin.inv.lowWarning": "Low warning at",
  "admin.inv.errName": "Give the ingredient a name.",
  "admin.inv.deleteTitle": "Delete this ingredient?",
  "admin.inv.keep": "Keep ingredient",
  "admin.inv.deleteBtn": "Delete ingredient",
  "admin.inv.deleteBody": "{name} will stop being tracked.",

  /* Owner schedule */
  "admin.sch.title": "Schedule",
  "admin.sch.subtitle":
    "Pickup windows and how many orders each one can hold.",
  "admin.sch.openDay": "Open day",
  "admin.sch.closeDay": "Close day",
  "admin.sch.closed": "Closed",
  "admin.sch.open": "Open",
  "admin.sch.capacityLabel": "{day} {start} capacity",
  "admin.sch.note":
    "Capacity cannot go below the number already booked. Closed windows are hidden from customers at checkout.",

  /* Owner settings */
  "admin.set.title": "Settings",
  "admin.set.subtitle": "Business details and ordering rules.",
  "admin.set.businessName": "Business name",
  "admin.set.tagline": "Tagline",
  "admin.set.phone": "Phone",
  "admin.set.email": "Email",
  "admin.set.address": "Address",
  "admin.set.notice": "Homepage notice",
  "admin.set.pickupNote": "Pickup note",
  "admin.set.orderingOpen": "Ordering is open on the customer site",
  "admin.set.save": "Save settings",
  "admin.set.saved": "Settings saved.",
  "admin.set.demoTitle": "Demo account",
  "admin.set.demoSignIn": "Sign in with",
  "admin.set.demoAnd": "and",
  "admin.set.demoTail": ". This is fake data for learning.",
  "admin.set.resetTitle": "Reset demo data",
  "admin.set.resetBody":
    "Restore the original products, orders, inventory, and pickup windows. This also empties the basket.",
  "admin.set.resetBtn": "Reset demo data",
  "admin.set.resetConfirmTitle": "Reset all demo data?",
  "admin.set.keep": "Keep my data",
  "admin.set.resetConfirmBtn": "Reset everything",
  "admin.set.resetConfirmBody":
    "Every change you made in the demo will be replaced with the original sample data.",
  "admin.set.restored": "Demo data restored.",

  /* Owner login */
  "login.ownerApp": "Owner app",
  "login.title": "Sign in",
  "login.subtitle": "Manage orders, products, and pickups.",
  "login.email": "Email",
  "login.password": "Password",
  "login.submit": "Sign in",
  "login.signingIn": "Signing in…",
  "login.error": "That email or password is not right.",
  "login.hint": "Demo account:",
  "login.back": "← Back to the bakery",
} as const;

export type TKey = keyof typeof en;

const es: Record<TKey, string> = {
  "common.loading": "Cargando la panadería…",
  "common.dismiss": "Cerrar",
  "common.closeDialog": "Cerrar ventana",
  "common.backHome": "Volver al inicio",
  "common.notFoundTitle": "No encontramos esa página.",
  "common.notFoundBody":
    "Puede que el pan se haya agotado o que el enlace sea antiguo.",
  "common.serverError": "El servidor respondió con un error ({status}).",

  "nav.home": "Inicio",
  "nav.menu": "Menú",
  "nav.story": "Nuestra historia",
  "nav.pickup": "Recogida",
  "nav.contact": "Contacto",
  "nav.owner": "Dueño",
  "nav.cart": "Pedir",
  "nav.toggle": "Abrir menú",
  "nav.main": "Principal",
  "nav.language": "Idioma",
  "brand.home": "Inicio de BANELLA",
  "footer.explore": "Explora",
  "footer.visit": "Contacto",
  "footer.owner": "Dueño",
  "footer.ownerSignIn": "Acceso del dueño",
  "footer.demo": "Datos de demostración para aprender.",
  "footer.descriptor": "Pan de masa madre y más",

  "home.eyebrow": "Pan de masa madre y más",
  "home.title1": "Horneado despacio.",
  "home.title2": "Compartido con calidez.",
  "home.lead":
    "Una panadería hecha en casa, con amor por el pan artesanal. Cada pan nace de la masa madre, la paciencia y muchas horas de dedicación, para llegar a tu hogar.",
  "home.ctaMenu": "Ver el menú",
  "home.ctaPickup": "Cómo funciona la recogida",
  "home.thisWeek": "Esta semana",
  "home.featured": "Panes destacados",
  "home.seeAll": "Ver el menú completo →",
  "home.storyEyebrow": "Nuestra historia",
  "home.storyTitle": "La paciencia es un ingrediente.",
  "home.storyBody":
    "Cada pan empieza el día anterior. Alimentamos la masa madre, amasamos a mano y dejamos que el tiempo haga su trabajo. Nada se apura y nada se desperdicia.",
  "home.readStory": "Lee nuestra historia",
  "home.goodToKnow": "Bueno saberlo",
  "home.orderingTitle": "Pedidos y recogida",
  "home.orderOnline": "Pide en línea",
  "home.orderOnlineBody":
    "Elige tus panes y una franja de recogida. Paga en la puerta.",
  "home.startOrder": "Empezar un pedido →",
  "home.pickupTitle": "Recogida",
  "home.pickupDetails": "Detalles de recogida →",
  "home.sayHello": "Saluda",
  "home.contactUs": "Contáctanos →",
  "home.photoAlt":
    "Un pan de masa madre reposando en un cesto de mimbre junto a un tarro de masa madre",

  "menu.eyebrow": "El menú",
  "menu.title": "Recién salido del horno",
  "menu.lead":
    "La disponibilidad cambia según el día, así que el menú muestra lo que hay en el estante ahora mismo.",
  "menu.filter": "Filtrar por categoría",
  "menu.search": "Buscar panes",
  "menu.emptyTitle": "Ningún pan coincide con esa búsqueda",
  "menu.emptyBody": "Prueba otra palabra o elige otra categoría.",

  "category.all": "Todos",
  "category.Sourdough": "Masa madre",
  "category.Sweet bakes": "Dulces",
  "category.Savory": "Salados",
  "category.Pantry": "Despensa",

  "card.view": "Ver {name}",
  "card.soldOut": "Agotado",
  "card.add": "Añadir",
  "detail.back": "← Volver al menú",
  "detail.availability": "Disponibilidad",
  "detail.soldOut": "Agotado",
  "detail.left": "Quedan {count} esta semana",
  "detail.allergens": "Alérgenos",
  "detail.soldOutNote":
    "Este pan está agotado. Prueba otro del menú.",
  "detail.decrease": "Reducir cantidad",
  "detail.increase": "Aumentar cantidad",
  "detail.add": "Añadir al pedido",
  "detail.added":
    "Añadido a tu cesta. Usa el botón Pedir para finalizar.",
  "detail.note":
    "Horneado fresco para tu día de recogida. Los ingredientes y alérgenos los proporciona la panadería.",
  "detail.more": "Más {category}",

  "story.eyebrow": "Nuestra historia",
  "story.title": "¿Cómo nace Banella? 🤎",
  "story.lead":
    "Banella nace del deseo de emprender, de encontrar algo que me mantuviera ocupada y que, al mismo tiempo, me permitiera crear algo propio.",
  "story.paragraph2":
    "Lo que comenzó como una inquietud y unas ganas de hacer algo diferente, poco a poco se convirtió en una pasión por el pan artesanal. Entre harinas, agua, masa madre y muchas horas de dedicación, fui descubriendo la satisfacción de crear algo con mis propias manos.",
  "story.paragraph3":
    "Hoy, Banella es mucho más que un emprendimiento: es un proyecto hecho con amor, paciencia y dedicación, que sigue creciendo con cada pan que llega a sus hogares.",
  "story.paragraph4":
    "Y aunque el camino continúa, me llena de alegría saber que todo comenzó con el simple deseo de intentarlo. 🤎",
  "story.photoAlt": "Manos amasando un pan de masa madre sobre una mesa de madera",

  "pickup.eyebrow": "Pedidos y recogida",
  "pickup.title": "Simple, como debe ser",
  "pickup.lead":
    "Pide en línea y recoge tus panes en la puerta de la panadería. Así funciona.",
  "pickup.step1Title": "Elige tus panes",
  "pickup.step1Body": "Mira el menú y añade lo que te guste a tu cesta.",
  "pickup.step2Title": "Elige una franja",
  "pickup.step2Body":
    "Selecciona el día y la hora de recogida que te convengan.",
  "pickup.step3Title": "Recoge y paga",
  "pickup.step3Body": "Paga en la puerta cuando recojas tu pedido.",
  "pickup.thisWeek": "Esta semana",
  "pickup.windows": "Franjas de recogida",
  "pickup.capacity":
    "La capacidad es limitada para que cada pan se hornee por encargo.",
  "pickup.closed": "Cerrado",
  "pickup.full": "Completo",
  "pickup.left": "Quedan {count}",
  "pickup.details": "Los detalles",
  "pickup.note": "Nota de recogida",
  "pickup.orders": "Pedidos",
  "pickup.openNow": "Abierto ahora",
  "pickup.paused": "En pausa",
  "pickup.changes": "Cambios",
  "pickup.changesBody": "Escríbenos al menos 24 horas antes de la recogida.",
  "pickup.allergens": "Alérgenos",
  "pickup.allergensBody":
    "Los panes se hacen en una cocina que manipula gluten, lácteos, huevos, frutos secos y sésamo.",
  "pickup.start": "Empezar un pedido",

  "contact.eyebrow": "Contacto",
  "contact.title": "Ven a saludar",
  "contact.lead":
    "Somos un equipo pequeño. Pronto compartiremos más formas de contactarnos.",
  "contact.bakery": "La panadería",
  "contact.pickup": "Recogida",
  "contact.note": "Una nota",
  "contact.noteBody":
    "¿Quieres saber qué se hornea esta semana? El menú siempre es el lugar más fresco para mirar.",
  "contact.seeMenu": "Ver el menú",

  "cart.eyebrow": "Tu pedido",
  "cart.title": "Cesta",
  "cart.close": "Cerrar cesta",
  "cart.emptyTitle": "Tu cesta está vacía",
  "cart.emptyBody": "Añade un pan o algo dulce del menú.",
  "cart.each": "{price} c/u",
  "cart.decrease": "Reducir {name}",
  "cart.increase": "Aumentar {name}",
  "cart.remove": "Quitar",
  "cart.total": "Total",
  "cart.continue": "Continuar a la recogida",
  "cart.paused": "Los pedidos están en pausa ahora mismo. Vuelve pronto.",
  "cart.errFields": "Añade tu nombre, correo y teléfono.",
  "cart.errPickup": "Elige una fecha y hora de recogida.",
  "cart.errEmpty": "Tu pedido está vacío.",
  "cart.errSave": "No pudimos guardar tu pedido. Inténtalo de nuevo.",
  "cart.name": "Nombre completo",
  "cart.email": "Correo",
  "cart.phone": "Teléfono",
  "cart.date": "Fecha de recogida",
  "cart.time": "Hora de recogida",
  "cart.notes": "Notas",
  "cart.notesHint": "Opcional. Alergias, cortado, caja de regalo.",
  "cart.back": "Atrás",
  "cart.place": "Hacer el pedido · {total}",
  "cart.placing": "Haciendo el pedido…",
  "cart.received": "Pedido recibido",
  "cart.thanks": "Gracias.",
  "cart.confirmBefore": "Tu pedido",
  "cart.confirmAfter": "está registrado. Lo tendremos listo para recoger.",
  "cart.backToBakery": "Volver a la panadería",

  "status.new": "Nuevo",
  "status.confirmed": "Confirmado",
  "status.ready": "Listo",
  "status.completed": "Completado",
  "status.cancelled": "Cancelado",

  "greeting.morning": "Buenos días",
  "greeting.afternoon": "Buenas tardes",
  "greeting.evening": "Buenas noches",

  "date.today": "Hoy",
  "date.tomorrow": "Mañana",
  "date.yesterday": "Ayer",

  "table.order": "Pedido",
  "table.customer": "Cliente",
  "table.pickup": "Recogida",
  "table.status": "Estado",
  "table.total": "Total",
  "table.items": "Artículos",
  "table.view": "Ver",
  "table.item": "Artículo",
  "table.qty": "Cant.",
  "table.price": "Precio",
  "table.subtotal": "Subtotal",
  "table.product": "Producto",
  "table.category": "Categoría",
  "table.stock": "Stock",
  "table.ingredient": "Ingrediente",
  "table.lowAt": "Aviso en",
  "table.window": "Franja",
  "table.booked": "Reservado",
  "table.capacity": "Capacidad",

  "store.signInAgain": "Vuelve a iniciar sesión.",
  "store.genericError": "Algo salió mal.",
  "store.notFound": "No encontramos ese elemento.",
  "store.productUnavailable": "Uno de los productos ya no está disponible.",
  "store.productSoldOut": "Un producto está agotado o sin stock suficiente.",

  "admin.ownerApp": "App del dueño",
  "admin.nav.dashboard": "Panel",
  "admin.nav.orders": "Pedidos",
  "admin.nav.products": "Productos",
  "admin.nav.inventory": "Inventario",
  "admin.nav.schedule": "Horario",
  "admin.nav.settings": "Ajustes",
  "admin.nav.label": "App del dueño",
  "admin.viewSite": "Ver sitio",
  "admin.signOut": "Cerrar sesión",
  "admin.toggleNav": "Abrir navegación del dueño",

  "admin.dash.title": "Panel",
  "admin.dash.subtitle": "{greeting}. Así está la panadería hoy.",
  "admin.dash.todayOrders": "Pedidos de hoy",
  "admin.dash.toCollect": "{count} por recoger",
  "admin.dash.revenue": "Ingresos de hoy",
  "admin.dash.paidAtPickup": "Se paga al recoger",
  "admin.dash.ready": "Listos para recoger",
  "admin.dash.onShelf": "Esperando en el estante",
  "admin.dash.lowStock": "Stock bajo",
  "admin.dash.toCheck": "Ingredientes por revisar",
  "admin.dash.readyOne": "{count} pedido está listo para recoger.",
  "admin.dash.readyMany": "{count} pedidos están listos para recoger.",
  "admin.dash.viewOrders": "Ver pedidos →",
  "admin.dash.lowOne": "{count} ingrediente está bajo.",
  "admin.dash.lowMany": "{count} ingredientes están bajos.",
  "admin.dash.checkInventory": "Revisar inventario →",
  "admin.dash.todayPickups": "Recogidas de hoy",
  "admin.dash.allOrders": "Todos los pedidos",
  "admin.dash.noPickups": "No quedan recogidas para hoy.",
  "admin.dash.latest": "Recientes",
  "admin.dash.recent": "Pedidos recientes",
  "admin.dash.shortcuts": "Atajos",
  "admin.dash.quickActions": "Acciones rápidas",
  "admin.dash.addProduct": "Añadir producto",
  "admin.dash.reviewOrders": "Revisar pedidos",
  "admin.dash.manageSchedule": "Gestionar horario",
  "admin.dash.storeSettings": "Ajustes de la tienda",

  "admin.orders.title": "Pedidos",
  "admin.orders.subtitle": "Todos los pedidos, primero la recogida más próxima.",
  "admin.orders.search": "Buscar por código, nombre o correo",
  "admin.orders.searchLabel": "Buscar pedidos",
  "admin.orders.filterLabel": "Filtrar pedidos por estado",
  "admin.orders.allStatuses": "Todos los estados",
  "admin.orders.emptyTitle": "Ningún pedido coincide",
  "admin.orders.emptyBody": "Prueba otra búsqueda u otro filtro de estado.",

  "admin.order.subtitle": "Pedido de {customer}.",
  "admin.order.back": "← Volver a pedidos",
  "admin.order.created": "Creado el {date}",
  "admin.order.confirm": "Confirmar pedido",
  "admin.order.ready": "Marcar listo",
  "admin.order.complete": "Completar pedido",
  "admin.order.cancel": "Cancelar pedido",
  "admin.order.delete": "Eliminar",
  "admin.order.marked": "Pedido marcado como {status}.",
  "admin.order.cancelledMsg": "Pedido cancelado.",
  "admin.order.title": "Pedido",
  "admin.order.customer": "Cliente",
  "admin.order.pickupNotes": "Recogida y notas",
  "admin.order.pickupDate": "Fecha de recogida",
  "admin.order.pickupTime": "Hora de recogida",
  "admin.order.savePickup": "Guardar recogida",
  "admin.order.pickupSaved": "Datos de recogida guardados.",
  "admin.order.current": "Actual: {date} a las {time}",
  "admin.order.notes": "Notas",
  "admin.order.saveNotes": "Guardar notas",
  "admin.order.notesSaved": "Notas guardadas.",
  "admin.order.customerNote": "Nota del cliente: «{note}»",
  "admin.order.deleteTitle": "¿Eliminar este pedido?",
  "admin.order.keep": "Conservar pedido",
  "admin.order.deleteBtn": "Eliminar pedido",
  "admin.order.deleteBody":
    "Esto elimina {code} de {customer}. No se puede deshacer en la demo.",

  "admin.products.title": "Productos",
  "admin.products.subtitle":
    "Lo que vende la panadería y lo que hay en el estante.",
  "admin.products.search": "Buscar productos",
  "admin.products.searchLabel": "Buscar productos",
  "admin.products.filterLabel": "Filtrar productos por categoría",
  "admin.products.allCategories": "Todas las categorías",
  "admin.products.add": "Añadir producto",
  "admin.products.emptyTitle": "Ningún producto coincide",
  "admin.products.emptyBody": "Limpia los filtros o añade un producto.",
  "admin.products.available": "Disponible",
  "admin.products.hidden": "Oculto",
  "admin.products.edit": "Editar",
  "admin.products.delete": "Eliminar",
  "admin.products.deleteTitle": "¿Eliminar este producto?",
  "admin.products.keep": "Conservar producto",
  "admin.products.deleteBtn": "Eliminar producto",
  "admin.products.deleteBody":
    "{name} se quitará del menú y de las cestas abiertas.",

  "admin.form.editTitle": "Editar producto",
  "admin.form.newTitle": "Nuevo producto",
  "admin.form.editSubtitle": "Actualiza lo que ven los clientes en el menú.",
  "admin.form.newSubtitle": "Añade un pan al menú.",
  "admin.form.back": "← Volver a productos",
  "admin.form.name": "Nombre",
  "admin.form.namePlaceholder": "Pan de masa madre",
  "admin.form.category": "Categoría",
  "admin.form.price": "Precio (RD$)",
  "admin.form.stock": "Stock",
  "admin.form.tint": "Tono de la ilustración",
  "admin.tint.sage": "Salvia",
  "admin.tint.wheat": "Trigo",
  "admin.tint.rye": "Centeno",
  "admin.tint.cocoa": "Cacao",
  "admin.form.allergens": "Alérgenos",
  "admin.form.allergensHint": "Separa con comas. Déjalo vacío si no hay.",
  "admin.form.allergensPlaceholder": "Gluten, Lácteos",
  "admin.form.description": "Descripción",
  "admin.form.image": "Foto",
  "admin.form.imageHint": "JPG o PNG. La foto se ajusta de tamaño automáticamente.",
  "admin.form.chooseImage": "Elegir foto",
  "admin.form.changeImage": "Cambiar foto",
  "admin.form.removeImage": "Quitar foto",
  "admin.form.imageError": "No pudimos leer esa foto. Prueba con otro archivo.",
  "admin.form.imageType": "Elige un archivo de imagen, como JPG o PNG.",
  "admin.form.imageTooBig": "Esa foto es muy grande. Usa una de menos de 10 MB.",
  "admin.form.previewAlt": "Vista previa de la foto",
  "admin.form.featured": "Destacado en la página de inicio",
  "admin.form.available": "Disponible para pedir",
  "admin.form.save": "Guardar producto",
  "admin.form.cancel": "Cancelar",
  "admin.form.delete": "Eliminar",
  "admin.form.errName": "Ponle un nombre al producto.",
  "admin.form.errPrice": "El precio debe ser mayor que cero.",
  "admin.form.deleteBody": "{name} se quitará del menú.",

  "admin.inv.title": "Inventario",
  "admin.inv.subtitle": "{count} ingredientes registrados, {low} bajos.",
  "admin.inv.note": "Las cantidades son aproximadas y se actualizan a mano.",
  "admin.inv.add": "Añadir ingrediente",
  "admin.inv.reduce": "Reducir {name}",
  "admin.inv.stockLabel": "stock de {name}",
  "admin.inv.increase": "Aumentar {name}",
  "admin.inv.lowLabel": "aviso bajo de {name}",
  "admin.inv.low": "Bajo",
  "admin.inv.ok": "OK",
  "admin.inv.delete": "Eliminar",
  "admin.inv.addTitle": "Añadir ingrediente",
  "admin.inv.name": "Nombre",
  "admin.inv.namePlaceholder": "Harina de trigo",
  "admin.inv.stock": "Stock",
  "admin.inv.unit": "Unidad",
  "admin.inv.lowWarning": "Aviso bajo en",
  "admin.inv.errName": "Ponle un nombre al ingrediente.",
  "admin.inv.deleteTitle": "¿Eliminar este ingrediente?",
  "admin.inv.keep": "Conservar ingrediente",
  "admin.inv.deleteBtn": "Eliminar ingrediente",
  "admin.inv.deleteBody": "{name} dejará de registrarse.",

  "admin.sch.title": "Horario",
  "admin.sch.subtitle":
    "Franjas de recogida y cuántos pedidos caben en cada una.",
  "admin.sch.openDay": "Abrir día",
  "admin.sch.closeDay": "Cerrar día",
  "admin.sch.closed": "Cerrado",
  "admin.sch.open": "Abierto",
  "admin.sch.capacityLabel": "capacidad de {day} {start}",
  "admin.sch.note":
    "La capacidad no puede ser menor que lo ya reservado. Las franjas cerradas no se muestran a los clientes al pagar.",

  "admin.set.title": "Ajustes",
  "admin.set.subtitle": "Datos del negocio y reglas de pedidos.",
  "admin.set.businessName": "Nombre del negocio",
  "admin.set.tagline": "Eslogan",
  "admin.set.phone": "Teléfono",
  "admin.set.email": "Correo",
  "admin.set.address": "Dirección",
  "admin.set.notice": "Aviso de la página de inicio",
  "admin.set.pickupNote": "Nota de recogida",
  "admin.set.orderingOpen": "Los pedidos están abiertos en el sitio de clientes",
  "admin.set.save": "Guardar ajustes",
  "admin.set.saved": "Ajustes guardados.",
  "admin.set.demoTitle": "Cuenta de demostración",
  "admin.set.demoSignIn": "Inicia sesión con",
  "admin.set.demoAnd": "y",
  "admin.set.demoTail": ". Son datos falsos para aprender.",
  "admin.set.resetTitle": "Restablecer datos de demo",
  "admin.set.resetBody":
    "Restaura los productos, pedidos, inventario y franjas originales. También vacía la cesta.",
  "admin.set.resetBtn": "Restablecer datos de demo",
  "admin.set.resetConfirmTitle": "¿Restablecer todos los datos de demo?",
  "admin.set.keep": "Conservar mis datos",
  "admin.set.resetConfirmBtn": "Restablecer todo",
  "admin.set.resetConfirmBody":
    "Todos los cambios de la demo se reemplazarán con los datos de ejemplo originales.",
  "admin.set.restored": "Datos de demo restaurados.",

  "login.ownerApp": "App del dueño",
  "login.title": "Iniciar sesión",
  "login.subtitle": "Gestiona pedidos, productos y recogidas.",
  "login.email": "Correo",
  "login.password": "Contraseña",
  "login.submit": "Iniciar sesión",
  "login.signingIn": "Iniciando sesión…",
  "login.error": "Ese correo o contraseña no son correctos.",
  "login.hint": "Cuenta de demo:",
  "login.back": "← Volver a la panadería",
};

const dictionaries: Record<Lang, Record<TKey, string>> = { en, es };

export type TParams = Record<string, string | number>;

function fill(template: string, params?: TParams): string {
  if (!params) {
    return template;
  }
  return template.replace(/\{(\w+)\}/g, (match, name: string) =>
    params[name] === undefined ? match : String(params[name]),
  );
}

export function translate(
  lang: Lang,
  key: TKey,
  params?: TParams,
): string {
  return fill(dictionaries[lang][key] ?? key, params);
}

const listeners = new Set<() => void>();

function readLang(): Lang {
  try {
    const saved = localStorage.getItem(LANG_KEY);
    return saved === "en" || saved === "es" ? saved : "es";
  } catch {
    return "es";
  }
}

let lang: Lang = readLang();

function notify(): void {
  listeners.forEach((listener) => listener());
}

/** The language the customer picked. */
export function getLang(): Lang {
  return lang;
}

/**
 * The language in use right now.
 * The owner app is always Spanish, whatever the customer picked.
 */
export function activeLang(): Lang {
  return currentPath().startsWith("/admin") ? "es" : lang;
}

export function setLang(next: Lang): void {
  if (next === lang) {
    return;
  }
  lang = next;
  try {
    localStorage.setItem(LANG_KEY, next);
  } catch {
    // Storage can be unavailable in private mode.
  }
  notify();
}

export function useLang(): Lang {
  const [value, setValue] = useState(lang);
  useEffect(() => {
    const listener = () => setValue(lang);
    listeners.add(listener);
    return () => {
      listeners.delete(listener);
    };
  }, []);
  return currentPath().startsWith("/admin") ? "es" : value;
}

export type TFunction = (key: TKey, params?: TParams) => string;

export function useT(): TFunction {
  const language = useLang();
  return (key, params) => translate(language, key, params);
}

export const CATEGORY_KEYS: Record<Category, TKey> = {
  Sourdough: "category.Sourdough",
  "Sweet bakes": "category.Sweet bakes",
  Savory: "category.Savory",
  Pantry: "category.Pantry",
};

export const STATUS_KEYS: Record<OrderStatus, TKey> = {
  new: "status.new",
  confirmed: "status.confirmed",
  ready: "status.ready",
  completed: "status.completed",
  cancelled: "status.cancelled",
};

export const TINT_KEYS: Record<Tint, TKey> = {
  sage: "admin.tint.sage",
  wheat: "admin.tint.wheat",
  rye: "admin.tint.rye",
  cocoa: "admin.tint.cocoa",
};
