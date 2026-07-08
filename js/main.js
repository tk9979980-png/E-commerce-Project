// main.js - Global Premium Micro-Interactions, Theme Toggles, and Animation Triggers

document.addEventListener('DOMContentLoaded', () => {
  // --- 1. SKELETON LOADER & PAGE READY FADE ---
  const loader = document.getElementById('page-loader');
  if (loader) {
    // Fade out loading screen when page assets compile
    window.addEventListener('load', () => {
      setTimeout(() => {
        loader.style.opacity = '0';
        loader.style.visibility = 'hidden';
      }, 500); // 500ms smooth decay
    });

    // Fallback if load event already fired or is slow
    setTimeout(() => {
      loader.style.opacity = '0';
      loader.style.visibility = 'hidden';
    }, 2500);
  }

  // --- 2. THEME MODE TOGGLER ---
  const themeToggle = document.getElementById('theme-toggle');
  const savedTheme = localStorage.getItem('premium_eshop_theme') || 'dark';
  
  // Set initial theme
  document.documentElement.setAttribute('data-theme', savedTheme);
  updateThemeIcon(savedTheme);

  if (themeToggle) {
    themeToggle.addEventListener('click', () => {
      const currentTheme = document.documentElement.getAttribute('data-theme');
      const nextTheme = currentTheme === 'dark' ? 'light' : 'dark';
      
      document.documentElement.setAttribute('data-theme', nextTheme);
      localStorage.setItem('premium_eshop_theme', nextTheme);
      updateThemeIcon(nextTheme);
      showToast(`Switched to ${nextTheme === 'dark' ? 'Dark Mode' : 'Light Mode'}`, 'info');
    });
  }

  function updateThemeIcon(theme) {
    const icon = themeToggle ? themeToggle.querySelector('i') : null;
    if (icon) {
      if (theme === 'light') {
        icon.className = 'fas fa-moon';
      } else {
        icon.className = 'fas fa-sun';
      }
    }
  }

  // --- 3. CUSTOM CURSOR FOLLOW TRAIL ---
  const cursor = document.getElementById('custom-cursor');
  const follower = document.getElementById('custom-cursor-follower');

  if (cursor && follower) {
    document.addEventListener('mousemove', (e) => {
      cursor.style.left = e.clientX + 'px';
      cursor.style.top = e.clientY + 'px';
      
      // Delay effect for follower
      setTimeout(() => {
        follower.style.left = e.clientX + 'px';
        follower.style.top = e.clientY + 'px';
      }, 50);
    });

    // Scale hover elements
    const hoverElements = document.querySelectorAll('a, button, .product-card, .btn, .social-icon-btn, .product-card-wishlist');
    hoverElements.forEach(el => {
      el.addEventListener('mouseenter', () => {
        cursor.style.transform = 'translate(-50%, -50%) scale(1.8)';
        cursor.style.backgroundColor = 'var(--accent)';
        follower.style.transform = 'translate(-50%, -50%) scale(1.5)';
        follower.style.borderColor = 'var(--accent)';
      });
      el.addEventListener('mouseleave', () => {
        cursor.style.transform = 'translate(-50%, -50%) scale(1)';
        cursor.style.backgroundColor = 'var(--primary)';
        follower.style.transform = 'translate(-50%, -50%) scale(1)';
        follower.style.borderColor = 'var(--primary-glow)';
      });
    });
  }

  // --- 4. STICKY NAVBAR SCROLL EVENT ---
  const navbar = document.querySelector('.navbar-premium');
  if (navbar) {
    window.addEventListener('scroll', () => {
      if (window.scrollY > 50) {
        navbar.classList.add('scrolled');
      } else {
        navbar.classList.remove('scrolled');
      }
    });
  }

  // --- 5. MOBILE HAMBURGER SIDEBAR ---
  const mobileToggle = document.getElementById('mobile-sidebar-toggle');
  const sidebar = document.getElementById('mobile-sidebar');
  const overlay = document.getElementById('mobile-sidebar-overlay');
  const closeSidebarBtn = document.getElementById('mobile-sidebar-close');

  if (mobileToggle && sidebar && overlay) {
    const toggleSidebar = () => {
      sidebar.classList.toggle('active');
      overlay.classList.toggle('active');
    };

    mobileToggle.addEventListener('click', toggleSidebar);
    overlay.addEventListener('click', toggleSidebar);
    if (closeSidebarBtn) {
      closeSidebarBtn.addEventListener('click', toggleSidebar);
    }
  }

  // --- 6. LIVE SEARCH AND POPULAR SUGGESTIONS ---
  const searchInput = document.getElementById('navbar-search-input');
  const searchSuggestions = document.getElementById('search-suggestions');

  if (searchInput && searchSuggestions) {
    searchInput.addEventListener('input', (e) => {
      const query = e.target.value.trim().toLowerCase();
      if (query.length < 2) {
        searchSuggestions.style.display = 'none';
        return;
      }

      // Filter products array from products-data.js
      if (typeof products !== 'undefined') {
        const matches = products.filter(p => 
          p.name.toLowerCase().includes(query) || 
          p.brand.toLowerCase().includes(query) || 
          p.category.toLowerCase().includes(query)
        ).slice(0, 5); // Limit 5

        if (matches.length > 0) {
          let listHTML = '';
          matches.forEach(item => {
            listHTML += `
              <a href="product-details.html?id=${item.id}" class="d-flex align-items-center p-2 border-bottom hover-bg-glass text-white text-decoration-none">
                <img src="${item.image}" alt="${item.name}" style="width: 40px; height: 40px; object-fit: cover; border-radius: 4px;" class="me-2">
                <div>
                  <div class="fw-semibold small">${item.name}</div>
                  <div class="text-muted extra-small">$${item.discountPrice || item.originalPrice}</div>
                </div>
              </a>
            `;
          });
          searchSuggestions.innerHTML = listHTML;
          searchSuggestions.style.display = 'block';
        } else {
          searchSuggestions.innerHTML = `<div class="p-3 text-center text-muted small">No items matched "${e.target.value}"</div>`;
          searchSuggestions.style.display = 'block';
        }
      }
    });

    // Close suggestions on outside click
    document.addEventListener('click', (e) => {
      if (!searchInput.contains(e.target) && !searchSuggestions.contains(e.target)) {
        searchSuggestions.style.display = 'none';
      }
    });

    // Handle enter key triggers redirection to products page with search parameter
    searchInput.addEventListener('keypress', (e) => {
      if (e.key === 'Enter') {
        e.preventDefault();
        window.location.href = `products.html?search=${encodeURIComponent(searchInput.value)}`;
      }
    });
  }

  // --- 7. STATS COUNT-UP ANIMATION ---
  const statsElements = document.querySelectorAll('.counter-value');
  if (statsElements.length > 0) {
    const observer = new IntersectionObserver((entries, obs) => {
      entries.forEach(entry => {
        if (entry.isIntersecting) {
          const el = entry.target;
          const targetVal = parseInt(el.getAttribute('data-target'), 10) || 0;
          animateValue(el, 0, targetVal, 1500); // 1.5 seconds animation
          obs.unobserve(el); // execute once
        }
      });
    }, { threshold: 0.5 });

    statsElements.forEach(el => observer.observe(el));
  }

  function animateValue(obj, start, end, duration) {
    let startTimestamp = null;
    const step = (timestamp) => {
      if (!startTimestamp) startTimestamp = timestamp;
      const progress = Math.min((timestamp - startTimestamp) / duration, 1);
      const current = Math.floor(progress * (end - start) + start);
      
      // Formatting
      if (end >= 1000) {
        obj.innerHTML = (current / 1000).toFixed(1) + 'K+';
      } else {
        obj.innerHTML = current + '+';
      }

      if (progress < 1) {
        window.requestAnimationFrame(step);
      }
    };
    window.requestAnimationFrame(step);
  }

  // --- 8. BACK TO TOP SCROLL SYSTEM ---
  const backToTopBtn = document.getElementById('back-to-top');
  if (backToTopBtn) {
    window.addEventListener('scroll', () => {
      if (window.scrollY > 400) {
        backToTopBtn.classList.add('active');
      } else {
        backToTopBtn.classList.remove('active');
      }
    });

    backToTopBtn.addEventListener('click', () => {
      window.scrollTo({
        top: 0,
        behavior: 'smooth'
      });
    });
  }

  // --- 9. INITIALIZE ANIMATIONS (AOS & GSAP) ---
  if (typeof AOS !== 'undefined') {
    AOS.init({
      duration: 1000,
      once: true,
      easing: 'ease-out-quad',
      delay: 50
    });
  }

  if (typeof gsap !== 'undefined') {
    // Parallax or floating animations
    gsap.from(".hero-content-wrapper", {
      opacity: 0,
      y: 50,
      duration: 1.2,
      ease: "power3.out",
      delay: 0.8
    });
    
    gsap.from(".navbar-brand", {
      opacity: 0,
      x: -50,
      duration: 0.8,
      ease: "power2.out",
      delay: 0.6
    });

    gsap.from(".nav-item-animated", {
      opacity: 0,
      y: -20,
      duration: 0.8,
      stagger: 0.1,
      ease: "power2.out",
      delay: 0.4
    });
  }
});
