


const products = [
    { id: 1, name: 'Minimal Gold Necklace', category: 'Necklaces', price: 1299, image: 'assets/images/Minimal-Gold-Necklace.png', material: 'Gold Plated', occasion: 'Everyday', tag: 'best-seller', rating: 4.8, reviews: 42, desc: 'Slim 18k gold chain with a delicate circular bead. A classic element for everyday wear.' },
    { id: 2, name: 'Infinity Ring', category: 'Rings', price: 999, image: 'assets/images/Infinity-Ring.png', material: 'Sterling Silver', occasion: 'Office', tag: 'featured', rating: 4.5, reviews: 18, desc: 'A classic infinite loop encrusted with premium cubic zirconia crystals for office styling.' },
    { id: 3, name: 'Pearl Hoop Earrings', category: 'Earrings', price: 1049, image: 'assets/images/Pearl-Hoop-Earrings.png', material: 'Sterling Silver', occasion: 'Everyday', tag: 'featured', rating: 4.9, reviews: 31, desc: 'Lustrous natural freshwater pearl drops on polished silver hoops. Elegant and organic.' },
    { id: 4, name: 'Layered Chain Necklace', category: 'Necklaces', price: 1299, image: 'assets/images/Layered-Chain-Necklace.png', material: 'Gold Plated', occasion: 'Party', tag: 'last-call', rating: 4.7, reviews: 57, desc: 'Multi-tier fine link gold accent design that pairs perfectly with deep necklines.' },
    { id: 5, name: 'Sterling Silver Band', category: 'Rings', price: 899, image: 'assets/images/Rings.png', material: 'Sterling Silver', occasion: 'Everyday', tag: 'new', rating: 4.6, reviews: 14, desc: 'Smooth, polished solid sterling silver band, perfect for stacking.' },
    { id: 6, name: 'Gold Link Bracelet', category: 'Bracelets', price: 1499, image: 'assets/images/Bracelets.png', material: 'Gold Plated', occasion: 'Everyday', tag: 'new', rating: 4.8, reviews: 29, desc: 'Chunky texturized paperclip links with secure clasp. Adds immediate shimmer to your wrist.' },
    { id: 7, name: 'Fine Silver Chain', category: 'Chains', price: 699, image: 'assets/images/Chains.png', material: 'Sterling Silver', occasion: 'Office', tag: 'featured', rating: 4.4, reviews: 22, desc: 'Dainty classic cable chain, ideal for holding your favorite accents.' },
    { id: 8, name: 'Classic Gold Studs', category: 'Earrings', price: 549, image: 'assets/images/Minimal.png', material: 'Gold Plated', occasion: 'Office', tag: 'new', rating: 4.3, reviews: 9, desc: 'Tiny 3mm gold studs for comfortable daily secondary piercings.' },
    { id: 9, name: 'Hammered Silver Cuff', category: 'Bracelets', price: 1599, image: 'assets/images/Daily Wear.png', material: 'Sterling Silver', occasion: 'Party', tag: 'featured', rating: 4.9, reviews: 36, desc: 'Textured hammered metal cuff that catching light beautifully.' },
    { id: 10, name: 'Chunky Statement Chain', category: 'Chains', price: 1899, image: 'assets/images/Statement-Pieces.png', material: 'Stainless Steel', occasion: 'Party', tag: 'featured', rating: 4.6, reviews: 40, desc: 'Heavy links in polished stainless steel. Water-proof design.' },
    { id: 11, name: 'Crystal Heart Necklace', category: 'Necklaces', price: 1399, image: 'assets/images/Minimal-Gold-Necklace.png', material: 'Rose Gold', occasion: 'Wedding', tag: 'new', rating: 4.7, reviews: 15, desc: 'Muted rose gold tone holding a light-catching crystal heart gem.' },
    { id: 12, name: 'Eternity Ring', category: 'Rings', price: 1199, image: 'assets/images/Infinity-Ring.png', material: 'Rose Gold', occasion: 'Wedding', tag: 'featured', rating: 4.8, reviews: 25, desc: 'Full circle of delicate gems set in a rose gold band.' }
];


