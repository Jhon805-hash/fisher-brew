const products = [
  /* -------------------- ☕ COFFEE -------------------- */
  { id:1, category:'coffee', categoryLabel:'Coffee', name:'Espresso', price:99, desc:'A rich and concentrated shot of coffee with bold flavor and a golden crema on top.', ingredients:'Finely ground espresso coffee, hot water.', img:'Espresso.jpg' },
  { id:2, category:'coffee', categoryLabel:'Coffee', name:'Cappuccino', price:119, desc:'A classic Italian coffee made with espresso, steamed milk, and thick milk foam.', ingredients:'Espresso shot, steamed milk, milk foam.', img:'Cappuccino.jpg' },
  { id:3, category:'coffee', categoryLabel:'Coffee', name:'Latte', price:129, desc:'A smooth and creamy drink made with espresso and steamed milk topped with light foam.', ingredients:'Espresso shot, steamed milk, milk foam.', img:'Latte.jpg' },
  { id:4, category:'coffee', categoryLabel:'Coffee', name:'Spanish Latte', price:139, desc:'A sweet and creamy espresso drink blended with milk and condensed milk.', ingredients:'Espresso, milk, condensed milk.', img:'Spanish Latte.jpg' },
  { id:5, category:'coffee', categoryLabel:'Coffee', name:'Caramel Macchiato', price:149, desc:'A layered espresso drink with vanilla milk topped with caramel drizzle.', ingredients:'Espresso, milk, vanilla syrup, caramel sauce.', img:'Caramel Macchiato.jpg' },
  { id:6, category:'coffee', categoryLabel:'Coffee', name:'Americano', price:119, desc:'A smooth coffee made by adding hot water to espresso.', ingredients:'Espresso, hot water.', img:'Americano.jpg' },
  { id:7, category:'coffee', categoryLabel:'Coffee', name:'Mocha', price:129, desc:'A delicious combination of espresso, chocolate, and steamed milk.', ingredients:'Espresso, milk, chocolate syrup, whipped cream (optional).', img:'Mocha.jpg' },
  { id:8, category:'coffee', categoryLabel:'Coffee', name:'Flat White', price:139, desc:'A velvety coffee made with espresso and smooth microfoam milk.', ingredients:'Espresso, steamed milk.', img:'Flat White.jpg' },
  { id:9, category:'coffee', categoryLabel:'Coffee', name:'Iced Coffee', price:119, desc:'Fresh brewed coffee served over ice for a refreshing taste.', ingredients:'Brewed coffee, ice, milk (optional), sugar syrup.', img:'Iced Coffee.jpg' },
  { id:10, category:'coffee', categoryLabel:'Coffee', name:'Vanilla Latte', price:129, desc:'A creamy latte infused with sweet vanilla flavor.', ingredients:'Espresso, milk, vanilla syrup.', img:'Vanilla Latte.jpg' },
  /* -------------------- 🍹 NON COFFEE -------------------- */
  { id:11, category:'noncoffee', categoryLabel:'Non-Coffee', name:'Matcha Latte', price:69, desc:'A creamy drink made with premium matcha green tea and milk.', ingredients:'Matcha powder, milk, sugar or honey.', img:'Matcha Latte.jpg' },
  { id:12, category:'noncoffee', categoryLabel:'Non-Coffee', name:'Hot Chocolate', price:79, desc:'A warm and rich chocolate drink perfect for a cozy treat.', ingredients:'Cocoa powder, milk, sugar, whipped cream (optional).', img:'Hot Chocolate.jpg' },
  { id:13, category:'noncoffee', categoryLabel:'Non-Coffee', name:'Classic Milk Tea', price:49, desc:'A sweet and refreshing tea blended with creamy milk.', ingredients:'Black tea, milk, sugar syrup, tapioca pearls (optional).', img:'Milktea.jpg' },
  { id:14, category:'noncoffee', categoryLabel:'Non-Coffee', name:'Strawberry Smoothie', price:99, desc:'A refreshing smoothie made with sweet strawberries and milk.', ingredients:'Fresh strawberries, milk or yogurt, ice, honey.', img:'Strawberry Smoothie.jpg' },
  { id:15, category:'noncoffee', categoryLabel:'Non-Coffee', name:'Lemon Iced Tea', price:110, desc:'Chilled iced tea with a refreshing hint of lemon.', ingredients:'Black tea, lemon juice, sugar syrup, ice.', img:'Lemon Iced Tea.jpg' },
  { id:16, category:'noncoffee', categoryLabel:'Non-Coffee', name:'Mango Smoothie', price:110, desc:'A tropical smoothie made with sweet ripe mangoes.', ingredients:'Mango, milk or yogurt, ice, sugar or honey.', img:'Mango Smoothie.jpg' },
  { id:17, category:'noncoffee', categoryLabel:'Non-Coffee', name:'Vanilla Milkshake', price:119, desc:'A thick and creamy milkshake blended with vanilla ice cream.', ingredients:'Vanilla ice cream, milk, vanilla syrup.', img:'Vanilla Milkshake.jpg' },
  { id:18, category:'noncoffee', categoryLabel:'Non-Coffee', name:'Peach Iced Tea', price:119, desc:'Refreshing iced tea infused with sweet peach flavor.', ingredients:'Black tea, peach syrup, ice.', img:'Peach Iced Tea.jpg' },
  { id:19, category:'noncoffee', categoryLabel:'Non-Coffee', name:'Blueberry Smoothie', price:129, desc:'A fruity smoothie blended with fresh blueberries.', ingredients:'Blueberries, milk or yogurt, ice, honey.', img:'Blueberry Smoothie.jpg' },
  { id:20, category:'noncoffee', categoryLabel:'Non-Coffee', name:'Fresh Orange Juice', price:119, desc:'Freshly squeezed orange juice full of natural citrus flavor.', ingredients:'Fresh oranges.', img:'Fresh Orange Juice.jpg' },
  /* -------------------- 🥐 PASTRIES -------------------- */
  { id:21, category:'pastry', categoryLabel:'Pastry', name:'Croissant', price:89, desc:'A light, flaky, and buttery French pastry baked until golden.', ingredients:'Flour, butter, yeast, milk, sugar.', img:'Croissant.jpg' },
  { id:22, category:'pastry', categoryLabel:'Pastry', name:'Chocolate Muffin', price:79, desc:'A soft and moist muffin filled with rich chocolate flavor.', ingredients:'Flour, cocoa powder, eggs, sugar, chocolate chips.', img:'Chocolate Muffin.jpg' },
  { id:23, category:'pastry', categoryLabel:'Pastry', name:'Cinnamon Roll', price:99, desc:'A warm pastry rolled with cinnamon sugar and topped with sweet icing.', ingredients:'Flour, butter, cinnamon, sugar, cream cheese icing.', img:'Cinnamon Roll.jpg' },
  { id:24, category:'pastry', categoryLabel:'Pastry', name:'Banana Bread', price:85, desc:'A soft and moist bread made with ripe bananas and warm spices.', ingredients:'Bananas, flour, eggs, sugar, butter.', img:'Banana Bread.jpg' },
  { id:25, category:'pastry', categoryLabel:'Pastry', name:'Danish Pastry', price:95, desc:'A flaky pastry filled with sweet cream or fruit filling.', ingredients:'Flour, butter, sugar, fruit filling or cream.', img:'Danish Pastry.jpg' },
  { id:26, category:'pastry', categoryLabel:'Pastry', name:'Blueberry Muffin', price:79, desc:'A soft muffin bursting with sweet blueberries.', ingredients:'Flour, blueberries, eggs, sugar, butter.', img:'Blueberry Muffin.jpg' },
  { id:27, category:'pastry', categoryLabel:'Pastry', name:'Almond Croissant', price:109, desc:'A buttery croissant filled with almond cream and topped with sliced almonds.', ingredients:'Croissant dough, almond cream, sliced almonds, sugar.', img:'Almond Croissant.jpg' },
  { id:28, category:'pastry', categoryLabel:'Pastry', name:'Cheese Danish', price:99, desc:'A flaky pastry filled with creamy sweet cheese.', ingredients:'Pastry dough, cream cheese, sugar, vanilla.', img:'Cheese Danish.jpg' },
  { id:29, category:'pastry', categoryLabel:'Pastry', name:'Chocolate Chip Cookie', price:65, desc:'A classic cookie loaded with sweet chocolate chips.', ingredients:'Flour, butter, sugar, eggs, chocolate chips.', img:'Chocolate Chip Cookie.jpg' },
  { id:30, category:'pastry', categoryLabel:'Pastry', name:'Butter Scone', price:85, desc:'A tender and buttery baked pastry perfect with coffee.', ingredients:'Flour, butter, sugar, milk.', img:'Butter Scone.jpg' },
  /* -------------------- 🍰 CAKES -------------------- */
  { id:31, category:'cake', categoryLabel:'Cake & Dessert', name:'Chocolate Cake', price:199, desc:'A rich and moist chocolate cake layered with chocolate frosting.', ingredients:'Flour, cocoa powder, eggs, sugar, butter.', img:'Chocolate Cake.jpg' },
  { id:32, category:'cake', categoryLabel:'Cake & Dessert', name:'Cheesecake w/ Strawberry', price:170, desc:'A creamy dessert with a smooth cheese filling and crunchy crust.', ingredients:'Cream cheese, eggs, sugar, graham crackers, fresh strawberry, butter.', img:'Cheesecake.jpg' },
  { id:33, category:'cake', categoryLabel:'Cake & Dessert', name:'Red Velvet Cake', price:189, desc:'A soft red cake with a light cocoa flavor and cream cheese frosting.', ingredients:'Flour, cocoa powder, eggs, sugar, cream cheese frosting.', img:'Red Velvet Cake.jpg' },
  { id:34, category:'cake', categoryLabel:'Cake & Dessert', name:'Tiramisu', price:159, desc:'An Italian dessert made with coffee-soaked ladyfingers and mascarpone cream.', ingredients:'Ladyfingers, espresso, mascarpone cheese, cocoa powder, sugar.', img:'Tiramisu.jpg' },
  { id:35, category:'cake', categoryLabel:'Cake & Dessert', name:'Carrot Cake', price:149, desc:'A moist cake made with carrots and warm spices.', ingredients:'Carrots, flour, eggs, sugar, cinnamon.', img:'Carrot Cake.jpg' },
  { id:36, category:'cake', categoryLabel:'Cake & Dessert', name:'Black Forest Cake', price:229, desc:'Chocolate cake layered with whipped cream and cherries.', ingredients:'Chocolate cake, whipped cream, cherries.', img:'Black Forest Cake.jpg' },
  { id:37, category:'cake', categoryLabel:'Cake & Dessert', name:'Mango Graham Cake', price:199, desc:'A Filipino-style dessert made with graham crackers, cream, and mangoes.', ingredients:'Mangoes, graham crackers, cream, condensed milk.', img:'Mango Graham Cake.jpg' },
  { id:38, category:'cake', categoryLabel:'Cake & Dessert', name:'Strawberry Shortcake', price:149, desc:'A soft cake layered with fresh strawberries and whipped cream.', ingredients:'Strawberries, cake sponge, whipped cream, sugar.', img:'Strawberry Shortcake.jpg' },
  { id:39, category:'cake', categoryLabel:'Cake & Dessert', name:'Chocolate Brownie', price:119, desc:'A dense and fudgy chocolate dessert bar.', ingredients:'Cocoa powder, flour, eggs, sugar, butter.', img:'Chocolate Brownie.jpg' },
  { id:40, category:'cake', categoryLabel:'Cake & Dessert', name:'Vanilla Cupcake', price:99, desc:'A soft vanilla cupcake topped with sweet frosting.', ingredients:'Flour, eggs, sugar, butter, vanilla.', img:'Vanilla Cupcake.jpg' },
  /* -------------------- 🥪 MEALS -------------------- */
  { id:41, category:'meal', categoryLabel:'Light Meal', name:'Club Sandwich', price:129, desc:'A classic sandwich layered with chicken, bacon, lettuce, and tomato.', ingredients:'Bread, chicken, bacon, lettuce, tomato, mayonnaise.', img:'Club Sandwich.jpg' },
  { id:42, category:'meal', categoryLabel:'Light Meal', name:'Ham and Cheese Panini', price:139, desc:'A grilled sandwich filled with savory ham and melted cheese.', ingredients:'Bread, ham, cheese, butter.', img:'Ham and Cheese Panini.jpg' },
  { id:43, category:'meal', categoryLabel:'Light Meal', name:'Chicken Wrap', price:139, desc:'A tortilla wrap filled with seasoned chicken and fresh vegetables.', ingredients:'Tortilla, chicken, lettuce, tomato, sauce.', img:'Chicken Wrap.jpg' },
  { id:44, category:'meal', categoryLabel:'Light Meal', name:'Pasta Carbonara', price:220, desc:'Creamy pasta with bacon, eggs, and cheese.', ingredients:'Pasta, bacon, eggs, parmesan cheese, cream.', img:'Pasta Carbonara.jpg' },
  { id:45, category:'meal', categoryLabel:'Light Meal', name:'Tuna Sandwich', price:139, desc:'A fresh sandwich filled with creamy tuna spread.', ingredients:'Bread, tuna, mayonnaise, lettuce.', img:'Tuna Sandwich.jpg' },
  { id:46, category:'meal', categoryLabel:'Light Meal', name:'Chicken Caesar Wrap', price:119, desc:'Grilled chicken wrapped with Caesar dressing and crisp lettuce.', ingredients:'Tortilla, chicken, lettuce, Caesar dressing.', img:'Chicken Caesar Wrap.jpg' },
  { id:47, category:'meal', categoryLabel:'Light Meal', name:'Grilled Cheese Sandwich', price:129, desc:'Golden toasted bread filled with melted cheese.', ingredients:'Bread, cheese, butter.', img:'Grilled Cheese Sandwich.jpg' },
  { id:48, category:'meal', categoryLabel:'Light Meal', name:'Spaghetti Bolognese', price:259, desc:'Classic pasta with rich tomato meat sauce.', ingredients:'Spaghetti, ground beef, tomato sauce, garlic.', img:'Spaghetti Bolognese.jpg' },
  { id:49, category:'meal', categoryLabel:'Light Meal', name:'Chicken Quesadilla', price:119, desc:'A grilled tortilla filled with seasoned chicken and melted cheese.', ingredients:'Tortilla, chicken, cheese.', img:'Chicken Quesadilla.jpg' },
  { id:50, category:'meal', categoryLabel:'Light Meal', name:'Vegetable Panini', price:159, desc:'A grilled sandwich filled with fresh vegetables and cheese.', ingredients:'Bread, vegetables, cheese.', img:'Vegetable Panini.jpg' },
  /* -------------------- 🥗 HEALTHY -------------------- */
  { id:51, category:'healthy', categoryLabel:'Healthy', name:'Avocado Toast', price:129, desc:'Toasted bread topped with creamy mashed avocado.', ingredients:'Bread, avocado, olive oil, salt.', img:'Avocado Toast.jpg' },
  { id:52, category:'healthy', categoryLabel:'Healthy', name:'Fruit Salad', price:139, desc:'A refreshing mix of fresh seasonal fruits.', ingredients:'Mixed fruits (apple, banana, mango, grapes).', img:'Fruit Salad.jpg' },
  { id:53, category:'healthy', categoryLabel:'Healthy', name:'Yogurt Parfait', price:119, desc:'Layers of creamy yogurt, granola, and fresh fruits.', ingredients:'Yogurt, granola, fruits, honey.', img:'Yogurt Parfait.jpg' },
  { id:54, category:'healthy', categoryLabel:'Healthy', name:'Granola Bowl', price:129, desc:'Crunchy granola served with milk or yogurt and fruits.', ingredients:'Granola, milk or yogurt, fruits.', img:'Granola Bowl.jpg' },
  { id:55, category:'healthy', categoryLabel:'Healthy', name:'Green Smoothie', price:99, desc:'A nutritious smoothie made with leafy greens and fruits.', ingredients:'Spinach, banana, apple, milk or yogurt.', img:'Green Smoothie.jpg' },
  { id:56, category:'healthy', categoryLabel:'Healthy', name:'Chia Pudding', price:119, desc:'Creamy pudding made with chia seeds soaked in milk.', ingredients:'Chia seeds, milk, honey.', img:'Chia Pudding.jpg' },
  { id:57, category:'healthy', categoryLabel:'Healthy', name:'Oatmeal Bowl', price:139, desc:'Warm oats topped with fruits and honey.', ingredients:'Oats, milk, fruits, honey.', img:'Oatmeal Bowl.jpg' },
  { id:58, category:'healthy', categoryLabel:'Healthy', name:'Mixed Berry Smoothie', price:139, desc:'A sweet and tangy smoothie made with mixed berries.', ingredients:'Mixed berries, milk or yogurt, honey.', img:'Mixed Berry Smoothie.jpg' },
  { id:59, category:'healthy', categoryLabel:'Healthy', name:'Veggie Salad Bowl', price:139, desc:'A healthy bowl of fresh vegetables with light dressing.', ingredients:'Lettuce, cucumber, tomato, carrots, dressing.', img:'Vegie Salad Bowl.jpg' },
  { id:60, category:'healthy', categoryLabel:'Healthy', name:'Banana Oat Smoothie', price:119, desc:'A creamy smoothie made with banana and oats.', ingredients:'Banana, oats, milk, honey.', img:'Banana Oat Smoothie.jpg' }
];

