// Initialize AOS (Animate On Scroll)
AOS.init({
    duration: 800,
    easing: 'ease-in-out',
    once: true
});

// Progress Bar
const progressBar = document.getElementById('progressBar');
window.addEventListener('scroll', function() {
    const windowHeight = document.documentElement.scrollHeight - document.documentElement.clientHeight;
    const scrolled = (window.pageYOffset / windowHeight) * 100;
    progressBar.style.width = scrolled + '%';
});

// Dark Mode Toggle
const darkModeToggle = document.getElementById('darkModeToggle');
const darkModeIcon = darkModeToggle.querySelector('i');

// Check for saved dark mode preference
if (localStorage.getItem('darkMode') === 'enabled') {
    document.body.classList.add('dark-mode');
    darkModeIcon.className = 'fas fa-sun';
}

darkModeToggle.addEventListener('click', function() {
    document.body.classList.toggle('dark-mode');
    
    if (document.body.classList.contains('dark-mode')) {
        darkModeIcon.className = 'fas fa-sun';
        localStorage.setItem('darkMode', 'enabled');
    } else {
        darkModeIcon.className = 'fas fa-moon';
        localStorage.setItem('darkMode', 'disabled');
    }
});

// Hamburger Menu
const hamburgerMenu = document.getElementById('hamburgerMenu');
const dropdownMenu = document.getElementById('dropdownMenu');
const navMenu = document.getElementById('navMenu');

hamburgerMenu.addEventListener('click', function() {
    this.classList.toggle('active');
    dropdownMenu.classList.toggle('active');
    
    // Toggle mobile navigation
    if (window.innerWidth <= 992) {
        if (navMenu.style.display === 'flex') {
            navMenu.style.display = 'none';
        } else {
            navMenu.style.display = 'flex';
            navMenu.style.flexDirection = 'column';
            navMenu.style.position = 'absolute';
            navMenu.style.top = '100%';
            navMenu.style.left = '0';
            navMenu.style.right = '0';
            navMenu.style.background = 'linear-gradient(135deg, var(--primary) 0%, var(--secondary) 100%)';
            navMenu.style.padding = '20px';
            navMenu.style.gap = '15px';
        }
    }
});

// Close dropdown when clicking outside
document.addEventListener('click', function(event) {
    if (!hamburgerMenu.contains(event.target) && !dropdownMenu.contains(event.target)) {
        hamburgerMenu.classList.remove('active');
        dropdownMenu.classList.remove('active');
        
        if (window.innerWidth <= 992) {
            navMenu.style.display = 'none';
        }
    }
});

// Back to Top Button
const backToTop = document.getElementById('backToTop');

window.addEventListener('scroll', function() {
    if (window.pageYOffset > 300) {
        backToTop.classList.add('active');
    } else {
        backToTop.classList.remove('active');
    }
});

backToTop.addEventListener('click', function() {
    window.scrollTo({
        top: 0,
        behavior: 'smooth'
    });
});

// Toast Notification
const toast = document.getElementById('toast');

function showToast(message, type = 'success') {
    const toastTitle = toast.querySelector('.toast-title');
    const toastMessage = toast.querySelector('.toast-message');
    const toastIcon = toast.querySelector('i');
    
    // Set toast content
    toastMessage.textContent = message;
    
    // Set toast type
    toast.className = 'toast';
    toast.classList.add(type);
    
    // Set icon based on type
    if (type === 'success') {
        toastTitle.textContent = 'Success';
        toastIcon.className = 'fas fa-check-circle';
    } else if (type === 'error') {
        toastTitle.textContent = 'Error';
        toastIcon.className = 'fas fa-exclamation-circle';
    } else if (type === 'warning') {
        toastTitle.textContent = 'Warning';
        toastIcon.className = 'fas fa-exclamation-triangle';
    }
    
    // Show toast
    toast.classList.add('active');
    
    // Hide toast after 3 seconds
    setTimeout(() => {
        toast.classList.remove('active');
    }, 3000);
}

// Wishlist Functionality
const wishlistButtons = document.querySelectorAll('.wishlist-btn');

// Check for saved wishlist items
let wishlist = JSON.parse(localStorage.getItem('wishlist')) || [];