let cart = JSON.parse(localStorage.getItem('vesper_cart')) || [];


let activeModalProduct = null;


document.addEventListener('DOMContentLoaded', () => {
    initNavigation();
    initCartDrawer();
    initScrollReveal();
    
    
    const pathName = window.location.pathname;
    if (pathName.includes('shop.html')) {
        initShopFilters();
        renderShopCatalog();
        handleShopURLQuery();
    }
    
    
    updateCartUI();
});


function initNavigation() {
    const hamburger = document.getElementById('mobile-menu-btn');
    const drawer = document.getElementById('mobile-drawer');
    const backdrop = document.getElementById('drawer-backdrop');
    const closeBtn = document.getElementById('drawer-close');
    const panel = document.getElementById('drawer-panel');

    function toggleMenu(isOpen) {
        if (isOpen) {
            drawer.classList.remove('pointer-events-none');
            backdrop.classList.remove('opacity-0');
            backdrop.classList.add('opacity-100');
            panel.classList.remove('-translate-x-full');
            document.body.classList.add('overflow-hidden');
        } else {
            backdrop.classList.remove('opacity-100');
            backdrop.classList.add('opacity-0');
            panel.classList.add('-translate-x-full');
            document.body.classList.remove('overflow-hidden');
            setTimeout(() => {
                drawer.classList.add('pointer-events-none');
            }, 300);
        }
    }

    if (hamburger && drawer && closeBtn && backdrop) {
        hamburger.addEventListener('click', () => toggleMenu(true));
        closeBtn.addEventListener('click', () => toggleMenu(false));
        backdrop.addEventListener('click', () => toggleMenu(false));
    }
}


function initCartDrawer() {
    const cartBtn = document.getElementById('cart-btn');
    const cartDrawer = document.getElementById('cart-drawer');
    const cartBackdrop = document.getElementById('cart-backdrop');
    const cartClose = document.getElementById('cart-close');
    const cartPanel = document.getElementById('cart-panel');

    function toggleCart(isOpen) {
        if (isOpen) {
            cartDrawer.classList.remove('hidden', 'pointer-events-none');
            
            setTimeout(() => {
                cartBackdrop.classList.remove('opacity-0');
                cartPanel.classList.remove('translate-x-full');
            }, 20);
            document.body.classList.add('overflow-hidden');
        } else {
            cartBackdrop.classList.add('opacity-0');
            cartPanel.classList.add('translate-x-full');
            document.body.classList.remove('overflow-hidden');
            setTimeout(() => {
                cartDrawer.classList.add('hidden', 'pointer-events-none');
            }, 300);
        }
    }

    if (cartBtn && cartDrawer && cartClose && cartBackdrop) {
        cartBtn.addEventListener('click', () => toggleCart(true));
        cartClose.addEventListener('click', () => toggleCart(false));
        cartBackdrop.addEventListener('click', () => toggleCart(false));
    }
}


function addToCart(productName, price, imgSrc, qty = 1) {
    const foundIdx = cart.findIndex(item => item.name === productName);
    if (foundIdx > -1) {
        cart[foundIdx].qty += qty;
    } else {
        cart.push({
            id: Date.now() + Math.random().toString(36).substr(2, 4),
            name: productName,
            price: price,
            image: imgSrc,
            qty: qty
        });
    }
    
    localStorage.setItem('vesper_cart', JSON.stringify(cart));
    updateCartUI();
    
    
    const cartBtn = document.getElementById('cart-btn');
    if (cartBtn) cartBtn.click();
}


