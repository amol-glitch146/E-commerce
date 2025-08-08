document.addEventListener('DOMContentLoaded', function() {
    // Mobile Menu Toggle
    const mobileMenuToggle = document.querySelector('.mobile-menu-toggle');
    const mainNav = document.querySelector('.main-nav');
    
    mobileMenuToggle.addEventListener('click', function() {
        mainNav.classList.toggle('active');
    });
    
    // Hero Slider
    const slides = document.querySelectorAll('.slide');
    let currentSlide = 0;
    
    function showSlide(n) {
        slides.forEach(slide => slide.classList.remove('active'));
        slides[n].classList.add('active');
    }
    
    function nextSlide() {
        currentSlide = (currentSlide + 1) % slides.length;
        showSlide(currentSlide);
    }
    
    // Auto slide change every 5 seconds
    setInterval(nextSlide, 5000);
    
    // Product Data (would normally come from an API)
    const products = [
        {
            id: 1,
            title: "Wireless Bluetooth Headphones",
            price: 1999,
            originalPrice: 2999,
            image: "img/Electronic.webp",
            rating: 4.5,
            reviews: 1245,
            badge: "Popular"
        },
        {
            id: 2,
            title: "Smart Watch with Fitness Tracker",
            price: 2499,
            originalPrice: 3499,
            image: "img/Electronic.webp",
            rating: 4.2,
            reviews: 876,
            badge: "Trending"
        },
        {
            id: 3,
            title: "Portable Bluetooth Speaker",
            price: 1299,
            originalPrice: 1999,
            image: "img/Electronic.webp",
            rating: 4.0,
            reviews: 542,
            badge: "Deal"
        },
        {
            id: 4,
            title: "Wireless Gaming Mouse",
            price: 899,
            originalPrice: 1499,
            image: "img/Electronic.webp",
            rating: 4.7,
            reviews: 2310,
            badge: "Bestseller"
        },
        {
            id: 5,
            title: "Laptop Backpack with USB Charging",
            price: 799,
            originalPrice: 1299,
            image: "img/Fashion.webp",
            rating: 4.3,
            reviews: 689,
            badge: null
        },
        {
            id: 6,
            title: "Smartphone Gimbal Stabilizer",
            price: 2999,
            originalPrice: 3999,
            image: "img/Electronic.webp",
            rating: 4.1,
            reviews: 432,
            badge: "New"
        },
        {
            id: 7,
            title: "Wireless Charging Pad",
            price: 599,
            originalPrice: 999,
            image: "img/Electronic.webp",
            rating: 3.9,
            reviews: 287,
            badge: null
        },
        {
            id: 8,
            title: "Noise Cancelling Headphones",
            price: 4999,
            originalPrice: 6999,
            image: "img/Electronic.webp",
            rating: 4.8,
            reviews: 1567,
            badge: "Premium"
        }
    ];
    
    // Render Products
    function renderProducts(productsArray, containerId) {
        const container = document.getElementById(containerId);
        container.innerHTML = '';
        
        productsArray.forEach(product => {
            const discount = Math.round(((product.originalPrice - product.price) / product.originalPrice) * 100);
            
            const productCard = document.createElement('div');
            productCard.className = 'product-card';
            productCard.innerHTML = `
                ${product.badge ? `<span class="product-badge">${product.badge}</span>` : ''}
                <div class="product-image">
                    <img src="${product.image}" alt="${product.title}">
                </div>
                <div class="product-info">
                    <h3 class="product-title">${product.title}</h3>
                    <div class="product-price">
                        <span class="current-price">₹${product.price.toLocaleString()}</span>
                        <span class="original-price">₹${product.originalPrice.toLocaleString()}</span>
                        <span class="discount">${discount}% off</span>
                    </div>
                    <div class="product-rating">
                        <span class="rating-stars">${getStarRating(product.rating)}</span>
                        <span class="rating-count">(${product.reviews.toLocaleString()})</span>
                    </div>
                    <button class="add-to-cart" data-id="${product.id}">Add to Cart</button>
                </div>
            `;
            
            container.appendChild(productCard);
        });
        
        // Add event listeners to Add to Cart buttons
        document.querySelectorAll('.add-to-cart').forEach(button => {
            button.addEventListener('click', function() {
                const productId = this.getAttribute('data-id');
                addToCart(productId);
            });
        });
    }
    
    // Helper function to generate star rating
    function getStarRating(rating) {
        const fullStars = Math.floor(rating);
        const halfStar = rating % 1 >= 0.5 ? 1 : 0;
        const emptyStars = 5 - fullStars - halfStar;
        
        return '★'.repeat(fullStars) + (halfStar ? '½' : '') + '☆'.repeat(emptyStars);
    }
    
    // Cart functionality
    let cart = [];
    
    function addToCart(productId) {
        const product = products.find(p => p.id == productId);
        if (product) {
            cart.push(product);
            updateCartCount();
            showToast(`${product.title} added to cart`);
        }
    }
    
    function updateCartCount() {
        const cartLink = document.querySelector('.auth-links a:last-child');
        cartLink.innerHTML = `<i class="fas fa-shopping-cart"></i> Cart (${cart.length})`;
    }
    
    function showToast(message) {
        const toast = document.createElement('div');
        toast.className = 'toast';
        toast.textContent = message;
        document.body.appendChild(toast);
        
        setTimeout(() => {
            toast.classList.add('show');
        }, 10);
        
        setTimeout(() => {
            toast.classList.remove('show');
            setTimeout(() => {
                toast.remove();
            }, 300);
        }, 3000);
    }
    
    // Initialize the page
    renderProducts(products.slice(0, 4), 'deals-products');
    renderProducts(products.slice(4, 8), 'top-products');
    
    // Add toast styles dynamically
    const toastStyles = document.createElement('style');
    toastStyles.textContent = `
        .toast {
            position: fixed;
            bottom: 20px;
            left: 50%;
            transform: translateX(-50%);
            background-color: var(--success);
            color: white;
            padding: 12px 24px;
            border-radius: 4px;
            box-shadow: 0 2px 10px rgba(0, 0, 0, 0.2);
            z-index: 1000;
            opacity: 0;
            transition: opacity 0.3s;
        }
        
        .toast.show {
            opacity: 1;
        }
    `;
    document.head.appendChild(toastStyles);
});