// Update wishlist buttons based on saved data
wishlistButtons.forEach(button => {
    const productName = button.getAttribute('data-product');
    if (wishlist.includes(productName)) {
        button.classList.add('active');
        button.querySelector('i').className = 'fas fa-heart';
    }
    
    button.addEventListener('click', function() {
        const productName = this.getAttribute('data-product');
        const heartIcon = this.querySelector('i');
        
        if (this.classList.contains('active')) {
            // Remove from wishlist
            this.classList.remove('active');
            heartIcon.className = 'far fa-heart';
            wishlist = wishlist.filter(item => item !== productName);
            showToast(`${productName} dihapus dari wishlist`, 'warning');
        } else {
            // Add to wishlist
            this.classList.add('active');
            heartIcon.className = 'fas fa-heart';
            wishlist.push(productName);
            showToast(`${productName} ditambahkan ke wishlist`, 'success');
        }
        
        // Save to localStorage
        localStorage.setItem('wishlist', JSON.stringify(wishlist));
    });
});

// Quick View Functionality
const quickViewModal = document.getElementById('quickViewModal');
const closeQuickView = document.getElementById('closeQuickView');
const quickViewButtons = document.querySelectorAll('.quick-view-btn');
const whatsappOrderBtn = document.getElementById('whatsappOrderBtn');

// Open quick view modal
quickViewButtons.forEach(button => {
    button.addEventListener('click', function() {
        const productCard = this.closest('.product-card');
        const productName = this.getAttribute('data-product');
        const productImage = productCard.querySelector('.product-image').style.backgroundImage;
        const productDesc = productCard.querySelector('p').textContent;
        const productPrice = productCard.querySelector('.product-price').textContent;
        
        // Extract image URL from backgroundImage (format: url("..."))
        const imageUrl = productImage.slice(5, -2);
        
        document.getElementById('quickViewName').textContent = productName;
        document.getElementById('quickViewDesc').textContent = productDesc;
        document.getElementById('quickViewPrice').textContent = productPrice;
        document.getElementById('quickViewImage').src = imageUrl;
        
        // Set data for WhatsApp order button
        const buyButton = productCard.querySelector('.whatsapp-order-btn');
        whatsappOrderBtn.setAttribute('data-product', buyButton.getAttribute('data-product'));
        whatsappOrderBtn.setAttribute('data-price', buyButton.getAttribute('data-price'));
        whatsappOrderBtn.setAttribute('data-desc', buyButton.getAttribute('data-desc'));
        
        // Update WhatsApp link
        updateWhatsAppOrderLink(whatsappOrderBtn);
        
        quickViewModal.classList.add('active');
        document.body.style.overflow = 'hidden';
    });
});

// Close quick view modal
closeQuickView.addEventListener('click', function() {
    quickViewModal.classList.remove('active');
    document.body.style.overflow = 'auto';
});

// Close quick view when clicking outside
quickViewModal.addEventListener('click', function(e) {
    if (e.target === quickViewModal) {
        quickViewModal.classList.remove('active');
        document.body.style.overflow = 'auto';
    }
});

// WhatsApp Order Functionality
const whatsappOrderButtons = document.querySelectorAll('.whatsapp-order-btn');
const loadingOverlay = document.getElementById('loadingOverlay');

// Generate WhatsApp message
function generateWhatsAppMessage(productName, productPrice, productDesc) {
    let message = `Halo RIZZ STORE, saya ingin memesan:\n\n`;
    message += `📋 *PRODUK:* ${productName}\n`;
    
    if (productPrice === "0") {
        message += `💰 *HARGA:* Harga mulai dari 250-500K\n`;
    } else {
        message += `💰 *HARGA:* Rp ${parseInt(productPrice).toLocaleString('id-ID')}\n`;
    }
    
    message += `📝 *DESKRIPSI:* ${productDesc}\n\n`;
    message += `Saya tertarik dengan produk ini, tolong info lebih lanjut.`;
    
    return encodeURIComponent(message);
}

// Update WhatsApp order links
function updateWhatsAppOrderLink(button) {
    const productName = button.getAttribute('data-product');
    const productPrice = button.getAttribute('data-price');
    const productDesc = button.getAttribute('data-desc');
    
    const message = generateWhatsAppMessage(productName, productPrice, productDesc);
    button.href = `https://wa.me/6282130455080?text=${message}`;
}

// Initialize all WhatsApp order buttons
whatsappOrderButtons.forEach(button => {
    updateWhatsAppOrderLink(button);
    
    button.addEventListener('click', function(e) {
        // Show loading overlay
        loadingOverlay.classList.add('active');
        
        // Simulate loading delay
        setTimeout(() => {
            loadingOverlay.classList.remove('active');
            showToast('Mengarahkan ke WhatsApp...', 'success');
        }, 1500);
    });
});

// Slideshow functionality
let photoSlideIndex = 0;
const photoSlides = document.querySelectorAll('.photo-slide');
const photoDots = document.querySelectorAll('.photo-dot');