function updateCartUI() {
    const countBadge = document.getElementById('cart-count');
    const drawerCount = document.getElementById('cart-drawer-count');
    const cartItemsWrapper = document.getElementById('cart-items');
    const cartEmptyMsg = document.getElementById('cart-empty-msg');
    const shippingNode = document.getElementById('shipping-value');
    const subtotalNode = document.getElementById('cart-subtotal');

    let totalQty = 0;
    let subtotal = 0;
    cart.forEach(item => {
        totalQty += item.qty;
        subtotal += item.price * item.qty;
    });

    
    if (countBadge) countBadge.textContent = totalQty;
    if (drawerCount) drawerCount.textContent = totalQty;

    if (!cartItemsWrapper) return;

    
    cartItemsWrapper.innerHTML = '';
    if (totalQty === 0) {
        if (cartEmptyMsg) {
            cartItemsWrapper.appendChild(cartEmptyMsg);
            cartEmptyMsg.classList.remove('hidden');
        }
    } else {
        if (cartEmptyMsg) cartEmptyMsg.classList.add('hidden');
        
        cart.forEach(item => {
            const card = document.createElement('div');
            card.className = 'flex items-center gap-4 py-4 border-b border-cream-100 last:border-0';
            card.innerHTML = `
                <div class="w-16 h-16 bg-cream-100 overflow-hidden border border-cream-205 flex-shrink-0">
                    <img src="${item.image}" alt="${item.name}" class="w-full h-full object-cover">
                </div>
                <div class="flex-1 min-w-0">
                    <h4 class="font-serif text-sm font-bold text-obsidian-950 truncate">${item.name}</h4>
                    <p class="text-xs text-gray-500 mt-0.5">₹${item.price} each</p>
                    <div class="flex items-center gap-3 mt-2">
                        <div class="flex border border-cream-300">
                            <button onclick="adjustCartQty('${item.id}', -1)" class="px-2 py-0.5 hover:bg-cream-100 text-xs font-bold focus:outline-none">-</button>
                            <span class="px-2.5 py-0.5 bg-transparent text-xs font-bold leading-normal text-obsidian-950">${item.qty}</span>
                            <button onclick="adjustCartQty('${item.id}', 1)" class="px-2 py-0.5 hover:bg-cream-100 text-xs font-bold focus:outline-none">+</button>
                        </div>
                        <button onclick="removeFromCart('${item.id}')" class="text-[10px] font-bold text-red-500 hover:text-red-700 uppercase tracking-wider">Remove</button>
                    </div>
                </div>
                <div class="text-right">
                    <p class="font-serif text-sm font-bold text-obsidian-950">₹${(item.price * item.qty).toLocaleString()}</p>
                </div>
            `;
            cartItemsWrapper.appendChild(card);
        });
    }

    
    if (shippingNode && subtotalNode) {
        if (subtotal >= 999 && subtotal > 0) {
            shippingNode.textContent = 'FREE';
            shippingNode.className = 'font-bold text-emerald-600';
            subtotalNode.textContent = `₹${subtotal.toLocaleString()}`;
        } else {
            const shipCost = subtotal > 0 ? 99 : 0;
            shippingNode.textContent = subtotal > 0 ? '₹99' : '₹0';
            shippingNode.className = 'font-bold text-obsidian-950';
            subtotalNode.textContent = `₹${(subtotal + shipCost).toLocaleString()}`;
        }
    }
}


function adjustCartQty(itemId, amount) {
    const idx = cart.findIndex(item => item.id === itemId);
    if (idx > -1) {
        cart[idx].qty += amount;
        if (cart[idx].qty <= 0) {
            cart.splice(idx, 1);
        }
        localStorage.setItem('vesper_cart', JSON.stringify(cart));
        updateCartUI();
    }
}


function removeFromCart(itemId) {
    const idx = cart.findIndex(item => item.id === itemId);
    if (idx > -1) {
        cart.splice(idx, 1);
        localStorage.setItem('vesper_cart', JSON.stringify(cart));
        updateCartUI();
    }
}


function checkoutMock() {
    if (cart.length === 0) {
        alert("Your shopping bag is empty. Please select jewelry items before proceeding.");
        return;
    }
    alert("✨ Order Placed Successfully! This is a mock checkout demo. Your shopping bag has been cleared.");
    cart = [];
    localStorage.removeItem('vesper_cart');
    updateCartUI();
    
    const cartClose = document.getElementById('cart-close');
    if (cartClose) cartClose.click();
}