// ===== CUSTOMIZE DATA =====
const customizeData = {
  coffee: {
    icon:'☕', label:'Coffee', basePrice:0,
    bases:[ {name:'Espresso',price:99},{name:'Cappuccino',price:119},{name:'Latte',price:129},{name:'Spanish Latte',price:139},{name:'Caramel Macchiato',price:149} ],
    addons:[ {name:'Extra Espresso Shot',price:30},{name:'Whole Milk',price:20},{name:'Oat Milk',price:25},{name:'Almond Milk',price:25},{name:'Coconut Milk',price:25},{name:'Vanilla Syrup',price:20},{name:'Caramel Syrup',price:20},{name:'Hazelnut Syrup',price:20},{name:'Chocolate Drizzle',price:15},{name:'Whipped Cream',price:20},{name:'Condensed Milk',price:15},{name:'Honey',price:15} ],
    hasSize:true, hasSweetness:true, hasTemp:true
  },
  noncoffee: {
    icon:'🍹', label:'Non-Coffee', basePrice:0,
    bases:[ {name:'Matcha Latte',price:69},{name:'Hot Chocolate',price:79},{name:'Classic Milk Tea',price:49},{name:'Strawberry Smoothie',price:99},{name:'Lemon Iced Tea',price:110},{name:'Mango Smoothie',price:110} ],
    addons:[ {name:'Whole Milk',price:20},{name:'Oat Milk',price:25},{name:'Almond Milk',price:25},{name:'Coconut Milk',price:25},{name:'Honey',price:15},{name:'Vanilla Syrup',price:20},{name:'Strawberry Syrup',price:20},{name:'Mango Syrup',price:20},{name:'Lychee Syrup',price:20},{name:'Tapioca Pearls',price:25},{name:'Whipped Cream',price:20},{name:'Ice Cream Scoop',price:35} ],
    hasSize:true, hasSweetness:true, hasTemp:true
  },
  pastry: {
    icon:'🥐', label:'Pastry', basePrice:0,
    bases:[ {name:'Croissant',price:89},{name:'Chocolate Muffin',price:79},{name:'Cinnamon Roll',price:99},{name:'Banana Bread',price:85},{name:'Danish Pastry',price:95} ],
    addons:[ {name:'Chocolate Chips',price:15},{name:'Blueberries',price:20},{name:'Strawberry Jam',price:15},{name:'Cream Cheese Filling',price:25},{name:'Almond Cream',price:25},{name:'Cinnamon Sugar',price:10},{name:'Honey Glaze',price:15},{name:'Powdered Sugar',price:10},{name:'Vanilla Icing',price:20},{name:'Sliced Almonds',price:15} ],
    hasSize:false, hasSweetness:false, hasTemp:false
  },
  cake: {
    icon:'🍰', label:'Cake & Dessert', basePrice:0,
    bases:[ {name:'Chocolate Cake',price:199},{name:'Cheesecake w/ Strawberry',price:170},{name:'Red Velvet',price:189},{name:'Tiramisu',price:159},{name:'Carrot Cake',price:149} ],
    addons:[ {name:'Chocolate Frosting',price:25},{name:'Cream Cheese Frosting',price:25},{name:'Whipped Cream',price:20},{name:'Fresh Strawberries',price:30},{name:'Fresh Mangoes',price:30},{name:'Cherries',price:25},{name:'Caramel Drizzle',price:20},{name:'Chocolate Ganache',price:30},{name:'Oreo Crumble',price:20},{name:'Graham Crust',price:20} ],
    hasSize:false, hasSweetness:false, hasTemp:false
  },
  meal: {
    icon:'🥪', label:'Light Meal', basePrice:0,
    bases:[ {name:'Club Sandwich',price:129},{name:'Ham and Cheese Panini',price:139},{name:'Chicken Wrap',price:139},{name:'Pasta Carbonara',price:220},{name:'Tuna Sandwich',price:139},{name:'Chicken Caesar Wrap',price:119} ],
    addons:[ {name:'Grilled Chicken',price:40},{name:'Tuna',price:30},{name:'Bacon',price:35},{name:'Ham',price:30},{name:'Cheddar Cheese',price:20},{name:'Mozzarella',price:20},{name:'Lettuce',price:10},{name:'Tomato',price:10},{name:'Avocado',price:30},{name:'Mushrooms',price:20},{name:'Caramelized Onions',price:15},{name:'Garlic Aioli',price:15},{name:'Pesto Sauce',price:20},{name:'Caesar Dressing',price:15} ],
    hasSize:false, hasSweetness:false, hasTemp:false
  },
  healthy: {
    icon:'🥗', label:'Healthy', basePrice:0,
    bases:[ {name:'Avocado Toast',price:129},{name:'Fruit Salad',price:139},{name:'Yogurt Parfait',price:119},{name:'Granola Bowl',price:129},{name:'Green Smoothie',price:99},{name:'Chia Pudding',price:119} ],
    addons:[ {name:'Banana',price:10},{name:'Mango',price:20},{name:'Strawberries',price:20},{name:'Blueberries',price:25},{name:'Spinach',price:10},{name:'Avocado',price:30},{name:'Chia Seeds',price:15},{name:'Granola',price:15},{name:'Honey',price:15},{name:'Almond Butter',price:25},{name:'Protein Powder',price:30},{name:'Flaxseeds',price:15} ],
    hasSize:false, hasSweetness:false, hasTemp:false
  }
};

