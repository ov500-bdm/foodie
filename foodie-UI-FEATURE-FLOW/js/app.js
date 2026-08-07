// ============================================
// FoodieGo App Controller
// ============================================

const App = {
  currentScreen: 'splash',
  previousScreen: null,
  screenHistory: [],
  cart: [],
  isGuest: false,

  init() {
    this.bindNavigation();
    this.bindAllInteractions();
    this.showScreen('splash');
  },

  // Screen Navigation
  showScreen(screenId, addToHistory = true) {
    const screens = document.querySelectorAll('.screen');
    const targetScreen = document.getElementById(screenId);

    if (!targetScreen) return;

    // Never add splash or order-success to history stack
    if (screenId === 'splash' || screenId === 'order-success') {
      addToHistory = false;
    }

    // When navigating from order-success or splash to home, clear history stack
    if ((this.currentScreen === 'order-success' || this.currentScreen === 'splash') && screenId === 'home') {
      this.screenHistory = [];
    }

    if (addToHistory && this.currentScreen && this.currentScreen !== screenId) {
      if (this.currentScreen !== 'splash' && this.currentScreen !== 'order-success') {
        this.screenHistory.push(this.currentScreen);
      }
    }

    screens.forEach(s => {
      s.classList.remove('active');
      s.classList.remove('screen-enter');
      s.classList.remove('screen-enter-back');
    });

    targetScreen.classList.add('active');
    targetScreen.classList.add('screen-enter');
    this.previousScreen = this.currentScreen;
    this.currentScreen = screenId;

    // Update bottom nav
    this.updateBottomNav(screenId);

    // Scroll to top
    const content = targetScreen.querySelector('.screen-content');
    if (content) content.scrollTop = 0;
  },

  goBack() {
    // Filter out order-success or splash if any remained
    this.screenHistory = this.screenHistory.filter(s => s !== 'order-success' && s !== 'splash');

    if (this.screenHistory.length > 0) {
      const prevScreen = this.screenHistory.pop();
      const screens = document.querySelectorAll('.screen');
      const targetScreen = document.getElementById(prevScreen);

      if (!targetScreen) {
        this.showScreen('home', false);
        return;
      }

      screens.forEach(s => {
        s.classList.remove('active');
        s.classList.remove('screen-enter');
        s.classList.remove('screen-enter-back');
      });

      targetScreen.classList.add('active');
      targetScreen.classList.add('screen-enter-back');
      this.currentScreen = prevScreen;
      this.updateBottomNav(prevScreen);
    } else {
      // Fallback to home if no history
      this.showScreen('home', false);
    }
  },

  updateBottomNav(screenId) {
    const navMap = {
      'home': 'nav-home',
      'search': 'nav-search',
      'cart': 'nav-cart',
      'orders': 'nav-orders',
      'profile': 'nav-profile'
    };

    document.querySelectorAll('.bottom-nav-item').forEach(item => {
      item.classList.remove('active');
    });

    const navId = navMap[screenId];
    if (navId) {
      const navItem = document.getElementById(navId);
      if (navItem) navItem.classList.add('active');
    }
  },

  bindNavigation() {
    // All clickable navigation elements
    document.addEventListener('click', (e) => {
      const target = e.target.closest('[data-navigate]');
      if (target) {
        e.preventDefault();
        const screen = target.dataset.navigate;
        this.showScreen(screen);
      }

      const backBtn = e.target.closest('[data-back]');
      if (backBtn) {
        e.preventDefault();
        this.goBack();
      }
    });
  },

  bindAllInteractions() {
    // Toggle favorites
    document.addEventListener('click', (e) => {
      const favBtn = e.target.closest('.restaurant-card-favorite');
      if (favBtn) {
        e.stopPropagation();
        favBtn.classList.toggle('active');
        const svg = favBtn.querySelector('svg');
        if (favBtn.classList.contains('active')) {
          favBtn.innerHTML = Icons.heartFilled;
          favBtn.classList.add('heartbeat');
          setTimeout(() => favBtn.classList.remove('heartbeat'), 400);
        } else {
          favBtn.innerHTML = Icons.heart;
        }
      }
    });

    // Toggle switches
    document.addEventListener('click', (e) => {
      const toggle = e.target.closest('.toggle');
      if (toggle) {
        toggle.classList.toggle('active');
      }
    });

    // Filter toggles
    document.addEventListener('click', (e) => {
      const filterToggle = e.target.closest('.filter-toggle');
      if (filterToggle) {
        filterToggle.classList.toggle('active');
      }
    });

    // Quantity steppers
    document.addEventListener('click', (e) => {
      const stepperBtn = e.target.closest('.quantity-stepper button');
      if (stepperBtn) {
        e.stopPropagation();
        const stepper = stepperBtn.closest('.quantity-stepper');
        const qtyEl = stepper.querySelector('.qty');
        let qty = parseInt(qtyEl.textContent);

        if (stepperBtn.classList.contains('qty-minus')) {
          qty = Math.max(1, qty - 1);
        } else if (stepperBtn.classList.contains('qty-plus')) {
          qty = Math.min(10, qty + 1);
        }

        qtyEl.textContent = qty;
        qtyEl.classList.add('count-up');
        setTimeout(() => qtyEl.classList.remove('count-up'), 300);
      }
    });

    // Add to cart buttons
    document.addEventListener('click', (e) => {
      const addBtn = e.target.closest('.add-btn:not(.disabled)');
      if (addBtn) {
        e.stopPropagation();
        addBtn.innerHTML = `<span style="display:flex;align-items:center;gap:4px;">${Icons.check} Added</span>`;
        addBtn.style.background = 'var(--color-success-bg)';
        addBtn.style.color = 'var(--color-success)';
        addBtn.style.borderColor = 'var(--color-success)';

        // Update cart badge
        const badge = document.querySelector('#nav-cart .bottom-nav-badge');
        if (badge) {
          let count = parseInt(badge.textContent) || 0;
          badge.textContent = count + 1;
          badge.style.display = 'flex';
        }

        setTimeout(() => {
          addBtn.innerHTML = 'ADD';
          addBtn.style.background = '';
          addBtn.style.color = '';
          addBtn.style.borderColor = '';
        }, 1500);
      }
    });

    // Tab switching
    document.addEventListener('click', (e) => {
      const tabItem = e.target.closest('.tab-item');
      if (tabItem) {
        const tabBar = tabItem.closest('.tab-bar');
        tabBar.querySelectorAll('.tab-item').forEach(t => t.classList.remove('active'));
        tabItem.classList.add('active');
      }
    });

    // Chip selection
    document.addEventListener('click', (e) => {
      const chip = e.target.closest('.chip');
      if (chip) {
        const parent = chip.closest('.chips-scroll, .filter-chips');
        if (parent) {
          parent.querySelectorAll('.chip').forEach(c => c.classList.remove('active'));
          chip.classList.add('active');
        }
      }
    });

    // Review stars
    document.addEventListener('click', (e) => {
      const star = e.target.closest('.review-star');
      if (star) {
        const stars = star.closest('.review-stars').querySelectorAll('.review-star');
        const index = Array.from(stars).indexOf(star);
        const labels = ['', 'Poor', 'Fair', 'Good', 'Great', 'Excellent'];
        const labelEl = star.closest('.review-rating-section').querySelector('.review-label');

        stars.forEach((s, i) => {
          if (i <= index) {
            s.classList.add('active');
            s.innerHTML = Icons.starFilled;
          } else {
            s.classList.remove('active');
            s.innerHTML = Icons.star;
          }
        });

        if (labelEl) labelEl.textContent = labels[index + 1];
      }
    });

    // Radio options
    document.addEventListener('click', (e) => {
      const radioOption = e.target.closest('.radio-option');
      if (radioOption) {
        const group = radioOption.closest('.payment-options, .address-options');
        if (group) {
          group.querySelectorAll('.radio-option').forEach(r => r.classList.remove('selected'));
          radioOption.classList.add('selected');
        }
      }
    });

    // Coupon apply
    document.addEventListener('click', (e) => {
      const applyBtn = e.target.closest('.coupon-apply-btn');
      if (applyBtn) {
        const couponField = applyBtn.closest('.cart-coupon-section');
        const input = couponField.querySelector('input');
        const statusEl = couponField.querySelector('.coupon-status');
        const code = input.value.trim().toUpperCase();

        if (code === 'WELCOME50') {
          statusEl.className = 'coupon-status coupon-success';
          statusEl.innerHTML = `${Icons.checkCircle} <span>₹50 off applied! You saved ₹50</span>`;
        } else if (code === 'EXPIRED10') {
          statusEl.className = 'coupon-status coupon-error';
          statusEl.innerHTML = `${Icons.alertCircle} <span>This coupon has expired</span>`;
        } else if (code !== '') {
          statusEl.className = 'coupon-status coupon-error';
          statusEl.innerHTML = `${Icons.alertCircle} <span>Invalid coupon code</span>`;
        }
      }
    });

    // Show/hide modals
    document.addEventListener('click', (e) => {
      const modalTrigger = e.target.closest('[data-modal]');
      if (modalTrigger) {
        const modalId = modalTrigger.dataset.modal;
        const modal = document.getElementById(modalId);
        if (modal) modal.classList.add('active');
      }

      const modalClose = e.target.closest('[data-close-modal]');
      if (modalClose) {
        const modal = modalClose.closest('.modal-overlay');
        if (modal) modal.classList.remove('active');
      }

      // Close modal on overlay click
      if (e.target.classList.contains('modal-overlay')) {
        e.target.classList.remove('active');
      }
    });

    // Simulate loading states
    document.addEventListener('click', (e) => {
      const loadingBtn = e.target.closest('[data-loading]');
      if (loadingBtn) {
        const targetScreen = loadingBtn.dataset.loading;
        const originalText = loadingBtn.getAttribute('data-original-text') || loadingBtn.innerHTML;
        loadingBtn.setAttribute('data-original-text', originalText);

        loadingBtn.classList.add('btn-loading');
        loadingBtn.innerHTML = `<span class="btn-text" style="visibility:hidden">${loadingBtn.textContent}</span><div class="spinner"></div>`;

        setTimeout(() => {
          loadingBtn.classList.remove('btn-loading');
          loadingBtn.innerHTML = originalText;
          if (targetScreen) this.showScreen(targetScreen);
        }, 1200);
      }
    });

    // Show toast
    document.addEventListener('click', (e) => {
      const toastTrigger = e.target.closest('[data-toast]');
      if (toastTrigger) {
        const message = toastTrigger.dataset.toast;
        this.showToast(message, 'success');
        setTimeout(() => this.goBack(), 1500);
      }
    });

    // Logout handler
    document.addEventListener('click', (e) => {
      const logoutBtn = e.target.closest('.logout-btn');
      if (logoutBtn) {
        this.isGuest = true;
        this.screenHistory = [];
        this.showToast('Logged out successfully', 'success');
        setTimeout(() => this.showScreen('login', false), 800);
      }
    });

    // Live Search Functionality
    const searchInput = document.getElementById('search-input');
    const searchResults = document.getElementById('search-results');
    const searchEmptyState = document.getElementById('search-empty-state');
    const searchDefaultContent = document.getElementById('search-default-content');

    const performSearch = (query) => {
      const q = query.trim().toLowerCase();
      if (!q) {
        if (searchResults) searchResults.style.display = 'none';
        if (searchEmptyState) searchEmptyState.style.display = 'none';
        if (searchDefaultContent) searchDefaultContent.style.display = 'block';
        return;
      }

      if (searchDefaultContent) searchDefaultContent.style.display = 'none';

      // Search in restaurants and dishes
      const matchedRestaurants = MOCK_DATA.restaurants.filter(r => 
        r.name.toLowerCase().includes(q) || r.cuisine.toLowerCase().includes(q)
      );

      const matchedDishes = MOCK_DATA.dishes.filter(d => 
        d.name.toLowerCase().includes(q) || d.category.toLowerCase().includes(q) || d.description.toLowerCase().includes(q)
      );

      if (matchedRestaurants.length === 0 && matchedDishes.length === 0) {
        if (searchResults) searchResults.style.display = 'none';
        if (searchEmptyState) searchEmptyState.style.display = 'flex';
      } else {
        if (searchEmptyState) searchEmptyState.style.display = 'none';
        if (searchResults) {
          searchResults.style.display = 'block';
          let html = '';

          if (matchedRestaurants.length > 0) {
            html += `<h4 class="title-sm" style="margin-bottom:12px;">Restaurants (${matchedRestaurants.length})</h4><div class="listing-grid" style="padding:0;margin-bottom:20px;">`;
            matchedRestaurants.forEach(r => {
              html += `
                <div class="restaurant-card" data-navigate="restaurant-details">
                  <div class="restaurant-card-image" style="height:120px;">
                    <div style="width:100%;height:100%;background:${r.gradient};display:flex;align-items:center;justify-content:center;font-size:40px;">🍛</div>
                  </div>
                  <div class="restaurant-card-info" style="padding:10px 12px;">
                    <h4 class="restaurant-card-name">${r.name}</h4>
                    <p class="restaurant-card-cuisine">${r.cuisine}</p>
                    <div class="restaurant-card-meta"><span class="rating">★ ${r.rating}</span><span class="dot"></span><span>${r.deliveryTime}</span></div>
                  </div>
                </div>`;
            });
            html += '</div>';
          }

          if (matchedDishes.length > 0) {
            html += `<h4 class="title-sm" style="margin-bottom:12px;">Dishes (${matchedDishes.length})</h4>`;
            matchedDishes.forEach(d => {
              html += `
                <div class="food-card-horizontal" data-navigate="food-details" style="background:var(--color-surface);border-radius:12px;margin-bottom:10px;padding:12px;">
                  <div class="food-card-info">
                    <div class="food-card-name"><span class="${d.isVeg ? 'veg-indicator' : 'nonveg-indicator'}"></span>${d.name}</div>
                    <p class="food-card-desc">${d.restaurant}</p>
                    <span class="food-card-price">₹${d.price}</span>
                  </div>
                  <div class="food-card-image" style="position:relative;">
                    <div style="width:100%;height:100%;background:${d.gradient};display:flex;align-items:center;justify-content:center;font-size:32px;border-radius:12px;">🍱</div>
                    <button class="add-btn" style="position:absolute;bottom:-8px;left:50%;transform:translateX(-50%);min-width:70px;">ADD</button>
                  </div>
                </div>`;
            });
          }

          searchResults.innerHTML = html;
        }
      }
    };

    if (searchInput) {
      searchInput.addEventListener('input', (e) => performSearch(e.target.value));
    }

    // Recent & Trending search click handler
    document.addEventListener('click', (e) => {
      const recentItem = e.target.closest('.recent-search-item');
      const trendingChip = e.target.closest('#search .trending-grid .chip');
      
      if (recentItem) {
        const text = recentItem.textContent.trim();
        if (searchInput) {
          searchInput.value = text;
          performSearch(text);
        }
      } else if (trendingChip) {
        const text = trendingChip.textContent.trim();
        if (searchInput) {
          searchInput.value = text;
          performSearch(text);
        }
      }
    });

    // Show skeleton loading demo
    document.addEventListener('click', (e) => {
      const skeletonToggle = e.target.closest('[data-toggle-skeleton]');
      if (skeletonToggle) {
        const target = skeletonToggle.dataset.toggleSkeleton;
        const skeletonEl = document.getElementById(target);
        const contentEl = document.getElementById(target.replace('skeleton', 'content'));
        if (skeletonEl && contentEl) {
          skeletonEl.style.display = skeletonEl.style.display === 'none' ? 'block' : 'none';
          contentEl.style.display = contentEl.style.display === 'none' ? 'block' : 'none';
        }
      }
    });
  },

  showToast(message, type = 'success') {
    const existing = document.querySelector('.toast');
    if (existing) existing.remove();

    const toast = document.createElement('div');
    toast.className = `toast toast-${type}`;
    toast.innerHTML = `${type === 'success' ? Icons.checkCircle : Icons.alertCircle} ${message}`;

    document.querySelector('.mobile-frame').appendChild(toast);

    setTimeout(() => {
      toast.style.opacity = '0';
      toast.style.transition = 'opacity 0.3s';
      setTimeout(() => toast.remove(), 300);
    }, 2500);
  }
};