function initScrollReveal() {
    const revealElements = document.querySelectorAll('.reveal-element');
    
    const observer = new IntersectionObserver((entries, observer) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.classList.add('active');
                observer.unobserve(entry.target); 
            }
        });
    }, {
        threshold: 0.08,
        rootMargin: '0px 0px -40px 0px'
    });

    revealElements.forEach(el => observer.observe(el));
}


function initShopFilters() {
    const mobFilterDrawer = document.getElementById('mobile-filter-drawer');
    const openFilterBtn = document.getElementById('openFilter');
    const closeFilterBtn = document.getElementById('closeFilter');
    const filterBackdrop = document.getElementById('mob-filter-backdrop');
    const panel = document.getElementById('mob-filter-panel');
    const scrollArea = document.getElementById('mob-filter-scroll');
    const desktopSidebar = document.getElementById('sidebar');

    
    function toggleMobileFilter(isOpen) {
        if (!mobFilterDrawer) return;
        if (isOpen) {
            
            if (scrollArea && scrollArea.children.length === 0 && desktopSidebar) {
                
                const categoriesBox = desktopSidebar.querySelector('.border-b:nth-child(2)').cloneNode(true);
                const priceBox = desktopSidebar.querySelector('.border-b:nth-child(3)').cloneNode(true);
                const materialBox = desktopSidebar.querySelector('.border-b:nth-child(4)').cloneNode(true);
                const occasionBox = desktopSidebar.querySelector('.border-b:nth-child(5)').cloneNode(true);
                
                scrollArea.appendChild(categoriesBox);
                scrollArea.appendChild(priceBox);
                scrollArea.appendChild(materialBox);
                scrollArea.appendChild(occasionBox);
                
                
                scrollArea.querySelectorAll('input[type="checkbox"]').forEach(box => {
                    box.addEventListener('change', () => {
                        
                        const deskMatch = desktopSidebar.querySelector(`input[name="${box.name}"][value="${box.value}"]`);
                        if (deskMatch) deskMatch.checked = box.checked;
                        filterProducts();
                    });
                });
                
                const sliderClone = scrollArea.querySelector('#price-range-slider');
                if (sliderClone) {
                    sliderClone.id = 'price-range-slider-clone';
                    sliderClone.addEventListener('input', (e) => {
                        const deskSlider = document.getElementById('price-range-slider');
                        if (deskSlider) deskSlider.value = e.target.value;
                        updatePriceValue(e.target.value);
                    });
                }
            }

            mobFilterDrawer.classList.remove('hidden', 'pointer-events-none');
            setTimeout(() => {
                filterBackdrop.classList.remove('opacity-0');
                panel.classList.remove('-translate-x-full');
            }, 20);
        } else {
            filterBackdrop.classList.add('opacity-0');
            panel.classList.add('-translate-x-full');
            setTimeout(() => {
                mobFilterDrawer.classList.add('hidden', 'pointer-events-none');
            }, 300);
        }
    }

    if (openFilterBtn && mobFilterDrawer) {
        openFilterBtn.addEventListener('click', () => toggleMobileFilter(true));
    }
    if (closeFilterBtn) {
        closeFilterBtn.addEventListener('click', () => toggleMobileFilter(false));
    }
    if (filterBackdrop) {
        filterBackdrop.addEventListener('click', () => toggleMobileFilter(false));
    }
    
    
    const qvModal = document.getElementById('quick-view-modal');
    const modalClose = document.getElementById('modal-close');
    const modalOverlay = document.getElementById('modal-overlay');
    
    if (qvModal && modalClose && modalOverlay) {
        modalClose.addEventListener('click', closeProductModal);
        modalOverlay.addEventListener('click', closeProductModal);
    }
}


function toggleAccordion(panelId) {
    const panel = document.getElementById(panelId);
    const icon = document.getElementById(panelId + '-icon');
    if (!panel) return;
    
    if (panel.classList.contains('hidden')) {
        panel.classList.remove('hidden');
        if (icon) {
            icon.classList.remove('fa-plus');
            icon.classList.add('fa-minus');
        }
    } else {
        panel.classList.add('hidden');
        if (icon) {
            icon.classList.remove('fa-minus');
            icon.classList.add('fa-plus');
        }
    }
}