const sizes = [ {name:'Small',price:30},{name:'Medium',price:40},{name:'Large',price:50},{name:'Extra Large',price:60} ];
const sweetness = ['0%','25%','50%','75%','100%'];
const temps = ['Hot','Warm','Iced','Extra Iced'];
const MAX_PRICE = 999;
const TOTAL_STEPS = 5;

let cState = { step:1, category:null, base:null, addons:[], size:'Medium', sweetness:'100%', temp:'Hot', notes:'' };
let cart = [];
let currentFilter = 'all';
let currentModalProduct = null;
let currentUser = null;
let users = JSON.parse(localStorage.getItem('fbcUsers') || '[]');
let orders = JSON.parse(localStorage.getItem('fbcOrders') || '[]');

function loadSavedPrices() {
  const saved = JSON.parse(localStorage.getItem('fbcPrices') || '{}');
  products.forEach(p => {
    p.originalPrice = p.originalPrice || p.price;
    if (saved[p.id] !== undefined) p.price = saved[p.id];
  });
}
loadSavedPrices();

// ===== TOGGLE PASSWORD =====
function togglePw(inputId, btn) {
  const input = document.getElementById(inputId);
  if (!input) return;
  const isHidden = input.type === 'password';
  input.type = isHidden ? 'text' : 'password';
  btn.innerHTML = isHidden ? '<i class="fas fa-eye-slash"></i>' : '<i class="fas fa-eye"></i>';
}

// ===== AUTH =====
function switchTab(tab) {
  document.querySelectorAll('.auth-tab').forEach(t => t.classList.remove('active'));
  document.querySelectorAll('.auth-form').forEach(f => f.classList.remove('active'));
  if (tab === 'login') {
    document.querySelectorAll('.auth-tab')[0].classList.add('active');
    document.getElementById('loginForm').classList.add('active');
  } else if (tab === 'register') {
    document.querySelectorAll('.auth-tab')[1].classList.add('active');
    document.getElementById('registerForm').classList.add('active');
  } else if (tab === 'forgot') {
    document.getElementById('forgotForm').classList.add('active');
  }
}

