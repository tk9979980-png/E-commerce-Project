// cart-system.js - Unified State Management for Cart, Wishlist, Orders, and Toast Notifications

// Initialize state keys in localStorage
const KEYS = {
  CART: 'premium_eshop_cart',
  WISHLIST: 'premium_eshop_wishlist',
  ORDERS: 'premium_eshop_orders',
  RECENT: 'premium_eshop_recent',
  COUPON: 'premium_eshop_active_coupon',
  THEME: 'premium_eshop_theme'
};

// --- CORE UTILITIES ---
function getStorageItem(key, defaultValue = []) {
  try {
    const item = localStorage.getItem(key);
    return item ? JSON.parse(item) : defaultValue;
  } catch (e) {
    console.error(`Error reading ${key} from localStorage:`, e);
    return defaultValue;
  }
}

function setStorageItem(key, value) {
  try {
    localStorage.setItem(key, JSON.stringify(value));
  } catch (e) {
    console.error(`Error saving ${key} to localStorage:`, e);
  }
}

// --- CART STATE MANAGEMENT ---
const CartSystem = {
  getCart() {
    return getStorageItem(KEYS.CART, []);
  },

  addToCart(productId, quantity = 1, size = 'Standard', colorName = '') {
    // Find product details
    const product = typeof products !== 'undefined' ? products.find(p => p.id === productId) : null;
    if (!product) return false;

    let cart = this.getCart();
    
    // Check if item with exact same size and color already in cart
    const existingIndex = cart.findIndex(item => 
      item.id === productId && item.size === size && item.color.name === (colorName || (product.colors[0]?.name || ''))
    );

    const selectedColor = product.colors.find(c => c.name === colorName) || product.colors[0] || { name: 'Default', hex: '#ccc' };

    if (existingIndex > -1) {
      cart[existingIndex].quantity += quantity;
    } else {
      cart.push({
        id: product.id,
        name: product.name,
        brand: product.brand,
        category: product.category,
        price: product.discountPrice || product.originalPrice,
        image: product.image,
        quantity: quantity,
        size: size,
        color: selectedColor,
        stockCount: product.stockCount
      });
    }

    setStorageItem(KEYS.CART, cart);
    this.updateUI();
    showToast(`Added <strong>${product.name}</strong> to your shopping cart!`, 'success');
    return true;
  },

  removeFromCart(productId, size, colorName) {
    let cart = this.getCart();
    cart = cart.filter(item => !(item.id === productId && item.size === size && item.color.name === colorName));
    setStorageItem(KEYS.CART, cart);
    this.updateUI();
    showToast('Item removed from shopping cart.', 'info');
  },

  updateQuantity(productId, size, colorName, newQty) {
    if (newQty <= 0) {
      this.removeFromCart(productId, size, colorName);
      return;
    }
    let cart = this.getCart();
    const index = cart.findIndex(item => item.id === productId && item.size === size && item.color.name === colorName);
    if (index > -1) {
      cart[index].quantity = newQty;
      setStorageItem(KEYS.CART, cart);
      this.updateUI();
    }
  },

  clearCart() {
    setStorageItem(KEYS.CART, []);
    this.updateUI();
  },

  getCalculations() {
    const cart = this.getCart();
    const subtotal = cart.reduce((sum, item) => sum + (item.price * item.quantity), 0);
    
    // Promo calculations
    const activeCoupon = localStorage.getItem(KEYS.COUPON);
    let discount = 0;
    if (activeCoupon === 'PREMIUM20') {
      discount = subtotal * 0.20; // 20% off
    }

    // Shipping calculations
    // Free shipping above $500, otherwise $15
    const shipping = (subtotal === 0 || subtotal > 500) ? 0 : 15.00;
    
    // Tax calculations (8%)
    const taxableAmount = Math.max(0, subtotal - discount);
    const tax = taxableAmount * 0.08;
    
    const total = taxableAmount + shipping + tax;

    return {
      subtotal: parseFloat(subtotal.toFixed(2)),
      discount: parseFloat(discount.toFixed(2)),
      shipping: parseFloat(shipping.toFixed(2)),
      tax: parseFloat(tax.toFixed(2)),
      total: parseFloat(total.toFixed(2)),
      couponCode: activeCoupon || ''
    };
  },

  applyCoupon(code) {
    if (code.toUpperCase() === 'PREMIUM20') {
      localStorage.setItem(KEYS.COUPON, 'PREMIUM20');
      this.updateUI();
      showToast('Coupon "PREMIUM20" applied! You saved 20% on eligible items.', 'success');
      return true;
    } else {
      showToast('Invalid coupon code.', 'error');
      return false;
    }
  },

  removeCoupon() {
    localStorage.removeItem(KEYS.COUPON);
    this.updateUI();
    showToast('Coupon code removed.', 'info');
  },

  // --- WISHLIST MANAGEMENT ---
  getWishlist() {
    return getStorageItem(KEYS.WISHLIST, []);
  },

  toggleWishlist(productId) {
    const product = typeof products !== 'undefined' ? products.find(p => p.id === productId) : null;
    if (!product) return false;

    let wishlist = this.getWishlist();
    const idx = wishlist.indexOf(productId);

    if (idx > -1) {
      wishlist.splice(idx, 1);
      setStorageItem(KEYS.WISHLIST, wishlist);
      this.updateUI();
      showToast(`Removed <strong>${product.name}</strong> from your wishlist.`, 'info');
      return false;
    } else {
      wishlist.push(productId);
      setStorageItem(KEYS.WISHLIST, wishlist);
      this.updateUI();
      showToast(`Added <strong>${product.name}</strong> to your wishlist!`, 'success');
      return true;
    }
  },

  isInWishlist(productId) {
    return this.getWishlist().includes(productId);
  },

  // --- RECENTLY VIEWED PRODUCTS ---
  getRecentlyViewed() {
    return getStorageItem(KEYS.RECENT, []);
  },

  addRecentlyViewed(productId) {
    let recent = this.getRecentlyViewed();
    recent = recent.filter(id => id !== productId); // Remove duplicates
    recent.unshift(productId); // Add to front
    if (recent.length > 5) recent.pop(); // Keep top 5
    setStorageItem(KEYS.RECENT, recent);
  },

  // --- ORDER HISTORY MANAGEMENT ---
  getOrders() {
    return getStorageItem(KEYS.ORDERS, []);
  },

  placeOrder(billingDetails, shippingAddress, paymentMethod) {
    const cart = this.getCart();
    if (cart.length === 0) {
      showToast('Your shopping cart is empty.', 'error');
      return null;
    }

    const calculations = this.getCalculations();
    const orderId = 'ORD-' + Math.floor(100000 + Math.random() * 900000);
    const orderDate = new Date().toISOString().split('T')[0];
    
    // Estimate delivery: 3 days from now
    const delivery = new Date();
    delivery.setDate(delivery.getDate() + 3);
    const estimatedDelivery = delivery.toISOString().split('T')[0];

    const newOrder = {
      id: orderId,
      date: orderDate,
      items: cart,
      calculations: calculations,
      billingDetails: billingDetails,
      shippingAddress: shippingAddress,
      paymentMethod: paymentMethod,
      status: 'Ordered', // Ordered -> Processing -> Shipped -> Out for Delivery -> Delivered
      statusTimeline: [
        { status: 'Ordered', date: orderDate, description: 'Order has been successfully placed.', done: true },
        { status: 'Processing', date: '', description: 'Order is being verified and prepared.', done: false },
        { status: 'Shipped', date: '', description: 'Package handed over to courier.', done: false },
        { status: 'Out for Delivery', date: '', description: 'Package is out with courier in your area.', done: false },
        { status: 'Delivered', date: '', description: 'Package has been delivered.', done: false }
      ],
      estimatedDelivery: estimatedDelivery
    };

    let orders = this.getOrders();
    orders.unshift(newOrder);
    setStorageItem(KEYS.ORDERS, orders);

    // Clear cart and coupons
    this.clearCart();
    localStorage.removeItem(KEYS.COUPON);

    showToast(`Order <strong>${orderId}</strong> placed successfully!`, 'success');
    return orderId;
  },

  cancelOrder(orderId) {
    let orders = this.getOrders();
    const idx = orders.findIndex(o => o.id === orderId);
    if (idx > -1) {
      if (orders[idx].status === 'Delivered' || orders[idx].status === 'Shipped') {
        showToast('Cannot cancel orders that have already shipped or delivered.', 'error');
        return false;
      }
      orders[idx].status = 'Cancelled';
      setStorageItem(KEYS.ORDERS, orders);
      showToast(`Order ${orderId} has been cancelled.`, 'info');
      this.updateUI();
      return true;
    }
    return false;
  },

  // --- INTERACTION COHESION ---
  updateUI() {
    // Update cart badge counts
    const cartCountElements = document.querySelectorAll('.cart-badge');
    const cart = this.getCart();
    const totalQty = cart.reduce((sum, item) => sum + item.quantity, 0);
    cartCountElements.forEach(el => {
      el.textContent = totalQty;
      el.style.display = totalQty > 0 ? 'inline-block' : 'none';
    });

    // Update wishlist badge counts
    const wishlistCountElements = document.querySelectorAll('.wishlist-badge');
    const wishlist = this.getWishlist();
    wishlistCountElements.forEach(el => {
      el.textContent = wishlist.length;
      el.style.display = wishlist.length > 0 ? 'inline-block' : 'none';
    });

    // Dispatch custom event for pages to update dynamic totals on screen
    window.dispatchEvent(new CustomEvent('cartUpdated', { detail: { cart, calculations: this.getCalculations() } }));
  }
};