function updatePriceValue(val) {
    const sliderTextGlobal = document.getElementById('price-slider-cap');
    const sliderCloneText = document.getElementById('mob-filter-scroll')?.querySelector('#price-slider-cap');
    
    const formatted = `Max: ₹${Number(val).toLocaleString()}`;
    if (sliderTextGlobal) sliderTextGlobal.textContent = formatted;
    if (sliderCloneText) sliderCloneText.textContent = formatted;
    
    
    const deskSlider = document.getElementById('price-range-slider');
    const mobSlider = document.getElementById('price-range-slider-clone');
    if (deskSlider) deskSlider.value = val;
    if (mobSlider) mobSlider.value = val;
    
    filterProducts();
}


function handleShopURLQuery() {
    const params = new URLSearchParams(window.location.search);
    const categoryQuery = params.get('category');
    const tagQuery = params.get('tag');
    const searchQuery = params.get('search');
    
    if (categoryQuery) {
        
        const mappedCat = categoryQuery === 'daily' ? 'Daily Wear' : categoryQuery.charAt(0).toUpperCase() + categoryQuery.slice(1);
        const match = document.querySelector(`input[name="category"][value="${mappedCat}"]`);
        if (match) {
            match.checked = true;
            
            const shopNode = document.getElementById('shop');
            if (shopNode) shopNode.scrollIntoView({ behavior: 'smooth' });
        }
    }
    
    if (tagQuery) {
        
        
    }
    
    filterProducts();
}


function renderShopCatalog(filteredProductsList = products) {
    const grid = document.getElementById('product-grid');
    const countNode = document.getElementById('displayed-products-count');
    const totalNode = document.getElementById('total-catalog-count');
    const emptyNode = document.getElementById('catalog-empty');
    
    if (!grid) return;
    
    grid.innerHTML = '';
    countNode.textContent = filteredProductsList.length;
    totalNode.textContent = products.length;
    
    if (filteredProductsList.length === 0) {
        emptyNode.classList.remove('hidden');
        grid.className = "hidden";
    } else {
        emptyNode.classList.add('hidden');
        grid.className = "grid grid-cols-2 lg:grid-cols-3 gap-x-3 gap-y-10 sm:gap-6";
        
        filteredProductsList.forEach(item => {
            const card = document.createElement('div');
            card.className = 'group flex flex-col justify-between h-full bg-white border border-cream-200 p-2 sm:p-4 hover:shadow-xl transition-all duration-300 relative cursor-pointer';
            
            card.addEventListener('click', (e) => {
                if (e.target.closest('button')) return; 
                openProductModal(item.id);
            });
            
            const badgeStr = item.tag === 'best-seller' ? 
                `<span class="absolute top-2 left-2 bg-gold-600 text-white text-[8px] font-bold py-1 px-2 uppercase tracking-wide">Best Seller</span>` : 
                item.tag === 'last-call' ? 
                `<span class="absolute top-2 left-2 bg-red-600 text-white text-[8px] font-bold py-1 px-2 uppercase tracking-wide">Last Call</span>` : 
                item.tag === 'new' ? 
                `<span class="absolute top-2 left-2 bg-dark-900 border border-cream-300 text-white bg-obsidian-950 text-[8px] font-bold py-1 px-2 uppercase tracking-wide">New</span>` : '';
            
            
            let stars = '';
            for (let i = 1; i <= 5; i++) {
                if (i <= Math.floor(item.rating)) {
                    stars += `<i class="fa-solid fa-star"></i>`;
                } else if (i - 0.5 <= item.rating) {
                    stars += `<i class="fa-solid fa-star-half-stroke"></i>`;
                } else {
                    stars += `<i class="fa-regular fa-star text-gray-300"></i>`;
                }
            }
            
            card.innerHTML = `
                <div>
                    <div class="aspect-square bg-cream-100 overflow-hidden relative mb-4">
                        <img src="${item.image}" alt="${item.name} - Vesper & Co." class="w-full h-full object-cover group-hover:scale-105 transition-transform duration-700">
                        ${badgeStr}
                    </div>
                    <div class="flex items-center gap-1 text-[10px] text-amber-500 mb-1 leading-none">
                        ${stars}
                        <span class="text-gray-400 text-[9px] ml-1">(${item.reviews})</span>
                    </div>
                    <h3 class="font-serif text-sm sm:text-base font-bold text-obsidian-950 hover:text-gold-700 transition line-clamp-1">${item.name}</h3>
                    <p class="text-gray-400 text-[10px] sm:text-xs mt-0.5 capitalize">${item.category} • ${item.material}</p>
                </div>
                <div class="mt-4">
                    <div class="flex items-center justify-between gap-1">
                        <span class="font-serif text-sm sm:text-base font-bold text-obsidian-950">₹${item.price.toLocaleString()}</span>
                        <button onclick="addToCart('${item.name}', ${item.price}, '${item.image}')" class="text-[10px] sm:text-xs font-semibold py-1.5 px-3 bg-obsidian-950 text-white hover:bg-gold-600 transition" aria-label="Add ${item.name} to Cart">
                            Add +
                        </button>
                    </div>
                </div>
            `;
            grid.appendChild(card);
        });
    }
}


