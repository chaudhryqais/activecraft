// Mock Data: Specific Products per Category
const productsData = {
    sportswear: [
        {
            id: 101,
            title: "Performance Running Tracksuit",
            price: 75.00,
            fabric: "Breathable Micro-Mesh Polyester",
            image: "images/sportswear_tracksuit_run_1773163581363.png",
            description: "High-end aerodynamic tracksuit engineered for professional runners.",
            customization: ["Add team logo on chest and back", "Reflective safety piping options", "Custom color block patterns"]
        },
        {
            id: 102,
            title: "Pro Compression Set",
            price: 65.00,
            fabric: "Performance Spandex Blend",
            image: "images/sportswear_compression_set_1773163611795.png",
            description: "Complete full-sleeve and leggings compression kit for optimal muscle support.",
            customization: ["Custom woven waistband and cuffs", "High-visibility sublimation prints", "Adjustable inseam lengths"]
        },
        {
            id: 103,
            title: "Dynamic Matching Top & Joggers",
            price: 85.00,
            fabric: "Ultra-Stretch French Terry",
            image: "images/sportswear_matching_set_1773163631822.png",
            description: "Premium matching top and joggers set for unmatched comfort and style.",
            customization: ["Embroidered custom branding patches", "Adjustable drawstrings with metal aglets", "Hidden zipper pocket additions"]
        },
        {
            id: 104,
            title: "Advanced Workout Suit",
            price: 95.00,
            fabric: "Futuristic 4-Way Stretch Tech",
            image: "images/sportswear_workout_suit_1773163652371.png",
            description: "Slim-fit futuristic two-piece workout suit for maximum agility.",
            customization: ["Personalized laser-cut ventilation", "Custom brand woven labels inside", "Water-resistant coating finish"]
        },
        {
            id: 105,
            title: "High-Intensity Training Uniform",
            price: 110.00,
            fabric: "Sweat-Wicking AeroDry Fabric",
            image: "images/sportswear_training_uniform_1773163671472.png",
            description: "Full body apparel designed for grueling high-intensity training sessions.",
            customization: ["3D silicon logo printing", "Contrast flatlock stitching", "Anti-odor treatment upgrade"]
        },
        {
            id: 106,
            title: "Premium Warm-Up Suit",
            price: 105.00,
            fabric: "Tailored Premium Poly-Knit",
            image: "images/sportswear_warmup_suit_1773163690907.png",
            description: "Aesthetic warm-up suit with full zip jacket and matching performance pants.",
            customization: ["Custom zipper pullers with logo", "Ribbed collar and cuff color matching", "Sublimated full-back designs"]
        }
    ],
    activewearTabs: [
        {
            tab: "Seamless Leggings",
            products: [
                {
                    title: "Volt Green Seamless Leggings",
                    fabric: "80% Nylon, 20% Spandex (Lycra)",
                    description: "Premium seamless construction offering superior stretch and recovery. Features a high-waisted ribbed waistband for maximum support and a flawless fit. Engineered to withstand intense workout sessions while maintaining vibrant color and elasticity. Designed specifically for active movements and high-performance durability.",
                    image: "file:///C:/Users/hh/.gemini/antigravity/brain/04760617-fa2d-40dd-be53-72e3e8b22192/activewear_leggings_1773508807567.png"
                }
            ]
        },
        {
            tab: "Sports Bras",
            products: [
                {
                    title: "High-Support Cyber Bra",
                    fabric: "Moisture-Wicking Elastane Blend",
                    description: "Engineered for high-impact workouts with a striking athletic aesthetic. Features laser-cut back ventilation and electric cyan accents for a futuristic edge. The four-way stretch fabric ensures a compressive hold without restricting breathability, providing elite support for athletes of all levels.",
                    image: "file:///C:/Users/hh/.gemini/antigravity/brain/04760617-fa2d-40dd-be53-72e3e8b22192/activewear_bra_1773508829001.png"
                }
            ]
        },
        {
            tab: "Quarter-Zips",
            products: [
                {
                    title: "Active Quarter-Zip Top",
                    fabric: "Lightweight Polyester-Elastane",
                    description: "Sleek deep black active top with subtle neon piping. Offers advanced thermal regulating properties while maintaining a feather-light feel. The precision-engineered locking zipper and raglan sleeves ensure a tailored fit tailored to dynamic motion, making it perfect for warm-ups or cool environments.",
                    image: "file:///C:/Users/hh/.gemini/antigravity/brain/04760617-fa2d-40dd-be53-72e3e8b22192/activewear_quarterzip_1773508846942.png"
                }
            ]
        },
        {
            tab: "Compression Sets",
            products: [
                {
                    title: "Full Compression Kit",
                    fabric: "Performance Lycra Stretch",
                    description: "Complete muscle-supporting compression set in dark slate and volt green. Designed to enhance blood flow, reduce muscle fatigue, and regulate body temperature during grueling sessions. The anti-chafing flatlock seams and sweat-wicking properties provide absolute comfort, setting a new standard in athletic wear.",
                    image: "file:///C:/Users/hh/.gemini/antigravity/brain/04760617-fa2d-40dd-be53-72e3e8b22192/activewear_compression_1773508868028.png"
                }
            ]
        },
        {
            tab: "Tank Tops",
            products: [
                {
                    title: "Premium Ribbed Tank",
                    fabric: "Breathable Micro-Modal Blend",
                    description: "Charcoal athletic tank featuring an ultra-soft texture with intense durability. Designed for maximum airflow and temperature management. The Y-back cut provides full shoulder mobility, while the seamless side construction prevents any distraction during your heaviest lifts and fastest sprints.",
                    image: "file:///C:/Users/hh/.gemini/antigravity/brain/04760617-fa2d-40dd-be53-72e3e8b22192/activewear_tank_1773508890172.png"
                }
            ]
        },
        {
            tab: "Gym Shorts",
            products: [
                {
                    title: "Pro-Formance Gym Shorts",
                    fabric: "4-Way Stretch Woven Nylon",
                    description: "Jet black high-end shorts with vibrant cyan details. Features dynamic side-split hems for a full, unrestricted range of motion. The quick-dry fabric shell is paired with a breathable inner mesh lining, and heat-sealed zipper pockets securely store essentials without adding bulk or compromising agility.",
                    image: "file:///C:/Users/hh/.gemini/antigravity/brain/04760617-fa2d-40dd-be53-72e3e8b22192/activewear_shorts_1773508914173.png"
                }
            ]
        }
    ],
    gymwearTabs: [
        {
            tab: "Muscle Tees",
            products: [
                {
                    title: "Pro-Fit Muscle T-Shirt",
                    fabric: "95% Cotton, 5% Elastane",
                    description: "Designed specifically for bodybuilders. The tapered waist and stretched chest area provide a flattering pump cover while allowing maximum breathability during heavy sets.",
                    image: "file:///C:/Users/hh/.gemini/antigravity/brain/04760617-fa2d-40dd-be53-72e3e8b22192/gymwear_tshirt_1773509913635.png"
                }
            ]
        },
        {
            tab: "Gym Shorts",
            products: [
                {
                    title: "Heavy-Duty Lift Shorts",
                    fabric: "Durable French Terry Cotton",
                    description: "Built for squats and deadlifts. These shorts offer deep pockets, reinforced stitching, and an adjustable drawstring for a secure fit when you're moving heavy weight.",
                    image: "file:///C:/Users/hh/.gemini/antigravity/brain/04760617-fa2d-40dd-be53-72e3e8b22192/gymwear_shorts_1773509934398.png"
                }
            ]
        },
        {
            tab: "Stringers",
            products: [
                {
                    title: "Razorback Stringer",
                    fabric: "100% Breathable Mesh Cotton",
                    description: "The classic golden-era aesthetic. Maximize your range of motion and keep cool. The deep-cut armholes are engineered to display back and chest development.",
                    image: "file:///C:/Users/hh/.gemini/antigravity/brain/04760617-fa2d-40dd-be53-72e3e8b22192/gymwear_stringer_1773509953706.png"
                }
            ]
        },
        {
            tab: "Hoodies",
            products: [
                {
                    title: "Pump Cover Hoodie",
                    fabric: "Thick Brushed Fleece",
                    description: "Oversized fit designed to be worn during warmups. Retains heat effectively to keep muscles loose, featuring a ribbed cuff and a thick double-layered hood.",
                    image: "file:///C:/Users/hh/.gemini/antigravity/brain/04760617-fa2d-40dd-be53-72e3e8b22192/gymwear_hoodie_1773509972128.png"
                }
            ]
        },
        {
            tab: "Joggers",
            products: [
                {
                    title: "Tapered Performance Joggers",
                    fabric: "Performance Stretch Blend",
                    description: "Deep navy blue joggers with a tailored aesthetic. Cuffed ankles prevent riding up during leg day, while the stretch fabric ensures you never feel restricted.",
                    image: "file:///C:/Users/hh/.gemini/antigravity/brain/04760617-fa2d-40dd-be53-72e3e8b22192/gymwear_joggers_1773509997338.png"
                }
            ]
        },
        {
            tab: "Pump Covers",
            products: [
                {
                    title: "Vintage Wash Oversized Tee",
                    fabric: "100% Heavyweight Cotton",
                    description: "The ultimate streetwear-meets-gym aesthetic. Acid-washed faded black tee designed to drape perfectly over your physique before you strip down for the intense work.",
                    image: "file:///C:/Users/hh/.gemini/antigravity/brain/04760617-fa2d-40dd-be53-72e3e8b22192/gymwear_pumpcover_1773510016503.png"
                }
            ]
        }
    ]
};