function handleLogin() {
  const username = document.getElementById('loginUsername').value.trim();
  const password = document.getElementById('loginPassword').value;
  const err = document.getElementById('loginError');
  err.textContent = '';
  if (!username || !password) { err.textContent = 'Please fill in all fields.'; return; }
  if (username === 'admin' && password === 'admin123') {
    currentUser = { username:'admin', name:'Administrator', role:'admin' };
    showAdmin(); return;
  }
  const user = users.find(u => u.username === username && u.password === password);
  if (!user) { err.textContent = 'Invalid username or password.'; return; }
  currentUser = user; showStore();
}

function handleGuestLogin() {
  currentUser = { username:'guest', name:'Guest', role:'guest', isGuest:true };
  showStore();
}

function handleRegister() {
  const name = document.getElementById('regName').value.trim();
  const username = document.getElementById('regUsername').value.trim();
  const password = document.getElementById('regPassword').value;
  const confirm = document.getElementById('regConfirm').value;
  const err = document.getElementById('registerError');
  err.textContent = '';
  if (!name || !username || !password || !confirm) { err.textContent = 'Please fill in all fields.'; return; }
  if (password.length < 4) { err.textContent = 'Password must be at least 4 characters.'; return; }
  if (password !== confirm) { err.textContent = 'Passwords do not match.'; return; }
  if (username === 'admin' || username === 'guest') { err.textContent = 'That username is reserved.'; return; }
  if (users.find(u => u.username === username)) { err.textContent = 'Username already taken.'; return; }
  const newUser = { name, username, password, role:'user' };
  users.push(newUser);
  localStorage.setItem('fbcUsers', JSON.stringify(users));
  currentUser = newUser; showStore();
}

function handleForgotPassword() {
  const username = document.getElementById('forgotUsername').value.trim();
  const fullName = document.getElementById('forgotName').value.trim();
  const newPw = document.getElementById('forgotNewPw').value;
  const err = document.getElementById('forgotError');
  const success = document.getElementById('forgotSuccess');
  err.textContent = ''; success.textContent = '';
  if (!username || !fullName || !newPw) { err.textContent = 'Please fill in all fields.'; return; }
  if (newPw.length < 4) { err.textContent = 'Password must be at least 4 characters.'; return; }
  const userIdx = users.findIndex(u => u.username === username && u.name.toLowerCase() === fullName.toLowerCase());
  if (userIdx === -1) { err.textContent = 'No account found matching that username and name.'; return; }
  users[userIdx].password = newPw;
  localStorage.setItem('fbcUsers', JSON.stringify(users));
  success.textContent = '✅ Password reset! You can now sign in with your new password.';
  setTimeout(() => switchTab('login'), 2500);
}

function handleLogout() {
  document.getElementById('logoutConfirmOverlay').classList.remove('hidden');
  document.body.style.overflow = 'hidden';
}
function closeLogoutConfirm() {
  document.getElementById('logoutConfirmOverlay').classList.add('hidden');
  document.body.style.overflow = '';
}

// ===== FIX: Reset scroll and overflow on logout =====
function doLogout() {
  closeLogoutConfirm();
  window.scrollTo({ top: 0, behavior: 'instant' });
  document.body.style.overflow = '';
  currentUser = null; cart = [];
  updateCartUI();
  document.getElementById('adminPanel').classList.add('hidden');
  document.getElementById('mainSite').classList.add('hidden');
  document.getElementById('authOverlay').style.display = 'flex';
  ['loginUsername','loginPassword','regName','regUsername','regPassword','regConfirm','forgotUsername','forgotName','forgotNewPw'].forEach(id => { const el = document.getElementById(id); if (el) el.value = ''; });
  ['loginError','registerError','forgotError','forgotSuccess'].forEach(id => { const el = document.getElementById(id); if (el) el.textContent = ''; });
  document.querySelectorAll('.toggle-pw').forEach(btn => { btn.innerHTML = '<i class="fas fa-eye"></i>'; const input = btn.previousElementSibling; if (input) input.type = 'password'; });
  switchTab('login');
}

// ===== FIX: Lock body scroll in admin, reset scroll position =====
function showAdmin() {
  document.getElementById('authOverlay').style.display = 'none';
  document.getElementById('mainSite').classList.add('hidden');
  document.getElementById('adminPanel').classList.remove('hidden');
  document.body.style.overflow = 'hidden';
  window.scrollTo({ top: 0, behavior: 'instant' });
  const adminBackBtn = document.getElementById('adminBackBtn');
  if (adminBackBtn) adminBackBtn.classList.add('hidden');
  const dateEl = document.getElementById('adminDate');
  if (dateEl) dateEl.textContent = new Date().toLocaleDateString('en-PH', { weekday:'long', year:'numeric', month:'long', day:'numeric' });
  updateAdminStats();
  renderAdminPriceGrid('all');
  renderAllOrders();
}

// ===== FIX: Always scroll to top / home on login or entering store =====
function showStore() {
  document.getElementById('authOverlay').style.display = 'none';
  document.getElementById('adminPanel').classList.add('hidden');
  document.getElementById('mainSite').classList.remove('hidden');
  document.body.style.overflow = '';
  window.scrollTo({ top: 0, behavior: 'instant' });
  const nameEl = document.getElementById('userDisplayName');
  const guestBadge = document.getElementById('guestBadge');
  const avatarEl = document.getElementById('userAvatar');
  const displayName = currentUser.isGuest ? '' : (currentUser.name || currentUser.username);
  if (nameEl) nameEl.textContent = displayName;
  if (guestBadge) guestBadge.classList.toggle('hidden', !currentUser.isGuest);
  if (avatarEl) {
    if (currentUser.isGuest) avatarEl.textContent = '?';
    else avatarEl.textContent = (currentUser.name || currentUser.username).charAt(0).toUpperCase();
  }
  const adminBackBtn = document.getElementById('adminBackBtn');
  if (adminBackBtn) adminBackBtn.classList.toggle('hidden', currentUser.role !== 'admin');
  renderMenu(currentFilter);
}

// ===== FIX: Lock body scroll when returning to admin =====
function backToAdmin() {
  document.getElementById('mainSite').classList.add('hidden');
  document.getElementById('adminPanel').classList.remove('hidden');
  document.body.style.overflow = 'hidden';
  window.scrollTo({ top: 0, behavior: 'instant' });
  updateAdminStats();
  renderAdminPriceGrid(adminCurrentFilter);
  renderAllOrders();
}

// ===== FIX: Restore scroll when going to store from admin =====
function goToStore() {
  document.getElementById('adminPanel').classList.add('hidden');
  document.body.style.overflow = '';
  window.scrollTo({ top: 0, behavior: 'instant' });
  showStore();
}

function showAdminSection(section) {
  document.querySelectorAll('.admin-section-page').forEach(el => el.classList.remove('active'));
  document.querySelectorAll('.admin-nav-item').forEach(el => el.classList.remove('active'));
  const sectionEl = document.getElementById(`adminSection${section.charAt(0).toUpperCase()+section.slice(1)}`);
  if (sectionEl) sectionEl.classList.add('active');
  const navBtn = document.getElementById(`nav${section.charAt(0).toUpperCase()+section.slice(1)}`);
  if (navBtn) navBtn.classList.add('active');
}

function updateAdminStats() {
  document.getElementById('statProducts').textContent = products.length;
  document.getElementById('statUsers').textContent = users.length;
  document.getElementById('statOrders').textContent = orders.length;
  const badge = document.getElementById('orderBadge');
  if (badge) badge.textContent = orders.length;
  renderRegisteredUsers();
}

function renderRegisteredUsers() {
  const el = document.getElementById('registeredUsersTable');
  if (!el) return;
  if (users.length === 0) {
    el.innerHTML = '<div class="no-data-msg"><i class="fas fa-user-slash"></i><br>No registered users yet.</div>';
    return;
  }
  el.innerHTML = `<table class="admin-table"><thead><tr><th>#</th><th>Full Name</th><th>Username</th><th>Role</th><th>Orders</th><th>Action</th></tr></thead><tbody>${users.map((u,i) => {
    const userOrders = orders.filter(o => o.username === u.username).length;
    return `<tr><td>${i+1}</td><td style="color:var(--white);font-weight:500">${u.name}</td><td style="color:rgba(255,255,255,0.5)">@${u.username}</td><td><span class="user-role-badge user">${u.role||'user'}</span></td><td style="color:rgba(255,255,255,0.45);font-size:0.82rem">${userOrders} order${userOrders!==1?'s':''}</td><td><button class="admin-delete-btn" onclick="confirmDeleteUser('${u.username}')"><i class="fas fa-user-minus"></i> Remove</button></td></tr>`;
  }).join('')}</tbody></table>`;
}