function filterProducts() {
    const loadingNode = document.getElementById('catalog-loading');
    const grid = document.getElementById('product-grid');
    if (loadingNode && grid) {
        grid.innerHTML = '';
        loadingNode.classList.remove('hidden');
    }
    
    
    setTimeout(() => {
        if (loadingNode) loadingNode.classList.add('hidden');
        
        let filtered = [...products];
        
        
        const activeCategories = Array.from(document.querySelectorAll('input[name="category"]:checked')).map(el => el.value);
        if (activeCategories.length > 0) {
            filtered = filtered.filter(p => activeCategories.includes(p.category));
        }
        
        
        const activeMaterials = Array.from(document.querySelectorAll('input[name="material"]:checked')).map(el => el.value);
        if (activeMaterials.length > 0) {
            filtered = filtered.filter(p => activeMaterials.includes(p.material));
        }

        
        const activeOccasions = Array.from(document.querySelectorAll('input[name="occasion"]:checked')).map(el => el.value);
        if (activeOccasions.length > 0) {
            filtered = filtered.filter(p => activeOccasions.includes(p.occasion));
        }
        
        
        const priceSlider = document.getElementById('price-range-slider');
        if (priceSlider) {
            const capVal = Number(priceSlider.value);
            filtered = filtered.filter(p => p.price <= capVal);
        }
        
        
        renderActivePills(activeCategories, activeMaterials, activeOccasions);
        
        
        sortProducts(filtered);
    }, 150);
}


function renderActivePills(categories, materials, occasions) {
    const tagsWrapper = document.getElementById('active-filter-tags');
    const parentContainer = document.getElementById('active-tag-container');
    
    if (!tagsWrapper) return;
    
    tagsWrapper.innerHTML = '';
    const totalCount = categories.length + materials.length + occasions.length;
    
    if (totalCount === 0) {
        parentContainer.classList.add('hidden');
        return;
    }
    
    parentContainer.classList.remove('hidden');
    
    
    const createPill = (name, type, val) => {
        const pill = document.createElement('div');
        pill.className = "flex items-center gap-1.5 bg-cream-200 text-obsidian-950 font-semibold text-[10px] px-2.5 py-1 uppercase tracking-wider select-none";
        pill.innerHTML = `
            <span>${name}</span>
            <button onclick="clearSingleFilter('${type}', '${val}')" class="text-gray-400 hover:text-red-500 font-bold transition ml-0.5" aria-label="Clear filter ${name}">✕</button>
        `;
        tagsWrapper.appendChild(pill);
    };
    
    categories.forEach(c => createPill(c, 'category', c));
    materials.forEach(m => createPill(m, 'material', m));
    occasions.forEach(o => createPill(o, 'occasion', o));
}