// Flatten products for cart
let allProducts = [...productsData.sportswear];

// State Management
let cart = [];

// DOM Elements
const categorySection = document.getElementById('categories');
const shopSection = document.getElementById('shop');
const productGrid = document.getElementById('product-grid');
const currentCatTitle = document.getElementById('current-category-title');
const currentCatDesc = document.getElementById('current-category-desc');

const cartOpenBtn = document.getElementById('cart-open-btn');
const cartCloseBtn = document.getElementById('cart-close-btn');
const cartSidebar = document.getElementById('cart-sidebar');
const cartOverlay = document.getElementById('cart-overlay');
const cartItemsContainer = document.getElementById('cart-items-container');
const emptyCartMsg = document.getElementById('empty-cart-msg');
const cartCount = document.getElementById('cart-count');
const cartTotalPrice = document.getElementById('cart-total-price');
const checkoutBtn = document.getElementById('checkout-btn');
const navbar = document.getElementById('navbar');

// Search Elements
const searchBtn = document.getElementById('search-btn');
const searchContainer = document.getElementById('search-container');
const searchInput = document.getElementById('search-input');

// Initialize App
function init() {
    setupEventListeners();
    updateCartUI();
}

// Explore Section Toggle
window.toggleExplore = function () {
    const exploreSection = document.getElementById('explore-section');

    // Toggle active class for smooth reveal
    if (!exploreSection.classList.contains('active')) {
        exploreSection.classList.add('active');

        // Scroll to the section slightly below the hero
        window.scrollTo({
            top: exploreSection.offsetTop - 80,
            behavior: 'smooth'
        });
    } else {
        // If already open, just scroll to it
        window.scrollTo({
            top: exploreSection.offsetTop - 80,
            behavior: 'smooth'
        });
    }
};