function confirmDeleteOrder(orderId) {
  const order = orders.find(o => o.id === orderId);
  if (!order) return;
  showConfirm('Delete Order', `Are you sure you want to delete the order from <strong>${order.name}</strong> (₱${order.total.toFixed(2)})? This cannot be undone.`, () => {
    orders = orders.filter(o => o.id !== orderId);
    localStorage.setItem('fbcOrders', JSON.stringify(orders));
    renderAllOrders(); updateAdminStats(); showToast('🗑️ Order deleted.');
  });
}

function confirmDeleteUser(username) {
  const user = users.find(u => u.username === username);
  if (!user) return;
  showConfirm('Remove User', `Are you sure you want to remove <strong>${user.name}</strong> (@${user.username})?`, () => {
    users = users.filter(u => u.username !== username);
    localStorage.setItem('fbcUsers', JSON.stringify(users));
    renderRegisteredUsers(); updateAdminStats(); showToast(`🗑️ @${username} removed.`);
  });
}

function showConfirm(title, msg, onConfirm) {
  document.getElementById('confirmTitle').textContent = title;
  document.getElementById('confirmMsg').innerHTML = msg;
  document.getElementById('confirmOverlay').classList.remove('hidden');
  const yesBtn = document.getElementById('confirmYes');
  const newYesBtn = yesBtn.cloneNode(true);
  yesBtn.parentNode.replaceChild(newYesBtn, yesBtn);
  newYesBtn.addEventListener('click', () => { closeConfirm(); onConfirm(); });
}

function saveOrder(orderItems, total, customerName) {
  const order = {
    id: Date.now(),
    username: currentUser.isGuest ? 'guest' : currentUser.username,
    name: customerName || (currentUser.isGuest ? 'Guest' : currentUser.name),
    date: new Date().toLocaleString('en-PH', { dateStyle:'medium', timeStyle:'short' }),
    total,
    items: orderItems.map(i => ({ name:i.name, qty:i.qty, price:i.price }))
  };
  orders.push(order);
  localStorage.setItem('fbcOrders', JSON.stringify(orders));
}

function renderAllOrders() {
  const el = document.getElementById('allOrdersTable');
  if (!el) return;
  if (orders.length === 0) {
    el.innerHTML = '<div class="no-data-msg"><i class="fas fa-receipt"></i><br>No orders recorded yet.</div>';
    return;
  }
  el.innerHTML = `<table class="admin-table"><thead><tr><th>#</th><th>Customer</th><th>Date</th><th>Items</th><th>Total</th><th>Details</th></tr></thead><tbody>${orders.slice().reverse().map((o,i) => `
    <tr>
      <td>${orders.length-i}</td>
      <td>${o.name} <span style="color:rgba(255,255,255,0.35);font-size:0.78rem">@${o.username}</span></td>
      <td>${o.date}</td>
      <td style="color:rgba(255,255,255,0.5);font-size:0.82rem">${o.items.length} item${o.items.length!==1?'s':''}</td>
      <td style="color:var(--gold-light);font-weight:600">₱${o.total.toFixed(2)}</td>
      <td><button class="order-expand-btn" onclick="toggleOrderItems(this,${o.id})"><i class="fas fa-list"></i> View</button></td>
    </tr>
    <tr class="order-items-row" id="orderItems_${o.id}" style="display:none">
      <td colspan="6"><div class="order-items-list">${o.items.map(item=>`• ${item.name} × ${item.qty} — ₱${(item.price*item.qty).toFixed(2)}`).join('<br>')}</div></td>
    </tr>`).join('')}</tbody></table>`;
}

function toggleOrderItems(btn, orderId) {
  const row = document.getElementById(`orderItems_${orderId}`);
  if (!row) return;
  const isHidden = row.style.display === 'none';
  row.style.display = isHidden ? 'table-row' : 'none';
  btn.innerHTML = isHidden ? '<i class="fas fa-chevron-up"></i> Hide' : '<i class="fas fa-list"></i> View';
}

// ===== ADMIN PRICE EDITOR =====
let adminCurrentFilter = 'all';
function adminFilterMenu(category, btn) {
  adminCurrentFilter = category;
  document.querySelectorAll('.admin-filter-btn').forEach(b => b.classList.remove('active'));
  btn.classList.add('active');
  renderAdminPriceGrid(category);
}

function renderAdminPriceGrid(filter) {
  const grid = document.getElementById('adminPriceGrid');
  const filtered = filter === 'all' ? products : products.filter(p => p.category === filter);
  grid.innerHTML = filtered.map((p,i) => {
    const isModified = p.price !== p.originalPrice;
    return `<div class="admin-price-card" style="animation-delay:${i*0.03}s" id="adminCard_${p.id}">
      <div class="admin-card-img-wrap">
        <img src="${p.img||''}" alt="${p.name}" loading="lazy" onerror="this.src='https://images.unsplash.com/photo-1495474472287-4d71bcdd2085?w=400&q=60'" />
        <span class="admin-card-cat-badge">${p.categoryLabel}</span>
      </div>
      <div class="admin-card-body">
        <span class="admin-card-id">#${String(p.id).padStart(3,'0')}</span>
        <div class="admin-card-name">${p.name}</div>
        <div class="admin-price-field-wrap">
          <div class="admin-price-label">Price</div>
          <div class="admin-price-input-row">
            <span class="admin-price-symbol">₱</span>
            <input class="admin-price-input ${isModified?'changed':''}" type="number" min="1" max="999" id="priceInput_${p.id}" value="${p.price}" oninput="onAdminPriceInput(${p.id},this)" />
          </div>
          <div class="price-cap-error" id="capError_${p.id}">⚠️ Max price is ₱${MAX_PRICE}</div>
          <div class="admin-price-original ${isModified?'modified':''}" id="origLabel_${p.id}">Original: ₱${p.originalPrice}</div>
        </div>
        <button class="admin-save-btn ${isModified?'saved':''}" id="saveBtn_${p.id}" onclick="saveSinglePrice(${p.id})">
          <i class="fas fa-check"></i> ${isModified?'Update Price':'Save Price'}
        </button>
      </div>
    </div>`;
  }).join('');
}

function onAdminPriceInput(id, inputEl) {
  if (inputEl.value.length > 3) inputEl.value = inputEl.value.slice(0,3);
  const val = parseInt(inputEl.value);
  const p = products.find(x => x.id === id);
  if (!p) return;
  const capErrorEl = document.getElementById(`capError_${id}`);
  if (!isNaN(val) && val > MAX_PRICE) {
    inputEl.classList.add('over-limit'); inputEl.classList.remove('changed');
    if (capErrorEl) capErrorEl.classList.add('visible'); return;
  } else { inputEl.classList.remove('over-limit'); if (capErrorEl) capErrorEl.classList.remove('visible'); }
  const isModified = !isNaN(val) && val !== p.originalPrice;
  inputEl.classList.toggle('changed', isModified);
  const origLabel = document.getElementById(`origLabel_${id}`);
  if (origLabel) origLabel.classList.toggle('modified', isModified);
  const saveBtn = document.getElementById(`saveBtn_${id}`);
  if (saveBtn) { saveBtn.classList.toggle('saved', isModified); saveBtn.innerHTML = `<i class="fas fa-check"></i> ${isModified?'Update Price':'Save Price'}`; }
}

function saveSinglePrice(id) {
  const input = document.getElementById(`priceInput_${id}`);
  const p = products.find(x => x.id === id);
  if (!p || !input) return;
  const val = parseInt(input.value);
  if (isNaN(val) || val < 1) { showToast('⚠️ Please enter a valid price!'); input.focus(); return; }
  if (val > MAX_PRICE) { showToast(`🚫 Price cannot exceed ₱${MAX_PRICE}!`); input.classList.add('over-limit'); input.focus(); return; }
  input.classList.remove('over-limit');
  const capErrorEl = document.getElementById(`capError_${id}`);
  if (capErrorEl) capErrorEl.classList.remove('visible');
  p.price = val; persistPrices();
  const btn = document.getElementById(`saveBtn_${id}`);
  if (btn) { btn.innerHTML = `<i class="fas fa-check-circle"></i> Saved!`; btn.style.background='linear-gradient(135deg,#1a5c1a,#2d8a2d)'; setTimeout(()=>{btn.innerHTML=`<i class="fas fa-check"></i> Update Price`;btn.style.background='';},2000); }
  const origLabel = document.getElementById(`origLabel_${id}`);
  if (origLabel) { origLabel.textContent=`Original: ₱${p.originalPrice}`; origLabel.classList.add('modified'); }
  showToast(`✅ ${p.name} updated to ₱${val}!`);
}