function clearSingleFilter(type, value) {
    const boxes = document.querySelectorAll(`input[name="${type}"][value="${value}"]`);
    boxes.forEach(box => box.checked = false);
    
    
    const clones = document.getElementById('mob-filter-scroll')?.querySelectorAll(`input[name="${type}"][value="${value}"]`);
    if (clones) clones.forEach(c => c.checked = false);
    
    filterProducts();
}


function sortProducts(listToSort) {
    const currentList = listToSort || getCurrentlyMatchedProducts();
    const sortSelect = document.getElementById('sort-select');
    if (!sortSelect) return;
    
    const method = sortSelect.value;
    
    let sorted = [...currentList];
    if (method === 'price-low') {
        sorted.sort((a, b) => a.price - b.price);
    } else if (method === 'price-high') {
        sorted.sort((a, b) => b.price - a.price);
    } else if (method === 'popular') {
        sorted.sort((a, b) => b.rating - a.rating); 
    }
    
    renderShopCatalog(sorted);
}


function getCurrentlyMatchedProducts() {
    let matched = [...products];
    const activeCategories = Array.from(document.querySelectorAll('input[name="category"]:checked')).map(el => el.value);
    if (activeCategories.length > 0) {
        matched = matched.filter(p => activeCategories.includes(p.category));
    }
    const activeMaterials = Array.from(document.querySelectorAll('input[name="material"]:checked')).map(el => el.value);
    if (activeMaterials.length > 0) {
        matched = matched.filter(p => activeMaterials.includes(p.material));
    }
    const activeOccasions = Array.from(document.querySelectorAll('input[name="occasion"]:checked')).map(el => el.value);
    if (activeOccasions.length > 0) {
        matched = matched.filter(p => activeOccasions.includes(p.occasion));
    }
    const priceSlider = document.getElementById('price-range-slider');
    if (priceSlider) {
        matched = matched.filter(p => p.price <= Number(priceSlider.value));
    }
    return matched;
}


function resetAllFilters() {
    document.querySelectorAll('input[type="checkbox"]').forEach(box => box.checked = false);
    const slider = document.getElementById('price-range-slider');
    if (slider) slider.value = slider.max;
    
    const sliderTextGlobal = document.getElementById('price-slider-cap');
    if (sliderTextGlobal) sliderTextGlobal.textContent = `Max: ₹${Number(slider.max).toLocaleString()}`;
    
    
    const clonedScroll = document.getElementById('mob-filter-scroll');
    if (clonedScroll) {
        clonedScroll.querySelectorAll('input[type="checkbox"]').forEach(box => box.checked = false);
        const clonedSlider = clonedScroll.querySelector('input[type="range"]');
        if (clonedSlider) clonedSlider.value = clonedSlider.max;
    }
    
    filterProducts();
}


function openProductModal(productId) {
    const qvModal = document.getElementById('quick-view-modal');
    if (!qvModal) return;
    
    const found = products.find(p => p.id === productId);
    if (!found) return;
    
    activeModalProduct = found;
    
    
    document.getElementById('modal-product-img').src = found.image;
    document.getElementById('modal-product-img').alt = found.name;
    document.getElementById('modal-product-name').textContent = found.name;
    document.getElementById('modal-product-price').textContent = `₹${found.price.toLocaleString()}`;
    document.getElementById('modal-product-cat').textContent = found.category;
    document.getElementById('modal-product-desc').textContent = found.desc;
    document.getElementById('modal-product-metal').textContent = found.material;
    
    const starsLabel = document.getElementById('modal-product-rating-count');
    if (starsLabel) starsLabel.textContent = `(${found.reviews} verified reviews)`;
    
    
    document.getElementById('modal-qty-input').value = 1;
    
    
    const addCartBtn = document.getElementById('modal-add-cart-btn');
    if (addCartBtn) {
        addCartBtn.onclick = () => {
            const qty = Number(document.getElementById('modal-qty-input').value);
            addToCart(found.name, found.price, found.image, qty);
            closeProductModal();
        };
    }
    
    
    qvModal.classList.remove('hidden');
    document.body.classList.add('overflow-hidden');
    setTimeout(() => {
        qvModal.querySelector('.relative').classList.remove('scale-95');
    }, 20);
}