function showPhotoSlide(index) {
    if (index >= photoSlides.length) photoSlideIndex = 0;
    if (index < 0) photoSlideIndex = photoSlides.length - 1;
    
    document.querySelector('.photo-slides').style.transform = `translateX(-${photoSlideIndex * 100}%)`;
    
    photoDots.forEach(dot => dot.classList.remove('active'));
    if (photoDots[photoSlideIndex]) {
        photoDots[photoSlideIndex].classList.add('active');
    }
}

function nextPhotoSlide() {
    photoSlideIndex++;
    showPhotoSlide(photoSlideIndex);
}

function prevPhotoSlide() {
    photoSlideIndex--;
    showPhotoSlide(photoSlideIndex);
}

// Event listeners for navigation
document.querySelector('.photo-next').addEventListener('click', nextPhotoSlide);
document.querySelector('.photo-prev').addEventListener('click', prevPhotoSlide);

// Event listeners for dots
photoDots.forEach((dot, index) => {
    dot.addEventListener('click', () => {
        photoSlideIndex = index;
        showPhotoSlide(photoSlideIndex);
    });
});

// Auto slide change
setInterval(nextPhotoSlide, 5000);

// Smooth scrolling
document.querySelectorAll('a[href^="#"]').forEach(anchor => {
    anchor.addEventListener('click', function (e) {
        e.preventDefault();
        
        const targetId = this.getAttribute('href');
        if(targetId === '#') return;
        
        const targetElement = document.querySelector(targetId);
        if(targetElement) {
            window.scrollTo({
                top: targetElement.offsetTop - 80,
                behavior: 'smooth'
            });
            
            // Close mobile menu if open
            if (window.innerWidth <= 992) {
                hamburgerMenu.classList.remove('active');
                dropdownMenu.classList.remove('active');
                navMenu.style.display = 'none';
            }
        }
    });
});

// Search functionality
const searchInput = document.getElementById('searchInput');
const productCards = document.querySelectorAll('.product-card');

searchInput.addEventListener('input', function() {
    const searchTerm = this.value.toLowerCase();
    
    productCards.forEach(card => {
        const productName = card.querySelector('h3').textContent.toLowerCase();
        const productDesc = card.querySelector('p').textContent.toLowerCase();
        
        if (productName.includes(searchTerm) || productDesc.includes(searchTerm)) {
            card.classList.remove('hidden');
            card.style.opacity = '1';
            card.style.transform = 'translateY(0)';
        } else {
            card.classList.add('hidden');
            card.style.opacity = '0';
            card.style.transform = 'translateY(20px)';
        }
    });
});

// Category filter functionality
const categoryButtons = document.querySelectorAll('.category-btn');

categoryButtons.forEach(button => {
    button.addEventListener('click', function() {
        // Remove active class from all buttons
        categoryButtons.forEach(btn => btn.classList.remove('active'));
        
        // Add active class to clicked button
        this.classList.add('active');
        
        const category = this.getAttribute('data-category');
        
        productCards.forEach(card => {
            if (category === 'all' || card.getAttribute('data-category') === category) {
                card.classList.remove('hidden');
                card.style.opacity = '1';
                card.style.transform = 'translateY(0)';
            } else {
                card.classList.add('hidden');
                card.style.opacity = '0';
                card.style.transform = 'translateY(20px)';
            }
        });
    });
});

// FAQ accordion functionality
const faqItems = document.querySelectorAll('.faq-item');

faqItems.forEach(item => {
    const question = item.querySelector('.faq-question');
    
    question.addEventListener('click', () => {
        // Close all other items
        faqItems.forEach(otherItem => {
            if (otherItem !== item) {
                otherItem.classList.remove('active');
            }
        });
        
        // Toggle current item
        item.classList.toggle('active');
    });
});

// Animated counter for stats
const statNumbers = document.querySelectorAll('.stat-number');

function animateCounter(element) {
    const target = parseInt(element.getAttribute('data-count'));
    const duration = 2000; // 2 seconds
    const step = target / (duration / 16); // 60fps
    let current = 0;
    
    const timer = setInterval(() => {
        current += step;
        if (current >= target) {
            clearInterval(timer);
            current = target;
        }
        element.textContent = Math.floor(current);
    }, 16);
}

// Initialize counters when they come into view
const observer = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
        if (entry.isIntersecting) {
            animateCounter(entry.target);
            observer.unobserve(entry.target);
        }
    });
}, { threshold: 0.5 });

statNumbers.forEach(number => {
    observer.observe(number);
});