function saveAllPrices() {
  const filtered = adminCurrentFilter==='all' ? products : products.filter(p=>p.category===adminCurrentFilter);
  let updatedCount=0, hasError=false, overLimitNames=[];
  filtered.forEach(p => {
    const input = document.getElementById(`priceInput_${p.id}`);
    if (!input) return;
    const val = parseInt(input.value);
    if (isNaN(val)||val<1) { hasError=true; return; }
    if (val>MAX_PRICE) { hasError=true; overLimitNames.push(p.name); input.classList.add('over-limit'); const capErrorEl=document.getElementById(`capError_${p.id}`); if(capErrorEl)capErrorEl.classList.add('visible'); return; }
    input.classList.remove('over-limit');
    const capErrorEl=document.getElementById(`capError_${p.id}`); if(capErrorEl)capErrorEl.classList.remove('visible');
    if (p.price!==val) { p.price=val; updatedCount++; }
  });
  if (hasError) { showToast(overLimitNames.length>0?`🚫 Over ₱${MAX_PRICE}: ${overLimitNames.slice(0,2).join(', ')}...`:'⚠️ Some prices are invalid.'); return; }
  persistPrices(); renderAdminPriceGrid(adminCurrentFilter);
  showToast(`✅ ${updatedCount>0?updatedCount+' price(s) saved!':'All prices up to date.'}`);
}

function persistPrices() {
  const priceMap = {};
  products.forEach(p => { priceMap[p.id]=p.price; });
  localStorage.setItem('fbcPrices', JSON.stringify(priceMap));
}

// ===== NAVBAR =====
window.addEventListener('scroll', () => {
  const nav = document.getElementById('navbar');
  if (nav) nav.classList.toggle('scrolled', window.scrollY > 50);
});

function toggleMenu() { document.getElementById('navLinks').classList.toggle('open'); }
document.querySelectorAll('.nav-link').forEach(link => { link.addEventListener('click', () => document.getElementById('navLinks').classList.remove('open')); });

// ===== MENU RENDERING =====
function renderMenu(filter) {
  currentFilter = filter;
  const grid = document.getElementById('menuGrid');
  const filtered = filter==='all' ? products : products.filter(p=>p.category===filter);
  grid.innerHTML = filtered.map((p,i) => `
    <div class="menu-card" style="animation-delay:${i*0.04}s">
      <div class="card-img-wrap">
        <img src="${p.img}" alt="${p.name}" loading="lazy" onerror="this.src='https://images.unsplash.com/photo-1495474472287-4d71bcdd2085?w=600&q=80'" />
        <div class="card-img-overlay"></div>
        <span class="card-badge">${p.categoryLabel}</span>
      </div>
      <div class="card-body">
        <h3 class="card-name">${p.name}</h3>
        <p class="card-desc">${p.desc}</p>
        <p class="card-price">₱${p.price}.00</p>
        <div class="card-actions">
          <button class="card-add-btn" onclick="addToCart(${p.id})">+ Add to Cart</button>
          <button class="card-view-btn" onclick="openModal(${p.id})">Details</button>
        </div>
      </div>
    </div>`).join('');
}

function filterMenu(category, btn) {
  document.querySelectorAll('.filter-btn').forEach(b => b.classList.remove('active'));
  btn.classList.add('active');
  renderMenu(category);
}

// ===== MODAL =====
function openModal(id) {
  const p = products.find(x=>x.id===id);
  if (!p) return;
  currentModalProduct = p;
  document.getElementById('modalImg').src = p.img;
  document.getElementById('modalImg').onerror = function(){this.src='https://images.unsplash.com/photo-1495474472287-4d71bcdd2085?w=600&q=80';};
  document.getElementById('modalCategory').textContent = p.categoryLabel;
  document.getElementById('modalName').textContent = p.name;
  document.getElementById('modalPrice').textContent = `₱${p.price}.00`;
  document.getElementById('modalDesc').textContent = p.desc;
  document.getElementById('modalIngredients').textContent = p.ingredients;
  document.getElementById('modalOverlay').classList.add('open');
  document.getElementById('productModal').classList.add('open');
  document.body.style.overflow = 'hidden';
}
function closeModal() {
  document.getElementById('modalOverlay').classList.remove('open');
  document.getElementById('productModal').classList.remove('open');
  document.body.style.overflow = '';
}
function addFromModal() { if (currentModalProduct) { addToCart(currentModalProduct.id); closeModal(); } }

// ===== CART =====
function addToCart(id) {
  const p = products.find(x=>x.id===id);
  if (!p) return;
  const existing = cart.find(i=>i.id===id&&!i.isCustom);
  if (existing) existing.qty++; else cart.push({...p, qty:1});
  updateCartUI(); showToast(`☕ ${p.name} added to your order!`);
}

function removeFromCart(id, isCustom, customIdx) {
  if (isCustom) { const customItems=cart.filter(i=>i.isCustom); const target=customItems[customIdx]; cart=cart.filter(i=>i!==target); }
  else { cart=cart.filter(i=>i.id!==id); }
  updateCartUI();
}

function changeQty(id, delta, isCustom, customIdx) {
  let item;
  if (isCustom) { const customItems=cart.filter(i=>i.isCustom); item=customItems[customIdx]; }
  else { item=cart.find(i=>i.id===id&&!i.isCustom); }
  if (!item) return;
  item.qty+=delta;
  if (item.qty<=0) cart=cart.filter(i=>i!==item);
  updateCartUI();
}

function updateCartUI() {
  const totalItems = cart.reduce((s,i)=>s+i.qty,0);
  const badge = document.getElementById('cartBadge');
  if (badge) { badge.textContent=totalItems; badge.style.transform='scale(1.3)'; setTimeout(()=>badge.style.transform='',300); }
  const totalPrice = cart.reduce((s,i)=>s+i.price*i.qty,0);
  const totalEl = document.getElementById('cartTotal');
  if (totalEl) totalEl.textContent=`₱${totalPrice.toFixed(2)}`;
  const countLabel = document.getElementById('cartCountLabel');
  if (countLabel) countLabel.textContent=`${totalItems} item${totalItems!==1?'s':''}`;
  const itemsEl = document.getElementById('cartItems');
  if (!itemsEl) return;
  if (cart.length===0) {
    itemsEl.innerHTML=`<div class="cart-empty"><i class="fas fa-shopping-bag"></i><p style="font-weight:500;margin-bottom:4px">Your cart is empty</p><p style="font-size:0.8rem">Add some items to get started</p></div>`;
    return;
  }
  let customCount=0;
  itemsEl.innerHTML=cart.map(item=>{
    if (item.isCustom) {
      const idx=customCount++;
      return `<div class="cart-item"><div style="width:64px;height:64px;border-radius:10px;background:linear-gradient(135deg,var(--espresso),var(--caramel));display:flex;align-items:center;justify-content:center;font-size:1.6rem;flex-shrink:0;">${item.catIcon}</div><div class="cart-item-info"><div class="cart-item-name">${item.name}</div><div class="cart-item-price">₱${(item.price*item.qty).toFixed(2)}</div></div><div class="cart-item-controls"><button class="qty-btn" onclick="changeQty(null,-1,true,${idx})">−</button><span class="qty-num">${item.qty}</span><button class="qty-btn" onclick="changeQty(null,1,true,${idx})">+</button></div></div>`;
    }
    return `<div class="cart-item"><img class="cart-item-img" src="${item.img}" alt="${item.name}" onerror="this.src='https://images.unsplash.com/photo-1495474472287-4d71bcdd2085?w=400&q=60'" /><div class="cart-item-info"><div class="cart-item-name">${item.name}</div><div class="cart-item-price">₱${(item.price*item.qty).toFixed(2)}</div></div><div class="cart-item-controls"><button class="qty-btn" onclick="changeQty(${item.id},-1,false,null)">−</button><span class="qty-num">${item.qty}</span><button class="qty-btn" onclick="changeQty(${item.id},1,false,null)">+</button></div></div>`;
  }).join('');
}