// Category Flow Navigation
window.showCategories = function () {
    shopSection.style.display = 'none';
    categorySection.style.display = 'block';
    // Scroll smoothly to categories
    window.scrollTo({
        top: categorySection.offsetTop - 80,
        behavior: 'smooth'
    });
};

window.loadProducts = function (category) {
    // Clean up activewear tabs if switching categories
    const existingTabNav = document.getElementById('activewear-tab-nav');
    if (existingTabNav) existingTabNav.remove();
    productGrid.style.display = 'grid'; // Reset grid display for standard products
    productGrid.classList.remove('activewear-mode');

    // Update headers based on category
    if (category === 'sportswear') {
        currentCatTitle.innerText = 'Sportswear Collection';
        currentCatDesc.innerText = 'High-performance team kits and training gear ready for action.';
        renderProducts(productsData[category]);
    } else if (category === 'activewear') {
        currentCatTitle.innerText = 'Activewear Collection';
        currentCatDesc.innerText = 'Premium stretchable workout fits with high-end fabric tech.';
        renderActivewearTabs(0, 'activewearTabs'); // Call our new tab renderer
    } else if (category === 'gymwear') {
        currentCatTitle.innerText = 'Gymwear Collection';
        currentCatDesc.innerText = 'Durable and breathable fitness apparel engineered to handle heavy workouts.';
        renderActivewearTabs(0, 'gymwearTabs'); // Use same tab renderer for Gymwear
    }

    // Switch views
    categorySection.style.display = 'none';
    shopSection.style.display = 'block';

    // Scroll to top of shop section
    window.scrollTo({
        top: shopSection.offsetTop - 80,
        behavior: 'smooth'
    });
};