// --- GLOBAL TOAST SYSTEM ---
function showToast(message, type = 'success') {
  let toastContainer = document.getElementById('toast-container');
  if (!toastContainer) {
    toastContainer = document.createElement('div');
    toastContainer.id = 'toast-container';
    toastContainer.className = 'toast-container position-fixed bottom-0 end-0 p-3';
    toastContainer.style.zIndex = '9999';
    document.body.appendChild(toastContainer);
  }

  const toastId = 'toast-' + Date.now();
  const iconMap = {
    success: 'fa-check-circle text-success',
    info: 'fa-info-circle text-info',
    warning: 'fa-exclamation-triangle text-warning',
    error: 'fa-times-circle text-danger'
  };
  const icon = iconMap[type] || 'fa-info-circle';

  const toastHTML = `
    <div id="${toastId}" class="toast align-items-center border-0 premium-glass show" role="alert" aria-live="assertive" aria-atomic="true">
      <div class="d-flex">
        <div class="toast-body d-flex align-items-center">
          <i class="fas ${icon} me-2 fs-5"></i>
          <span class="text-white">${message}</span>
        </div>
        <button type="button" class="btn-close btn-close-white me-2 m-auto" data-bs-dismiss="toast" aria-label="Close" onclick="document.getElementById('${toastId}').remove()"></button>
      </div>
    </div>
  `;

  toastContainer.insertAdjacentHTML('beforeend', toastHTML);

  // Auto remove toast after 4.5 seconds
  setTimeout(() => {
    const toastEl = document.getElementById(toastId);
    if (toastEl) {
      toastEl.classList.remove('show');
      toastEl.classList.add('fade');
      setTimeout(() => toastEl.remove(), 400);
    }
  }, 4500);
}

// Initial UI sync on load
document.addEventListener('DOMContentLoaded', () => {
  CartSystem.updateUI();
});