function toggleCart() {
  const panel=document.getElementById('cartPanel'), overlay=document.getElementById('cartOverlay');
  const isOpen=panel.classList.contains('open');
  panel.classList.toggle('open',!isOpen);
  overlay.classList.toggle('open',!isOpen);
  document.body.style.overflow=!isOpen?'hidden':'';
}

// ===== CHECKOUT =====
function handleCheckout() {
  if (cart.length===0) { showToast('Your cart is empty!'); return; }
  if (currentUser&&currentUser.isGuest) { toggleCart(); setTimeout(()=>openGuestNameModal(),400); return; }
  proceedCheckout(currentUser.name);
}

function proceedCheckout(customerName) {
  const total=cart.reduce((s,i)=>s+i.price*i.qty,0);
  const orderItems=[...cart];
  const panel=document.getElementById('cartPanel'), overlay=document.getElementById('cartOverlay');
  panel.classList.remove('open'); overlay.classList.remove('open');
  document.body.style.overflow='';
  setTimeout(()=>{
    saveOrder(orderItems, total, customerName);
    cart=[]; updateCartUI();
    if (currentUser&&!currentUser.isGuest) updateAdminStats();
    showCheckoutSuccess(customerName, total, orderItems);
  }, 350);
}

function showCheckoutSuccess(customerName, total, items) {
  const itemsHTML = items.slice(0,4).map(i =>
    `<div class="co-item"><span class="co-item-name">${i.isCustom ? i.catIcon+' ' : ''}${i.name} <span class="co-item-qty">×${i.qty}</span></span><span class="co-item-price">₱${(i.price*i.qty).toFixed(2)}</span></div>`
  ).join('') + (items.length > 4 ? `<div class="co-item co-item-more">+ ${items.length-4} more item${items.length-4!==1?'s':''}...</div>` : '');
  document.getElementById('coCustomerName').textContent = customerName;
  document.getElementById('coTotal').textContent = `₱${total.toFixed(2)}`;
  document.getElementById('coItemsList').innerHTML = itemsHTML;
  document.getElementById('checkoutSuccessOverlay').classList.remove('hidden');
  document.body.style.overflow='hidden';
  launchConfetti();
}

function closeCheckoutSuccess() {
  document.getElementById('checkoutSuccessOverlay').classList.add('hidden');
  document.body.style.overflow='';
}

function launchConfetti() {
  const canvas = document.getElementById('coConfettiCanvas');
  const ctx = canvas.getContext('2d');
  canvas.width = canvas.offsetWidth;
  canvas.height = canvas.offsetHeight;
  const colors = ['#C9943A','#E8B96A','#F5DFA8','#8B5E3C','#fff','#4a2c1a'];
  const pieces = Array.from({length:90}, () => ({
    x: Math.random()*canvas.width, y: -20,
    w: Math.random()*10+4, h: Math.random()*14+5,
    color: colors[Math.floor(Math.random()*colors.length)],
    r: Math.random()*Math.PI*2,
    dr: (Math.random()-0.5)*0.18,
    dy: Math.random()*3+2,
    dx: (Math.random()-0.5)*2.5,
    opacity: 1
  }));
  let frame;
  function draw() {
    ctx.clearRect(0,0,canvas.width,canvas.height);
    pieces.forEach(p => {
      ctx.save();
      ctx.globalAlpha = p.opacity;
      ctx.translate(p.x+p.w/2, p.y+p.h/2);
      ctx.rotate(p.r);
      ctx.fillStyle = p.color;
      ctx.fillRect(-p.w/2,-p.h/2,p.w,p.h);
      ctx.restore();
      p.y += p.dy; p.x += p.dx; p.r += p.dr;
      if (p.y > canvas.height*0.7) p.opacity -= 0.012;
    });
    if (pieces.some(p=>p.opacity>0)) frame = requestAnimationFrame(draw);
  }
  cancelAnimationFrame(frame);
  draw();
}

// ===== GUEST NAME MODAL =====
function openGuestNameModal() {
  const input=document.getElementById('guestNameInput'), err=document.getElementById('guestNameError');
  if (input) input.value=''; if (err) err.textContent='';
  document.getElementById('guestNameOverlay').classList.remove('hidden');
  document.body.style.overflow='hidden';
  // Block numbers and special characters as the user types
  if (input) {
    input.oninput = function() {
      const pos = this.selectionStart;
      const cleaned = this.value.replace(/[^a-zA-Z\s]/g, '');
      if (this.value !== cleaned) {
        this.value = cleaned;
        this.setSelectionRange(pos - 1, pos - 1);
        const errEl = document.getElementById('guestNameError');
        if (errEl) {
          errEl.textContent = 'Name can only contain letters.';
          setTimeout(() => { errEl.textContent = ''; }, 1800);
        }
      }
    };
  }
  setTimeout(()=>{if(input)input.focus();},100);
}
function closeGuestNameModal() {
  document.getElementById('guestNameOverlay').classList.add('hidden');
  document.body.style.overflow='';
}
function confirmGuestCheckout() {
  const input=document.getElementById('guestNameInput'), err=document.getElementById('guestNameError');
  const name=input?input.value.trim():'';
  if (!name) { if(err)err.textContent='Please enter your name to place your order.'; if(input)input.focus(); return; }
  if (!/^[a-zA-Z\s]+$/.test(name)) { if(err)err.textContent='Name can only contain letters — no numbers or symbols.'; if(input)input.focus(); return; }
  if (name.replace(/\s/g,'').length < 2) { if(err)err.textContent='Please enter at least 2 letters.'; if(input)input.focus(); return; }
  closeGuestNameModal(); proceedCheckout(name);
}

function closeConfirm() { document.getElementById('confirmOverlay').classList.add('hidden'); }

// ===== TOAST =====
function showToast(msg) {
  const toast=document.getElementById('toast');
  const toastMsg=document.getElementById('toastMsg');
  if (toastMsg) toastMsg.textContent=msg.replace(/^[\u{1F300}-\u{1FFFF}\u{2600}-\u{26FF}☕✅🗑️⚠️🚫✨]\s?/u,'');
  toast.classList.add('show');
  setTimeout(()=>toast.classList.remove('show'),2800);
}

// ===== KEYBOARD =====
document.addEventListener('keydown', e => {
  if (e.key==='Escape') {
    closeModal(); closeCustomize(); closeConfirm(); closeGuestNameModal(); closeLogoutConfirm();
    if (document.getElementById('cartPanel')?.classList.contains('open')) toggleCart();
  }
  if (e.key==='Enter') {
    const guestNameOverlay=document.getElementById('guestNameOverlay');
    if (guestNameOverlay&&!guestNameOverlay.classList.contains('hidden')) { confirmGuestCheckout(); return; }
    const overlay=document.getElementById('authOverlay');
    if (overlay&&overlay.style.display!=='none') {
      const activeForm=document.querySelector('.auth-form.active');
      if (activeForm?.id==='loginForm') handleLogin();
      else if (activeForm?.id==='registerForm') handleRegister();
      else if (activeForm?.id==='forgotForm') handleForgotPassword();
    }
  }
});

// ===== INTERSECTION OBSERVER =====
const observer = new IntersectionObserver((entries)=>{
  entries.forEach(entry=>{ if(entry.isIntersecting){entry.target.style.opacity='1';entry.target.style.transform='translateY(0)';} });
},{threshold:0.1});

function observeSections() {
  document.querySelectorAll('.about-section,.contact-section,.features-bar').forEach(el=>{
    el.style.opacity='0'; el.style.transform='translateY(30px)';
    el.style.transition='opacity 0.7s ease, transform 0.7s ease';
    observer.observe(el);
  });
}