window.renderActivewearTabs = function (activeTabIndex, dataKey) {
    productGrid.innerHTML = '';
    productGrid.classList.add('activewear-mode');

    // Use either activewearTabs or gymwearTabs
    const tabsData = productsData[dataKey];
    
    // Create or find tab nav
    let tabNav = document.getElementById('activewear-tab-nav');
    if (!tabNav) {
        tabNav = document.createElement('div');
        tabNav.id = 'activewear-tab-nav';
        tabNav.className = 'tab-nav-container';
        productGrid.parentNode.insertBefore(tabNav, productGrid);
    }
    
    // Render tab buttons
    tabNav.innerHTML = '';
    tabsData.forEach((tabObj, index) => {
        const btn = document.createElement('button');
        btn.className = `tab-btn ${index === activeTabIndex ? 'active' : ''}`;
        btn.innerText = tabObj.tab;
        btn.onclick = () => renderActivewearTabs(index, dataKey);
        tabNav.appendChild(btn);
    });

    // Render the products for the active tab
    const productsToRender = tabsData[activeTabIndex].products;
    
    let html = '';
    productsToRender.forEach(product => {
        html += `
            <div class="activewear-showcase">
                <div class="showcase-image">
                    <img src="${product.image}" loading="lazy" alt="${product.title}">
                </div>
                <div class="showcase-details">
                    <span class="product-category showcase-tag">${product.fabric}</span>
                    <h3 class="product-title show-title">${product.title}</h3>
                    <div class="showcase-desc">
                        <p>${product.description}</p>
                    </div>
                    <div class="showcase-footer">
                        <span class="badge premium-badge"><i class='bx bxs-star'></i> Custom Manufacture Only</span>
                        <p class="specs-note"><i class='bx bx-info-circle'></i> Prices & specifications available upon inquiry.</p>
                    </div>
                </div>
            </div>
        `;
    });
    productGrid.innerHTML = html;
};

// Render Products
function renderProducts(productsToRender) {
    productGrid.innerHTML = '';

    productsToRender.forEach(product => {
        const productCard = document.createElement('div');
        productCard.classList.add('product-card');

        let extraDetails = '';
        if (product.description) {
            extraDetails += `<p class="product-description" style="font-size: 0.9rem; color: var(--text-muted); margin-top: 0.5rem; line-height: 1.4;">${product.description}</p>`;
        }
        if (product.customization && product.customization.length > 0) {
            extraDetails += `<div class="product-customization" style="margin-top: 0.8rem; background: rgba(0,0,0,0.03); padding: 0.8rem; border-radius: 8px;">
                <strong style="font-size: 0.85rem; color: var(--text-color); margin-bottom: 0.4rem; display: block; letter-spacing: 0.5px; text-transform: uppercase;"><i class='bx bx-check-shield' style="color: var(--primary-color); margin-right: 5px;"></i>Customizable Features</strong>
                <ul style="font-size: 0.85rem; color: var(--text-muted); padding-left: 1.2rem; margin: 0; line-height: 1.5;">
                    ${product.customization.map(c => `<li style="margin-bottom: 0.3rem;">${c}</li>`).join('')}
                </ul>
            </div>`;
        }

        productCard.innerHTML = `
            <div class="product-image" style="position: relative;">
                <img src="${product.image}" alt="${product.title}" loading="lazy" style="height: 250px; object-fit: cover;">
            </div>
            <div class="product-info">
                <div style="display: flex; justify-content: space-between; align-items: flex-start; margin-bottom: 0.5rem;">
                    <span class="product-category" style="margin-bottom: 0;">${product.fabric}</span>
                    <span class="product-price" style="font-weight: 700; font-size: 1.1rem; color: var(--text-color);">$${product.price.toFixed(2)}</span>
                </div>
                <h3 class="product-title" style="margin-bottom: 0.3rem;">${product.title}</h3>
                ${extraDetails}
                <button class="btn btn-outline" style="width: 100%; margin-top: 1rem; display: flex; align-items: center; justify-content: center; gap: 0.5rem;" onclick="addToCart(${product.id})">
                    <i class='bx bx-cart-add' style="font-size: 1.2rem;"></i> Add to Cart
                </button>
            </div>
        `;

        productGrid.appendChild(productCard);
    });
}