// Product card animation on scroll
const productObserver = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
        if (entry.isIntersecting) {
            entry.target.style.animation = 'fadeInUp 0.5s ease forwards';
            productObserver.unobserve(entry.target);
        }
    });
}, { threshold: 0.1 });

productCards.forEach(card => {
    productObserver.observe(card);
});

// Countdown Timer
function updateCountdownTimers() {
    const countdownElements = document.querySelectorAll('.countdown-timer');
    
    countdownElements.forEach(element => {
        const targetDate = new Date(element.getAttribute('data-countdown'));
        const now = new Date();
        const timeRemaining = targetDate - now;
        
        if (timeRemaining > 0) {
            const days = Math.floor(timeRemaining / (1000 * 60 * 60 * 24));
            const hours = Math.floor((timeRemaining % (1000 * 60 * 60 * 24)) / (1000 * 60 * 60));
            const minutes = Math.floor((timeRemaining % (1000 * 60 * 60)) / (1000 * 60));
            
            element.textContent = `${days}h ${hours}j ${minutes}m`;
        } else {
            element.textContent = "Penawaran berakhir!";
            element.style.background = "var(--danger)";
        }
    });
}

// Update countdown every minute
setInterval(updateCountdownTimers, 60000);
updateCountdownTimers(); // Initial call

// Related Products
function loadRelatedProducts() {
    const relatedContainer = document.getElementById('relatedProducts');
    const currentProducts = Array.from(productCards);
    
    // Clear existing content
    relatedContainer.innerHTML = '';
    
    // Get 3 random products
    const shuffled = currentProducts.sort(() => 0.5 - Math.random());
    const selected = shuffled.slice(0, 3);
    
    // Clone and append to related products
    selected.forEach(product => {
        const clone = product.cloneNode(true);
        relatedContainer.appendChild(clone);
        
        // Reattach event listeners to cloned elements
        const wishlistBtn = clone.querySelector('.wishlist-btn');
        const quickViewBtn = clone.querySelector('.quick-view-btn');
        const whatsappBtn = clone.querySelector('.whatsapp-order-btn');
        
        if (wishlistBtn) {
            wishlistBtn.addEventListener('click', function() {
                const productName = this.getAttribute('data-product');
                const heartIcon = this.querySelector('i');
                
                if (this.classList.contains('active')) {
                    this.classList.remove('active');
                    heartIcon.className = 'far fa-heart';
                    wishlist = wishlist.filter(item => item !== productName);
                    showToast(`${productName} dihapus dari wishlist`, 'warning');
                } else {
                    this.classList.add('active');
                    heartIcon.className = 'fas fa-heart';
                    wishlist.push(productName);
                    showToast(`${productName} ditambahkan ke wishlist`, 'success');
                }
                
                localStorage.setItem('wishlist', JSON.stringify(wishlist));
            });
        }
        
        if (quickViewBtn) {
            quickViewBtn.addEventListener('click', function() {
                const productCard = this.closest('.product-card');
                const productName = this.getAttribute('data-product');
                const productImage = productCard.querySelector('.product-image').style.backgroundImage;
                const productDesc = productCard.querySelector('p').textContent;
                const productPrice = productCard.querySelector('.product-price').textContent;
                
                const imageUrl = productImage.slice(5, -2);
                
                document.getElementById('quickViewName').textContent = productName;
                document.getElementById('quickViewDesc').textContent = productDesc;
                document.getElementById('quickViewPrice').textContent = productPrice;
                document.getElementById('quickViewImage').src = imageUrl;
                
                const buyButton = productCard.querySelector('.whatsapp-order-btn');
                whatsappOrderBtn.setAttribute('data-product', buyButton.getAttribute('data-product'));
                whatsappOrderBtn.setAttribute('data-price', buyButton.getAttribute('data-price'));
                whatsappOrderBtn.setAttribute('data-desc', buyButton.getAttribute('data-desc'));
                
                updateWhatsAppOrderLink(whatsappOrderBtn);
                
                quickViewModal.classList.add('active');
                document.body.style.overflow = 'hidden';
            });
        }
        
        if (whatsappBtn) {
            updateWhatsAppOrderLink(whatsappBtn);
            
            whatsappBtn.addEventListener('click', function(e) {
                loadingOverlay.classList.add('active');
                
                setTimeout(() => {
                    loadingOverlay.classList.remove('active');
                    showToast('Mengarahkan ke WhatsApp...', 'success');
                }, 1500);
            });
        }
    });
}

// Load related products when page loads
window.addEventListener('load', loadRelatedProducts);