// ===== CUSTOMIZE MODAL =====
function openCustomize() {
  cState={step:1,category:null,base:null,addons:[],size:'Medium',sweetness:'100%',temp:'Hot',notes:''};
  renderCustomizeStep();
  document.getElementById('customizeOverlay').classList.add('open');
  document.getElementById('customizeModal').classList.add('open');
  document.body.style.overflow='hidden';
}
function closeCustomize() {
  document.getElementById('customizeOverlay').classList.remove('open');
  document.getElementById('customizeModal').classList.remove('open');
  document.body.style.overflow='';
}
function renderCustomizeStep() {
  for(let i=1;i<=TOTAL_STEPS;i++){const el=document.getElementById(`cStep${i}`);if(el)el.style.display='none';}
  document.getElementById('customizeSummary').style.display='none';
  const step=cState.step;
  if(step===1){document.getElementById('cStep1').style.display='block';renderCategoryGrid();}
  else if(step===2){document.getElementById('cStep2').style.display='block';renderBaseGrid();}
  else if(step===3){document.getElementById('cStep3').style.display='block';renderAddonGrid();}
  else if(step===4){const catData=customizeData[cState.category];if(catData.hasSize){document.getElementById('cStep4').style.display='block';renderSizeAndOptions();}else{document.getElementById('cStep5').style.display='block';document.getElementById('customizeSummary').style.display='block';renderSummary();}}
  else if(step===5){document.getElementById('cStep5').style.display='block';document.getElementById('customizeSummary').style.display='block';renderSummary();}
  updateCustomizeNav(); updateStepDots();
}
function renderCategoryGrid() { document.getElementById('customizeCategoryGrid').innerHTML=Object.entries(customizeData).map(([key,cat])=>`<div class="customize-cat-card ${cState.category===key?'selected':''}" onclick="selectCategory('${key}')"><span class="cat-icon">${cat.icon}</span><span class="cat-name">${cat.label}</span></div>`).join(''); }
function selectCategory(key){cState.category=key;cState.base=null;cState.addons=[];renderCategoryGrid();}
function renderBaseGrid(){const catData=customizeData[cState.category];document.getElementById('customizeBaseGrid').innerHTML=catData.bases.map(b=>`<div class="customize-option ${cState.base===b.name?'selected':''}" onclick="selectBase('${b.name}')"><span>${b.name}</span><span class="opt-price">${b.price>0?'+₱'+b.price:'Base'}</span></div>`).join('');}
function selectBase(name){cState.base=name;renderBaseGrid();}
function renderAddonGrid(){const catData=customizeData[cState.category];document.getElementById('customizeAddonGrid').innerHTML=catData.addons.map(a=>`<div class="customize-option ${cState.addons.includes(a.name)?'addon-selected':''}" onclick="toggleAddon('${a.name}')"><span>${a.name}</span><span class="opt-price">+₱${a.price}</span></div>`).join('');}
function toggleAddon(name){const idx=cState.addons.indexOf(name);if(idx>-1)cState.addons.splice(idx,1);else cState.addons.push(name);renderAddonGrid();}
function renderSizeAndOptions(){
  const catData=customizeData[cState.category];
  document.getElementById('customizeSizeGrid').innerHTML=sizes.map(s=>`<span class="customize-pill ${cState.size===s.name?'selected':''}" onclick="selectPill('size','${s.name}')">${s.name}${s.price>0?` (+₱${s.price})`:''}</span>`).join('');
  const sweetnessRow=document.getElementById('sweetnessRow'); sweetnessRow.style.display=catData.hasSweetness?'block':'none';
  document.getElementById('customizeSweetnessGrid').innerHTML=catData.hasSweetness?sweetness.map(s=>`<span class="customize-pill ${cState.sweetness===s?'selected':''}" onclick="selectPill('sweetness','${s}')">${s}</span>`).join(''):'';
  const tempRow=document.getElementById('tempRow'); tempRow.style.display=catData.hasTemp?'block':'none';
  document.getElementById('customizeTempGrid').innerHTML=catData.hasTemp?temps.map(t=>`<span class="customize-pill ${cState.temp===t?'selected':''}" onclick="selectPill('temp','${t}')">${t}</span>`).join(''):'';
}
function selectPill(type,value){cState[type]=value;renderSizeAndOptions();}
function renderSummary(){
  const catData=customizeData[cState.category];
  const baseObj=catData.bases.find(b=>b.name===cState.base)||{price:0};
  const addonsTotal=cState.addons.reduce((sum,name)=>{const a=catData.addons.find(x=>x.name===name);return sum+(a?a.price:0);},0);
  const sizeObj=catData.hasSize?(sizes.find(s=>s.name===cState.size)||{price:0}):{price:0};
  const total=catData.basePrice+baseObj.price+addonsTotal+sizeObj.price;
  const notes=document.getElementById('customizeNotes')?.value||'';
  let rows=`<div class="summary-row"><span class="summary-label">Category</span><span class="summary-value">${catData.icon} ${catData.label}</span></div><div class="summary-row"><span class="summary-label">Base</span><span class="summary-value">${cState.base||'—'}</span></div><div class="summary-row"><span class="summary-label">Add-ons</span><span class="summary-value">${cState.addons.length>0?cState.addons.join(', '):'None'}</span></div>`;
  if(catData.hasSize)rows+=`<div class="summary-row"><span class="summary-label">Size</span><span class="summary-value">${cState.size}</span></div>`;
  if(catData.hasSweetness)rows+=`<div class="summary-row"><span class="summary-label">Sweetness</span><span class="summary-value">${cState.sweetness}</span></div>`;
  if(catData.hasTemp)rows+=`<div class="summary-row"><span class="summary-label">Temperature</span><span class="summary-value">${cState.temp}</span></div>`;
  if(notes)rows+=`<div class="summary-row"><span class="summary-label">Notes</span><span class="summary-value">${notes}</span></div>`;
  document.getElementById('customizeSummaryContent').innerHTML=rows;
  document.getElementById('customizeSummaryPrice').innerHTML=`Estimated Total: <strong>₱${total}.00</strong>`;
}
function calculateCustomPrice(){
  const catData=customizeData[cState.category];
  const baseObj=catData.bases.find(b=>b.name===cState.base)||{price:0};
  const addonsTotal=cState.addons.reduce((sum,name)=>{const a=catData.addons.find(x=>x.name===name);return sum+(a?a.price:0);},0);
  const sizeObj=catData.hasSize?(sizes.find(s=>s.name===cState.size)||{price:0}):{price:0};
  return catData.basePrice+baseObj.price+addonsTotal+sizeObj.price;
}
function updateCustomizeNav(){
  const step=cState.step;
  document.getElementById('customizePrevBtn').style.display=step>1?'flex':'none';
  document.getElementById('customizeNextBtn').style.display=step<TOTAL_STEPS?'flex':'none';
  document.getElementById('customizeAddBtn').style.display=step===TOTAL_STEPS?'flex':'none';
}
function updateStepDots(){
  const catData=cState.category?customizeData[cState.category]:null;
  const totalDots=catData&&!catData.hasSize?4:TOTAL_STEPS;
  const dotIndex=(catData&&!catData.hasSize&&cState.step===5)?4:cState.step;
  document.getElementById('customizeStepDots').innerHTML=Array.from({length:totalDots},(_,i)=>{const d=i+1;let cls='step-dot';if(d<dotIndex)cls+=' done';else if(d===dotIndex)cls+=' active';return `<span class="${cls}"></span>`;}).join('');
}
function customizeNext(){
  if(cState.step===1&&!cState.category){showToast('Please choose a category first!');return;}
  if(cState.step===2&&!cState.base){showToast('Please choose a base!');return;}
  const catData=customizeData[cState.category];
  if(cState.step===3&&!catData.hasSize){cState.step=5;renderCustomizeStep();return;}
  if(cState.step<TOTAL_STEPS){cState.step++;renderCustomizeStep();}
}
function customizePrev(){
  if(cState.step===1)return;
  const catData=cState.category?customizeData[cState.category]:null;
  if(cState.step===5&&catData&&!catData.hasSize){cState.step=3;renderCustomizeStep();return;}
  cState.step--;renderCustomizeStep();
}
function addCustomToCart(){
  const catData=customizeData[cState.category];
  const notes=document.getElementById('customizeNotes')?.value||'';
  const price=calculateCustomPrice();
  const name=`Custom ${catData.label}`;
  cart.push({id:Date.now(),isCustom:true,catIcon:catData.icon,category:cState.category,name,price,qty:1,img:'',details:{base:cState.base,addons:[...cState.addons],size:cState.size,sweetness:cState.sweetness,temp:cState.temp,notes}});
  updateCartUI(); closeCustomize(); showToast(`${catData.icon} Custom ${catData.label} added!`);
}

// ===== INIT =====
window.addEventListener('DOMContentLoaded', () => { observeSections(); });