// Event Listeners
function setupEventListeners() {
    // Navbar scroll effect
    window.addEventListener('scroll', () => {
        if (window.scrollY > 50) {
            navbar.classList.add('scrolled');
        } else {
            navbar.classList.remove('scrolled');
        }
    });
    // Setup routing and other events can be here

    // Cart toggles
    cartOpenBtn.addEventListener('click', toggleCart);
    cartCloseBtn.addEventListener('click', toggleCart);
    cartOverlay.addEventListener('click', toggleCart);

    // Smooth scroll for nav links
    document.querySelectorAll('.nav-links a').forEach(anchor => {
        anchor.addEventListener('click', function (e) {
            e.preventDefault();
            const targetId = this.getAttribute('href').substring(1);

            // Special handling if navigating specifically to shop from another page part
            if (targetId === 'shop' && shopSection.style.display === 'none') {
                showCategories(); // Fallback to categories if no specific shop loaded 
                return;
            }

            const targetEl = document.getElementById(targetId);

            // Update active state
            document.querySelectorAll('.nav-links a').forEach(a => a.classList.remove('active'));
            this.classList.add('active');

            if (targetEl) {
                window.scrollTo({
                    top: targetEl.offsetTop - 80,
                    behavior: 'smooth'
                });
            }
        });
    });
}

// Cart Functions
function toggleCart() {
    cartSidebar.classList.toggle('active');
    cartOverlay.classList.toggle('active');
}

window.addToCart = function (productId) {
    const product = allProducts.find(p => p.id === productId);

    // Check if item exists in cart
    const existingItem = cart.find(item => item.id === productId);

    if (existingItem) {
        existingItem.quantity += 1;
    } else {
        cart.push({
            ...product,
            quantity: 1
        });
    }

    updateCartUI();
    showToast(`${product.title} added to cart!`);

    // Open cart automatically when item added
    if (!cartSidebar.classList.contains('active')) {
        toggleCart();
    }
};

window.removeFromCart = function (productId) {
    cart = cart.filter(item => item.id !== productId);
    updateCartUI();
};

window.updateQuantity = function (productId, change) {
    const item = cart.find(i => i.id === productId);
    if (item) {
        item.quantity += change;
        if (item.quantity <= 0) {
            removeFromCart(productId);
        } else {
            updateCartUI();
        }
    }
};

function updateCartUI() {
    // Update Badge Count
    const totalItems = cart.reduce((acc, item) => acc + item.quantity, 0);
    cartCount.innerText = totalItems;

    // Animate badge
    cartCount.style.transform = 'scale(1.2)';
    setTimeout(() => { cartCount.style.transform = 'scale(1)'; }, 200);

    // Update Totals
    const totalPrice = cart.reduce((acc, item) => acc + (item.price * item.quantity), 0);
    cartTotalPrice.innerText = `$${totalPrice.toFixed(2)}`;

    // Render Items
    if (cart.length === 0) {
        cartItemsContainer.innerHTML = '';
        cartItemsContainer.appendChild(emptyCartMsg);
        emptyCartMsg.style.display = 'flex';
        checkoutBtn.disabled = true;
    } else {
        emptyCartMsg.style.display = 'none';
        checkoutBtn.disabled = false;

        let html = '';
        cart.forEach(item => {
            html += `
                <div class="cart-item">
                    <img src="${item.image}" alt="${item.title}" class="cart-item-img">
                    <div class="cart-item-details">
                        <h4 class="cart-item-title">${item.title}</h4>
                        <span class="cart-item-price">$${item.price.toFixed(2)}</span>
                        <div class="cart-item-actions">
                            <div class="qty-control">
                                <button class="qty-btn" onclick="updateQuantity(${item.id}, -1)">-</button>
                                <span class="qty-input">${item.quantity}</span>
                                <button class="qty-btn" onclick="updateQuantity(${item.id}, 1)">+</button>
                            </div>
                            <button class="remove-btn" onclick="removeFromCart(${item.id})">
                                <i class='bx bx-trash'></i>
                            </button>
                        </div>
                    </div>
                </div>
            `;
        });

        cartItemsContainer.innerHTML = html;
    }
}

// Toast Notification
function showToast(message) {
    // Remove existing toast if any
    const existingToast = document.querySelector('.toast');
    if (existingToast) {
        existingToast.remove();
    }

    const toast = document.createElement('div');
    toast.classList.add('toast');
    toast.innerText = message;

    document.body.appendChild(toast);

    // Trigger reflow
    void toast.offsetWidth;

    toast.classList.add('show');

    setTimeout(() => {
        toast.classList.remove('show');
        setTimeout(() => toast.remove(), 300);
    }, 3000);
}

// Start the app
document.addEventListener('DOMContentLoaded', init);