function closeProductModal() {
    const qvModal = document.getElementById('quick-view-modal');
    if (!qvModal) return;
    
    qvModal.querySelector('.relative').classList.add('scale-95');
    document.body.classList.remove('overflow-hidden');
    setTimeout(() => {
        qvModal.classList.add('hidden');
    }, 150);
}


function adjustModalQty(val) {
    const qtyInput = document.getElementById('modal-qty-input');
    if (qtyInput) {
        let current = Number(qtyInput.value) + val;
        if (current < 1) current = 1;
        qtyInput.value = current;
    }
}


function submitForm(event) {
    event.preventDefault();
    
    const nameVal = document.getElementById('contact-name').value.trim();
    const emailVal = document.getElementById('contact-email').value.trim();
    const subjectVal = document.getElementById('contact-subject').value;
    const msgVal = document.getElementById('contact-message').value.trim();
    
    
    const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    
    let isError = false;
    
    
    if (nameVal.length < 2) {
        document.getElementById('error-name').classList.remove('hidden');
        document.getElementById('contact-name').className = "bg-red-50 border border-red-500 text-obsidian-900 py-3.5 px-4 focus:outline-none text-xs transition";
        isError = true;
    } else {
        document.getElementById('error-name').classList.add('hidden');
        document.getElementById('contact-name').className = "bg-cream-50 border border-cream-300 text-obsidian-900 py-3.5 px-4 focus:outline-none focus:border-gold-500 focus:bg-white text-xs transition";
    }
    
    
    if (!emailPattern.test(emailVal)) {
        document.getElementById('error-email').classList.remove('hidden');
        document.getElementById('contact-email').className = "bg-red-50 border border-red-500 text-obsidian-900 py-3.5 px-4 focus:outline-none text-xs transition";
        isError = true;
    } else {
        document.getElementById('error-email').classList.add('hidden');
        document.getElementById('contact-email').className = "bg-cream-50 border border-cream-300 text-obsidian-900 py-3.5 px-4 focus:outline-none focus:border-gold-500 focus:bg-white text-xs transition";
    }

    
    if (!subjectVal) {
        document.getElementById('error-subject').classList.remove('hidden');
        document.getElementById('contact-subject').className = "bg-red-50 border border-red-500 text-obsidian-900 py-3.5 px-4 focus:outline-none text-xs transition";
        isError = true;
    } else {
        document.getElementById('error-subject').classList.add('hidden');
        document.getElementById('contact-subject').className = "bg-cream-50 border border-cream-300 text-obsidian-900 py-3.5 px-4 focus:outline-none focus:border-gold-500 focus:bg-white text-xs transition";
    }

    
    if (msgVal.length < 10) {
        document.getElementById('error-message').classList.remove('hidden');
        document.getElementById('contact-message').className = "bg-red-50 border border-red-500 text-obsidian-900 py-3.5 px-4 focus:outline-none text-xs transition resize-none";
        isError = true;
    } else {
        document.getElementById('error-message').classList.add('hidden');
        document.getElementById('contact-message').className = "bg-cream-50 border border-cream-300 text-obsidian-900 py-3.5 px-4 focus:outline-none focus:border-gold-500 focus:bg-white text-xs transition resize-none";
    }
    
    if (isError) return;
    
    
    const loader = document.getElementById('form-loader');
    if (loader) {
        loader.classList.remove('hidden');
        setTimeout(() => {
            loader.classList.add('hidden');
            const successOverlay = document.getElementById('form-success');
            if (successOverlay) successOverlay.classList.remove('hidden');
        }, 1200);
    }
}


function resetContactForm() {
    const successOverlay = document.getElementById('form-success');
    if (successOverlay) successOverlay.classList.add('hidden');
    
    const form = document.getElementById('contact-form');
    if (form) form.reset();
}
