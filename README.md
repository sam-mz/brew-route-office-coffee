# Brew Route Office Coffee

<!DOCTYPE html>
<html lang="en">
<head>
  <meta charset="UTF-8">
  <meta name="viewport" content="width=device-width, initial-scale=1.0, maximum-scale=1.0, user-scalable=yes">
  <title>Brew & Co · Office Coffee Delivery</title>
  <!-- Font & Icons -->
  <link rel="preconnect" href="https://fonts.googleapis.com">
  <link rel="preconnect" href="https://fonts.gstatic.com" crossorigin>
  <link href="https://fonts.googleapis.com/css2?family=Inter:opsz,wght@14..32,400;14..32,500;14..32,600;14..32,700&display=swap" rel="stylesheet">
  <link rel="stylesheet" href="https://cdnjs.cloudflare.com/ajax/libs/font-awesome/6.0.0-beta3/css/all.min.css">
  <style>
    * {
      margin: 0;
      padding: 0;
      box-sizing: border-box;
    }

    :root {
      --brown: #5C3A21;
      --cream: #FFF8EE;
      --orange: #E98A3A;
      --dark: #252525;
      --green: #3E8E5B;
      --light-gray: #F3F3F3;
      --white: #FFFFFF;
      --shadow: 0 8px 20px rgba(0,0,0,0.04), 0 2px 6px rgba(0,0,0,0.02);
      --radius: 20px;
      --radius-sm: 12px;
      --card-padding: 1.25rem;
    }

    body {
      font-family: 'Inter', sans-serif;
      background-color: var(--cream);
      color: var(--dark);
      line-height: 1.5;
      -webkit-font-smoothing: antialiased;
    }

    .app-wrapper {
      max-width: 1440px;
      margin: 0 auto;
      background: var(--cream);
      min-height: 100vh;
      display: flex;
      flex-direction: column;
      position: relative;
      box-shadow: 0 0 40px rgba(0,0,0,0.02);
    }

    /* Typography & utilities */
    h1, h2, h3, h4 {
      font-weight: 600;
      letter-spacing: -0.02em;
      color: var(--dark);
    }

    h1 { font-size: 2.5rem; line-height: 1.2; }
    h2 { font-size: 1.8rem; }
    h3 { font-size: 1.3rem; }
    p { color: #4a4a4a; }

    .container {
      width: 100%;
      padding: 0 1.5rem;
      max-width: 1280px;
      margin: 0 auto;
    }

    .btn {
      display: inline-flex;
      align-items: center;
      justify-content: center;
      gap: 0.5rem;
      padding: 0.85rem 1.8rem;
      border-radius: 40px;
      font-weight: 600;
      font-size: 0.95rem;
      border: none;
      background: transparent;
      cursor: pointer;
      transition: all 0.15s ease;
      text-decoration: none;
      color: var(--dark);
      background: white;
      box-shadow: var(--shadow);
    }

    .btn-primary {
      background: var(--brown);
      color: white;
      box-shadow: 0 6px 14px rgba(92, 58, 33, 0.2);
    }

    .btn-primary:hover {
      background: #4a2e1a;
      transform: translateY(-1px);
    }

    .btn-secondary {
      background: white;
      border: 1px solid rgba(92,58,33,0.1);
      color: var(--brown);
    }

    .btn-secondary:hover {
      background: #fefaf5;
      border-color: var(--brown);
    }

    .btn-orange {
      background: var(--orange);
      color: white;
      box-shadow: 0 6px 14px rgba(233, 138, 58, 0.2);
    }

    .btn-orange:hover {
      background: #d97c2e;
      transform: translateY(-1px);
    }

    .btn-small {
      padding: 0.5rem 1rem;
      font-size: 0.85rem;
    }

    .card {
      background: white;
      border-radius: var(--radius);
      box-shadow: var(--shadow);
      padding: var(--card-padding);
    }

    .badge {
      font-size: 0.7rem;
      font-weight: 600;
      padding: 0.2rem 0.6rem;
      border-radius: 20px;
      background: #f0e7de;
      color: var(--brown);
      text-transform: uppercase;
      letter-spacing: 0.02em;
    }

    /* Header / Navigation */
    .top-nav {
      display: flex;
      align-items: center;
      justify-content: space-between;
      padding: 1.2rem 0;
      background: var(--cream);
      border-bottom: 1px solid rgba(92,58,33,0.08);
    }

    .logo {
      display: flex;
      align-items: center;
      gap: 0.4rem;
      font-weight: 700;
      font-size: 1.5rem;
      color: var(--brown);
      letter-spacing: -0.03em;
    }

    .logo i {
      color: var(--orange);
      font-size: 1.8rem;
    }

    .nav-links {
      display: none;
      align-items: center;
      gap: 2rem;
    }

    .nav-links a {
      text-decoration: none;
      color: var(--dark);
      font-weight: 500;
      font-size: 0.95rem;
    }

    .nav-links a:hover {
      color: var(--orange);
    }

    .nav-actions {
      display: flex;
      align-items: center;
      gap: 1rem;
    }

    .menu-toggle {
      display: block;
      background: none;
      border: none;
      font-size: 1.5rem;
      color: var(--brown);
      cursor: pointer;
    }

    .mobile-menu {
      display: none;
      flex-direction: column;
      gap: 0.8rem;
      padding: 1rem 1.5rem 1.5rem;
      background: white;
      border-bottom: 1px solid rgba(0,0,0,0.05);
    }

    .mobile-menu.open {
      display: flex;
    }

    .mobile-menu a {
      text-decoration: none;
      color: var(--dark);
      font-weight: 500;
      padding: 0.4rem 0;
    }

    .location-badge {
      display: inline-flex;
      align-items: center;
      gap: 0.4rem;
      background: white;
      padding: 0.5rem 1rem;
      border-radius: 40px;
      font-size: 0.85rem;
      box-shadow: var(--shadow);
      white-space: nowrap;
    }

    .location-badge i {
      color: var(--orange);
    }

    /* Main content */
    .main-content {
      flex: 1;
      padding: 2rem 0 4rem;
    }

    /* Hero section */
    .hero {
      display: flex;
      flex-direction: column;
      gap: 2rem;
      margin: 2rem 0 3rem;
    }

    .hero-content {
      flex: 1;
    }

    .hero h1 {
      font-size: 2.2rem;
      line-height: 1.2;
      margin-bottom: 1rem;
      color: var(--brown);
    }

    .hero p {
      font-size: 1.05rem;
      margin-bottom: 2rem;
      max-width: 500px;
    }

    .hero-actions {
      display: flex;
      flex-wrap: wrap;
      gap: 1rem;
    }

    .hero-image {
      background: #e9ddd0;
      border-radius: 32px;
      height: 280px;
      display: flex;
      align-items: center;
      justify-content: center;
      color: #b59b84;
      font-weight: 500;
      background-image: url('data:image/svg+xml;utf8,<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 200 200"><circle cx="100" cy="100" r="60" fill="%23d4c0ae"/><circle cx="80" cy="80" r="30" fill="%23b59b84"/><circle cx="130" cy="120" r="25" fill="%23b59b84"/></svg>');
      background-size: cover;
      background-position: center;
      background-blend-mode: overlay;
      box-shadow: var(--shadow);
    }

    /* Section spacing */
    .section {
      margin: 3.5rem 0;
    }

    .section-header {
      display: flex;
      justify-content: space-between;
      align-items: center;
      margin-bottom: 1.5rem;
    }

    .section-header h2 {
      font-size: 1.5rem;
      color: var(--brown);
    }

    .section-header a {
      color: var(--orange);
      font-weight: 500;
      text-decoration: none;
      font-size: 0.95rem;
    }

    /* Category chips */
    .category-scroll {
      display: flex;
      gap: 0.75rem;
      overflow-x: auto;
      padding-bottom: 0.5rem;
    }

    .category-chip {
      background: white;
      padding: 0.6rem 1.2rem;
      border-radius: 40px;
      font-size: 0.85rem;
      font-weight: 500;
      color: var(--brown);
      box-shadow: var(--shadow);
      white-space: nowrap;
      cursor: pointer;
      transition: all 0.1s;
    }

    .category-chip:hover {
      background: var(--brown);
      color: white;
    }

    /* Product grid */
    .product-grid {
      display: grid;
      grid-template-columns: repeat(auto-fill, minmax(180px, 1fr));
      gap: 1rem;
    }

    .product-card {
      background: white;
      border-radius: 24px;
      padding: 1rem;
      box-shadow: var(--shadow);
      transition: transform 0.1s;
      display: flex;
      flex-direction: column;
    }

    .product-card:hover {
      transform: translateY(-3px);
    }

    .product-image {
      background: #f5ede4;
      border-radius: 16px;
      height: 120px;
      margin-bottom: 0.75rem;
      display: flex;
      align-items: center;
      justify-content: center;
      color: #b59b84;
      font-size: 2rem;
    }

    .product-name {
      font-weight: 600;
      font-size: 1rem;
      margin-bottom: 0.15rem;
    }

    .product-desc {
      font-size: 0.75rem;
      color: #777;
      margin-bottom: 0.5rem;
    }

    .product-price {
      font-weight: 700;
      color: var(--brown);
      font-size: 1.1rem;
    }

    .product-footer {
      display: flex;
      justify-content: space-between;
      align-items: center;
      margin-top: 0.5rem;
    }

    .rating {
      font-size: 0.75rem;
      color: #f5a623;
    }

    .add-btn {
      background: var(--orange);
      border: none;
      border-radius: 50%;
      width: 32px;
      height: 32px;
      color: white;
      font-weight: 600;
      cursor: pointer;
    }

    /* Office party package cards */
    .package-grid {
      display: grid;
      grid-template-columns: repeat(auto-fit, minmax(200px, 1fr));
      gap: 1.2rem;
    }

    .package-card {
      background: white;
      border-radius: 24px;
      padding: 1.5rem;
      box-shadow: var(--shadow);
      display: flex;
      flex-direction: column;
      justify-content: space-between;
    }

    .package-title {
      font-weight: 700;
      font-size: 1.2rem;
      color: var(--brown);
      margin-bottom: 0.5rem;
    }

    .package-price {
      font-weight: 700;
      color: var(--orange);
      margin: 0.8rem 0;
      font-size: 1.3rem;
    }

    /* How it works */
    .steps {
      display: grid;
      grid-template-columns: repeat(auto-fit, minmax(140px, 1fr));
      gap: 1.5rem;
      margin-top: 1.5rem;
    }

    .step {
      text-align: center;
    }

    .step-icon {
      background: var(--brown);
      color: white;
      width: 48px;
      height: 48px;
      border-radius: 50%;
      display: flex;
      align-items: center;
      justify-content: center;
      margin: 0 auto 0.8rem;
    }

    /* Reviews */
    .review-grid {
      display: grid;
      grid-template-columns: repeat(auto-fit, minmax(200px, 1fr));
      gap: 1rem;
    }

    .review-card {
      background: white;
      padding: 1.2rem;
      border-radius: 20px;
      box-shadow: var(--shadow);
    }

    /* Footer */
    .footer {
      background: var(--brown);
      color: #f0e7de;
      padding: 2.5rem 0;
      border-radius: 32px 32px 0 0;
      margin-top: 3rem;
    }

    .footer-grid {
      display: grid;
      grid-template-columns: repeat(auto-fit, minmax(200px, 1fr));
      gap: 2rem;
    }

    .footer h4 {
      color: white;
      margin-bottom: 1rem;
      font-weight: 600;
    }

    .footer a {
      color: #f0e7de;
      text-decoration: none;
      display: block;
      margin-bottom: 0.5rem;
    }

    .social-icons i {
      margin-right: 0.8rem;
      font-size: 1.2rem;
      color: white;
    }

    /* Bottom navigation (mobile) */
    .bottom-nav {
      display: flex;
      justify-content: space-around;
      align-items: center;
      background: white;
      padding: 0.8rem 1rem;
      border-top: 1px solid rgba(0,0,0,0.05);
      box-shadow: 0 -4px 12px rgba(0,0,0,0.02);
    }

    .bottom-nav a {
      display: flex;
      flex-direction: column;
      align-items: center;
      text-decoration: none;
      color: #999;
      font-size: 0.7rem;
      gap: 0.2rem;
    }

    .bottom-nav a.active {
      color: var(--orange);
    }

    .bottom-nav i {
      font-size: 1.3rem;
    }

    /* Desktop adjustments */
    @media (min-width: 768px) {
      .nav-links {
        display: flex;
      }
      .menu-toggle {
        display: none;
      }
      .mobile-menu {
        display: none !important;
      }
      .hero {
        flex-direction: row;
        align-items: center;
      }
      .hero-image {
        height: 320px;
        flex: 0.8;
      }
      h1 {
        font-size: 3rem;
      }
      .bottom-nav {
        display: none;
      }
      .product-grid {
        grid-template-columns: repeat(auto-fill, minmax(220px, 1fr));
      }
    }

    @media (max-width: 767px) {
      .bottom-nav {
        display: flex;
      }
      .main-content {
        padding-bottom: 5rem;
      }
      .top-nav .nav-actions .btn {
        display: none;
      }
      .location-badge {
        font-size: 0.75rem;
        padding: 0.4rem 0.8rem;
      }
    }

    /* Additional screens (simulated via JS) – we'll use a single-page approach with sections */
    .screen {
      display: none;
    }

    .screen.active {
      display: block;
    }

    /* Cart / checkout styles */
    .checkout-grid {
      display: grid;
      grid-template-columns: 1fr;
      gap: 1.5rem;
    }

    @media (min-width: 768px) {
      .checkout-grid {
        grid-template-columns: 1fr 0.8fr;
      }
    }

    .form-group {
      margin-bottom: 1rem;
    }

    .form-group label {
      display: block;
      font-size: 0.8rem;
      font-weight: 500;
      margin-bottom: 0.2rem;
      color: #555;
    }

    .form-group input, .form-group select, .form-group textarea {
      width: 100%;
      padding: 0.8rem 1rem;
      border-radius: 16px;
      border: 1px solid #ddd;
      background: white;
      font-family: inherit;
      font-size: 0.9rem;
    }

    .form-group input:focus, .form-group select:focus {
      outline: 2px solid var(--orange);
      border-color: transparent;
    }

    .summary-row {
      display: flex;
      justify-content: space-between;
      margin-bottom: 0.5rem;
      font-size: 0.95rem;
    }

    .summary-row.total {
      font-weight: 700;
      font-size: 1.2rem;
      color: var(--brown);
      border-top: 1px solid #eee;
      padding-top: 0.8rem;
      margin-top: 0.8rem;
    }

    .empty-cart {
      text-align: center;
      padding: 2rem;
    }

    /* Tracking timeline */
    .timeline {
      display: flex;
      flex-direction: column;
      gap: 1rem;
      margin: 1.5rem 0;
    }

    .timeline-step {
      display: flex;
      align-items: center;
      gap: 1rem;
    }

    .timeline-dot {
      width: 20px;
      height: 20px;
      border-radius: 50%;
      background: #ddd;
    }

    .timeline-dot.active {
      background: var(--green);
    }

    .timeline-dot.completed {
      background: var(--green);
    }

    .timeline-label {
      font-weight: 500;
    }

    /* Admin dashboard */
    .admin-grid {
      display: grid;
      grid-template-columns: 1fr;
      gap: 1.5rem;
    }

    @media (min-width: 1024px) {
      .admin-grid {
        grid-template-columns: 2fr 1fr;
      }
    }

    .order-list {
      display: flex;
      flex-direction: column;
      gap: 0.75rem;
    }

    .order-item {
      background: white;
      border-radius: 16px;
      padding: 1rem;
      box-shadow: var(--shadow);
      display: flex;
      justify-content: space-between;
      align-items: center;
    }

    .status-badge {
      font-size: 0.7rem;
      font-weight: 600;
      padding: 0.2rem 0.7rem;
      border-radius: 20px;
      background: #f0f0f0;
    }

    .status-badge.preparing { background: #fff3cd; color: #856404; }
    .status-badge.out { background: #cce5ff; color: #004085; }
    .status-badge.delivered { background: #d4edda; color: #155724; }

    /* Responsive tweaks */
    .hide-mobile {
      display: none;
    }

    @media (min-width: 768px) {
      .hide-mobile {
        display: block;
      }
    }
  </style>
</head>
<body>
<div class="app-wrapper">
  <!-- ===== HEADER ===== -->
  <header class="top-nav container">
    <div class="logo">
      <i class="fas fa-coffee"></i> Brew & Co
    </div>
    <nav class="nav-links">
      <a href="#" data-screen="home">Home</a>
      <a href="#" data-screen="menu">Menu</a>
      <a href="#" data-screen="packages">Office Packages</a>
      <a href="#" data-screen="track">Track Order</a>
      <a href="#" data-screen="signin">Sign In</a>
    </nav>
    <div class="nav-actions">
      <div class="location-badge">
        <i class="fas fa-map-pin"></i> Office: 3rd Floor, Tech Park
      </div>
      <button class="btn btn-primary btn-small hide-mobile" data-screen="menu">Order Now</button>
      <button class="menu-toggle" id="menuToggle"><i class="fas fa-bars"></i></button>
    </div>
  </header>
  <!-- Mobile menu -->
  <div class="mobile-menu" id="mobileMenu">
    <a href="#" data-screen="home">Home</a>
    <a href="#" data-screen="menu">Menu</a>
    <a href="#" data-screen="packages">Office Packages</a>
    <a href="#" data-screen="track">Track Order</a>
    <a href="#" data-screen="signin">Sign In</a>
    <a href="#" data-screen="cart" style="font-weight:700;">Cart</a>
  </div>

  <!-- ===== MAIN CONTENT (multiple screens) ===== -->
  <main class="main-content container" id="mainContent">
    <!-- SCREEN: HOME -->
    <div id="screen-home" class="screen active">
      <section class="hero">
        <div class="hero-content">
          <h1>Coffee and snacks delivered to your office</h1>
          <p>Fresh coffee, team meeting boxes, and office party packages delivered right to your desk. No queue, no stress – just great coffee for your team.</p>
          <div class="hero-actions">
            <button class="btn btn-primary" data-screen="menu">Order Now</button>
            <button class="btn btn-secondary" data-screen="packages">View Office Packages</button>
          </div>
        </div>
        <div class="hero-image"></div>
      </section>

      <!-- Categories -->
      <section class="section">
        <div class="section-header">
          <h2>Browse categories</h2>
          <a href="#" data-screen="menu">See all</a>
        </div>
        <div class="category-scroll">
          <span class="category-chip">Hot Coffee</span>
          <span class="category-chip">Cold Coffee</span>
          <span class="category-chip">Tea & Drinks</span>
          <span class="category-chip">Sandwiches</span>
          <span class="category-chip">Pastries</span>
          <span class="category-chip">Savoury Snacks</span>
          <span class="category-chip">Desserts</span>
          <span class="category-chip">Office Packages</span>
        </div>
      </section>

      <!-- Popular products -->
      <section class="section">
        <div class="section-header">
          <h2>Popular right now</h2>
          <a href="#" data-screen="menu">View menu</a>
        </div>
        <div class="product-grid" id="popularGrid">
          <!-- filled via JS -->
        </div>
      </section>

      <!-- Office party packages -->
      <section class="section">
        <div class="section-header">
          <h2>Office party packages</h2>
          <a href="#" data-screen="packages">See all</a>
        </div>
        <div class="package-grid" id="homePackages">
          <!-- filled via JS -->
        </div>
      </section>

      <!-- How it works -->
      <section class="section">
        <h2>How it works</h2>
        <div class="steps">
          <div class="step">
            <div class="step-icon"><i class="fas fa-mobile-alt"></i></div>
            <h4>Choose your items</h4>
            <p style="font-size:0.85rem;">Browse menu or pick a package</p>
          </div>
          <div class="step">
            <div class="step-icon"><i class="fas fa-map-marker-alt"></i></div>
            <h4>Enter office address</h4>
            <p style="font-size:0.85rem;">We'll calculate delivery fee</p>
          </div>
          <div class="step">
            <div class="step-icon"><i class="fas fa-clock"></i></div>
            <h4>Schedule delivery</h4>
            <p style="font-size:0.85rem;">ASAP or choose a time</p>
          </div>
          <div class="step">
            <div class="step-icon"><i class="fas fa-check-circle"></i></div>
            <h4>Track your order</h4>
            <p style="font-size:0.85rem;">From brewing to your floor</p>
          </div>
        </div>
      </section>

      <!-- Reviews -->
      <section class="section">
        <h2>What offices say</h2>
        <div class="review-grid">
          <div class="review-card">
            <i class="fas fa-star" style="color: var(--orange);"></i><i class="fas fa-star" style="color: var(--orange);"></i><i class="fas fa-star" style="color: var(--orange);"></i><i class="fas fa-star" style="color: var(--orange);"></i><i class="fas fa-star" style="color: var(--orange);"></i>
            <p style="margin: 0.5rem 0;">"Our team loves the morning coffee boxes. Always on time and hot!"</p>
            <p style="font-weight:600;">– Sarah, Team Lead</p>
          </div>
          <div class="review-card">
            <i class="fas fa-star" style="color: var(--orange);"></i><i class="fas fa-star" style="color: var(--orange);"></i><i class="fas fa-star" style="color: var(--orange);"></i><i class="fas fa-star" style="color: var(--orange);"></i><i class="fas fa-star" style="color: var(--orange);"></i>
            <p style="margin: 0.5rem 0;">"Ordered the celebration package for a birthday – perfect size and great snacks."</p>
            <p style="font-weight:600;">– Mark, Office Manager</p>
          </div>
          <div class="review-card">
            <i class="fas fa-star" style="color: var(--orange);"></i><i class="fas fa-star" style="color: var(--orange);"></i><i class="fas fa-star" style="color: var(--orange);"></i><i class="fas fa-star" style="color: var(--orange);"></i><i class="fas fa-star" style="color: var(--orange);"></i>
            <p style="margin: 0.5rem 0;">"Fast delivery to our floor, and the tracking is super helpful."</p>
            <p style="font-weight:600;">– Priya, Admin</p>
          </div>
        </div>
      </section>

      <!-- Delivery area -->
      <section class="section">
        <div class="card" style="background: var(--brown); color: white;">
          <h3 style="color: white;">Delivery area</h3>
          <p style="color: #f0e7de;">We currently deliver to offices within 10 km. Delivery fee: within 3 km ₹29, 3–6 km ₹49, 6–10 km ₹79. Over 10 km – contact us.</p>
        </div>
      </section>
    </div>

    <!-- SCREEN: MENU -->
    <div id="screen-menu" class="screen">
      <h2 style="margin-bottom: 1rem;">Menu</h2>
      <div style="display: flex; flex-wrap: wrap; gap: 1rem; margin-bottom: 1.5rem;">
        <input type="text" placeholder="Search menu..." style="flex: 1; padding: 0.8rem 1rem; border-radius: 40px; border: 1px solid #ddd; min-width: 200px;">
        <select style="padding: 0.8rem 1rem; border-radius: 40px; border: 1px solid #ddd;">
          <option>All categories</option>
          <option>Hot Coffee</option>
          <option>Cold Coffee</option>
          <option>Tea & Drinks</option>
        </select>
        <select style="padding: 0.8rem 1rem; border-radius: 40px; border: 1px solid #ddd;">
          <option>Sort by: Popular</option>
          <option>Price: low to high</option>
        </select>
      </div>
      <div class="product-grid" id="menuGrid"></div>
    </div>

    <!-- SCREEN: PACKAGES -->
    <div id="screen-packages" class="screen">
      <h2 style="margin-bottom: 1rem;">Office party packages</h2>
      <div class="package-grid" id="packageGrid"></div>
    </div>

    <!-- SCREEN: CART (placeholder, will be populated) -->
    <div id="screen-cart" class="screen">
      <h2 style="margin-bottom: 1rem;">Your cart</h2>
      <div id="cartContent"></div>
    </div>

    <!-- SCREEN: CHECKOUT -->
    <div id="screen-checkout" class="screen">
      <h2 style="margin-bottom: 1rem;">Checkout</h2>
      <div class="checkout-grid">
        <div>
          <div class="card">
            <h3>Office location & contact</h3>
            <div class="form-group"><label>Company / Office name</label><input type="text" placeholder="Tech Park Inc."></div>
            <div class="form-group"><label>Your name</label><input type="text" placeholder="John Doe"></div>
            <div class="form-group"><label>Mobile number</label><input type="tel" placeholder="+91 98765 43210"></div>
            <div class="form-group"><label>Office address</label><input type="text" placeholder="123 Business Ave"></div>
            <div class="form-group"><label>Floor / Room / Desk</label><input type="text" placeholder="3rd Floor, Room 301"></div>
            <div class="form-group"><label>Delivery instructions</label><textarea rows="2" placeholder="Call on arrival"></textarea></div>
            <button class="btn btn-secondary btn-small" style="margin-top:0.5rem;"><i class="fas fa-location-arrow"></i> Use current location</button>
          </div>
          <div class="card" style="margin-top:1rem;">
            <h3>Delivery time</h3>
            <div class="form-group"><label>When?</label><select><option>As soon as possible (25–35 min)</option><option>Schedule for later</option></select></div>
          </div>
        </div>
        <div>
          <div class="card">
            <h3>Order summary</h3>
            <div id="checkoutSummary"></div>
            <button class="btn btn-primary" style="width:100%; margin-top:1rem;" id="confirmOrderBtn">Confirm order</button>
          </div>
        </div>
      </div>
    </div>

    <!-- SCREEN: CONFIRMATION -->
    <div id="screen-confirmation" class="screen">
      <div class="card" style="text-align:center; max-width:600px; margin:2rem auto;">
        <i class="fas fa-check-circle" style="font-size:4rem; color: var(--green);"></i>
        <h2>Order confirmed!</h2>
        <p>Order #BC-1042</p>
        <p>Estimated delivery: 25–35 min</p>
        <p style="font-weight:600;">Total: ₹1,245</p>
        <div style="display:flex; gap:1rem; justify-content:center; margin-top:1.5rem;">
          <button class="btn btn-primary" data-screen="track">Track order</button>
          <button class="btn btn-secondary" data-screen="menu">Continue shopping</button>
        </div>
      </div>
    </div>

    <!-- SCREEN: TRACKING -->
    <div id="screen-track" class="screen">
      <h2>Track order #BC-1042</h2>
      <div class="card" style="max-width:500px; margin:1.5rem auto;">
        <div class="timeline">
          <div class="timeline-step"><div class="timeline-dot completed"></div><span class="timeline-label">Order received</span></div>
          <div class="timeline-step"><div class="timeline-dot completed"></div><span class="timeline-label">Preparing</span></div>
          <div class="timeline-step"><div class="timeline-dot active"></div><span class="timeline-label">Out for delivery</span></div>
          <div class="timeline-step"><div class="timeline-dot"></div><span class="timeline-label">Delivered</span></div>
        </div>
        <div style="display:flex; align-items:center; gap:1rem; margin-top:1.5rem; background:#f9f9f9; padding:1rem; border-radius:20px;">
          <i class="fas fa-user-circle" style="font-size:2.5rem; color: var(--brown);"></i>
          <div><strong>Rahul Kumar</strong><br><span style="font-size:0.8rem;">Delivery partner · Scooter</span></div>
          <button class="btn btn-secondary btn-small" style="margin-left:auto;"><i class="fas fa-phone"></i></button>
        </div>
      </div>
    </div>

    <!-- SCREEN: SIGN IN (simple placeholder) -->
    <div id="screen-signin" class="screen">
      <div class="card" style="max-width:400px; margin:2rem auto;">
        <h2>Sign in</h2>
        <p style="margin-bottom:1rem;">Guest checkout is available – no account needed.</p>
        <div class="form-group"><label>Email</label><input type="email" placeholder="you@company.com"></div>
        <div class="form-group"><label>Password</label><input type="password" placeholder="••••••••"></div>
        <button class="btn btn-primary" style="width:100%;">Sign in</button>
        <p style="margin-top:1rem; font-size:0.8rem;">New here? <a href="#" style="color: var(--orange);">Create account</a></p>
      </div>
    </div>

    <!-- SCREEN: ADMIN (simplified) -->
    <div id="screen-admin" class="screen">
      <h2>Admin dashboard</h2>
      <div class="admin

This project was built with [Lovable](https://lovable.dev).

## Build with Lovable

Continue developing this project in the [Lovable editor](https://lovable.dev/projects/d777bd47-3509-54ea-a469-e34c6728e420).

- **Ship faster**: describe what you want to build and Lovable handles the code.
- **Stay in sync**: every change made in Lovable is committed straight to this repository.
- **Full ownership**: this code is yours. Push to `main` on GitHub and your changes sync back into Lovable, ready for your next prompt.

## Development

Prefer working locally? You need Node.js and npm — [install with nvm](https://github.com/nvm-sh/nvm#installing-and-updating).

```sh
git clone <this-repository-url>
cd <repository-name>
npm i
npm run dev
```