// SVG Icons
const Icons = {
  home: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M3 9l9-7 9 7v11a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2z"/><polyline points="9 22 9 12 15 12 15 22"/></svg>',
  search: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><circle cx="11" cy="11" r="8"/><line x1="21" y1="21" x2="16.65" y2="16.65"/></svg>',
  cart: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><circle cx="9" cy="21" r="1"/><circle cx="20" cy="21" r="1"/><path d="M1 1h4l2.68 13.39a2 2 0 0 0 2 1.61h9.72a2 2 0 0 0 2-1.61L23 6H6"/></svg>',
  orders: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M14 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8z"/><polyline points="14 2 14 8 20 8"/><line x1="16" y1="13" x2="8" y2="13"/><line x1="16" y1="17" x2="8" y2="17"/><polyline points="10 9 9 9 8 9"/></svg>',
  user: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M20 21v-2a4 4 0 0 0-4-4H8a4 4 0 0 0-4 4v2"/><circle cx="12" cy="7" r="4"/></svg>',
  back: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><polyline points="15 18 9 12 15 6"/></svg>',
  heart: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M20.84 4.61a5.5 5.5 0 0 0-7.78 0L12 5.67l-1.06-1.06a5.5 5.5 0 0 0-7.78 7.78l1.06 1.06L12 21.23l7.78-7.78 1.06-1.06a5.5 5.5 0 0 0 0-7.78z"/></svg>',
  heartFilled: '<svg viewBox="0 0 24 24" fill="#FF5A3C" stroke="#FF5A3C" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M20.84 4.61a5.5 5.5 0 0 0-7.78 0L12 5.67l-1.06-1.06a5.5 5.5 0 0 0-7.78 7.78l1.06 1.06L12 21.23l7.78-7.78 1.06-1.06a5.5 5.5 0 0 0 0-7.78z"/></svg>',
  star: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><polygon points="12 2 15.09 8.26 22 9.27 17 14.14 18.18 21.02 12 17.77 5.82 21.02 7 14.14 2 9.27 8.91 8.26 12 2"/></svg>',
  starFilled: '<svg viewBox="0 0 24 24" fill="#FFC107" stroke="#FFC107" stroke-width="2"><polygon points="12 2 15.09 8.26 22 9.27 17 14.14 18.18 21.02 12 17.77 5.82 21.02 7 14.14 2 9.27 8.91 8.26 12 2"/></svg>',
  clock: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><circle cx="12" cy="12" r="10"/><polyline points="12 6 12 12 16 14"/></svg>',
  mapPin: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M21 10c0 7-9 13-9 13s-9-6-9-13a9 9 0 0 1 18 0z"/><circle cx="12" cy="10" r="3"/></svg>',
  bell: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M18 8A6 6 0 0 0 6 8c0 7-3 9-3 9h18s-3-2-3-9"/><path d="M13.73 21a2 2 0 0 1-3.46 0"/></svg>',
  check: '<svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="3" stroke-linecap="round" stroke-linejoin="round"><polyline points="20 6 9 17 4 12"/></svg>',
  checkCircle: '<svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M22 11.08V12a10 10 0 1 1-5.93-9.14"/><polyline points="22 4 12 14.01 9 11.01"/></svg>',
  alertCircle: '<svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><circle cx="12" cy="12" r="10"/><line x1="12" y1="8" x2="12" y2="12"/><line x1="12" y1="16" x2="12.01" y2="16"/></svg>',
  share: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><circle cx="18" cy="5" r="3"/><circle cx="6" cy="12" r="3"/><circle cx="18" cy="19" r="3"/><line x1="8.59" y1="13.51" x2="15.42" y2="17.49"/><line x1="15.41" y1="6.51" x2="8.59" y2="10.49"/></svg>',
  plus: '<svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.5" stroke-linecap="round"><line x1="12" y1="5" x2="12" y2="19"/><line x1="5" y1="12" x2="19" y2="12"/></svg>',
  camera: '<svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M23 19a2 2 0 0 1-2 2H3a2 2 0 0 1-2-2V8a2 2 0 0 1 2-2h4l2-3h6l2 3h4a2 2 0 0 1 2 2z"/><circle cx="12" cy="13" r="4"/></svg>',
  chevronRight: '<svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><polyline points="9 18 15 12 9 6"/></svg>',
  filter: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><polygon points="22 3 2 3 10 12.46 10 19 14 21 14 12.46 22 3"/></svg>',
  x: '<svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><line x1="18" y1="6" x2="6" y2="18"/><line x1="6" y1="6" x2="18" y2="18"/></svg>',
  google: '<svg width="20" height="20" viewBox="0 0 24 24"><path d="M22.56 12.25c0-.78-.07-1.53-.2-2.25H12v4.26h5.92a5.06 5.06 0 0 1-2.2 3.32v2.77h3.57c2.08-1.92 3.28-4.74 3.28-8.1z" fill="#4285F4"/><path d="M12 23c2.97 0 5.46-.98 7.28-2.66l-3.57-2.77c-.98.66-2.23 1.06-3.71 1.06-2.86 0-5.29-1.93-6.16-4.53H2.18v2.84C3.99 20.53 7.7 23 12 23z" fill="#34A853"/><path d="M5.84 14.09c-.22-.66-.35-1.36-.35-2.09s.13-1.43.35-2.09V7.07H2.18C1.43 8.55 1 10.22 1 12s.43 3.45 1.18 4.93l2.85-2.22.81-.62z" fill="#FBBC05"/><path d="M12 5.38c1.62 0 3.06.56 4.21 1.64l3.15-3.15C17.45 2.09 14.97 1 12 1 7.7 1 3.99 3.47 2.18 7.07l3.66 2.84c.87-2.6 3.3-4.53 6.16-4.53z" fill="#EA4335"/></svg>',
  truck: '<svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><rect x="1" y="3" width="15" height="13"/><polygon points="16 8 20 8 23 11 23 16 16 16 16 8"/><circle cx="5.5" cy="18.5" r="2.5"/><circle cx="18.5" cy="18.5" r="2.5"/></svg>',
  phone: '<svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M22 16.92v3a2 2 0 0 1-2.18 2 19.79 19.79 0 0 1-8.63-3.07 19.5 19.5 0 0 1-6-6 19.79 19.79 0 0 1-3.07-8.67A2 2 0 0 1 4.11 2h3a2 2 0 0 1 2 1.72c.127.96.361 1.903.7 2.81a2 2 0 0 1-.45 2.11L8.09 9.91a16 16 0 0 0 6 6l1.27-1.27a2 2 0 0 1 2.11-.45c.907.339 1.85.573 2.81.7A2 2 0 0 1 22 16.92z"/></svg>',
  settings: '<svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><circle cx="12" cy="12" r="3"/><path d="M19.4 15a1.65 1.65 0 0 0 .33 1.82l.06.06a2 2 0 0 1 0 2.83 2 2 0 0 1-2.83 0l-.06-.06a1.65 1.65 0 0 0-1.82-.33 1.65 1.65 0 0 0-1 1.51V21a2 2 0 0 1-2 2 2 2 0 0 1-2-2v-.09A1.65 1.65 0 0 0 9 19.4a1.65 1.65 0 0 0-1.82.33l-.06.06a2 2 0 0 1-2.83 0 2 2 0 0 1 0-2.83l.06-.06A1.65 1.65 0 0 0 4.68 15a1.65 1.65 0 0 0-1.51-1H3a2 2 0 0 1-2-2 2 2 0 0 1 2-2h.09A1.65 1.65 0 0 0 4.6 9a1.65 1.65 0 0 0-.33-1.82l-.06-.06a2 2 0 0 1 0-2.83 2 2 0 0 1 2.83 0l.06.06A1.65 1.65 0 0 0 9 4.68a1.65 1.65 0 0 0 1-1.51V3a2 2 0 0 1 2-2 2 2 0 0 1 2 2v.09a1.65 1.65 0 0 0 1 1.51 1.65 1.65 0 0 0 1.82-.33l.06-.06a2 2 0 0 1 2.83 0 2 2 0 0 1 0 2.83l-.06.06A1.65 1.65 0 0 0 19.4 9a1.65 1.65 0 0 0 1.51 1H21a2 2 0 0 1 2 2 2 2 0 0 1-2 2h-.09a1.65 1.65 0 0 0-1.51 1z"/></svg>',
  helpCircle: '<svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><circle cx="12" cy="12" r="10"/><path d="M9.09 9a3 3 0 0 1 5.83 1c0 2-3 3-3 3"/><line x1="12" y1="17" x2="12.01" y2="17"/></svg>',
  shield: '<svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z"/></svg>',
  logOut: '<svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M9 21H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h4"/><polyline points="16 17 21 12 16 7"/><line x1="21" y1="12" x2="9" y2="12"/></svg>',
  creditCard: '<svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><rect x="1" y="4" width="22" height="16" rx="2" ry="2"/><line x1="1" y1="10" x2="23" y2="10"/></svg>',
  tag: '<svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M20.59 13.41l-7.17 7.17a2 2 0 0 1-2.83 0L2 12V2h10l8.59 8.59a2 2 0 0 1 0 2.82z"/><line x1="7" y1="7" x2="7.01" y2="7"/></svg>',
  repeat: '<svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><polyline points="17 1 21 5 17 9"/><path d="M3 11V9a4 4 0 0 1 4-4h14"/><polyline points="7 23 3 19 7 15"/><path d="M21 13v2a4 4 0 0 1-4 4H3"/></svg>'
};

// Initialize on DOM ready
document.addEventListener('DOMContentLoaded', () => App.init());
