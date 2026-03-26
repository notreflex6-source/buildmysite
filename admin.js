<!DOCTYPE html>
<html lang="en">
<head>
    <meta charset="UTF-8">
    <meta name="viewport" content="width=device-width, initial-scale=1.0">
    <title>buildmyside Admin Panel</title>
    <link rel="preconnect" href="https://fonts.googleapis.com">
    <link rel="preconnect" href="https://fonts.gstatic.com" crossorigin>
    <link href="https://fonts.googleapis.com/css2?family=Inter:wght@400;500;600;700;800&display=swap" rel="stylesheet">
    <link rel="stylesheet" href="https://cdnjs.cloudflare.com/ajax/libs/font-awesome/6.0.0/css/all.min.css">
    <style>
        :root {
            --admin-bg: #0f1117;
            --admin-surface: #1a1d27;
            --admin-card: #22253a;
            --admin-border: #2d3148;
            --admin-accent: #6366f1;
            --admin-accent-hover: #818cf8;
            --admin-green: #22c55e;
            --admin-red: #ef4444;
            --admin-orange: #f59e0b;
            --admin-blue: #3b82f6;
            --admin-text: #e2e8f0;
            --admin-muted: #94a3b8;
            --admin-sidebar-w: 240px;
        }
        * { margin:0; padding:0; box-sizing:border-box; }
        body { font-family:'Inter',sans-serif; background:var(--admin-bg); color:var(--admin-text); display:flex; min-height:100vh; }

        /* Sidebar */
        .sidebar {
            width:var(--admin-sidebar-w); background:var(--admin-surface); border-right:1px solid var(--admin-border);
            position:fixed; top:0; left:0; bottom:0; display:flex; flex-direction:column; z-index:100;
        }
        .sidebar-logo {
            padding:20px; font-size:1.4rem; font-weight:800; letter-spacing:1px; border-bottom:1px solid var(--admin-border);
            display:flex; align-items:center; gap:10px;
        }
        .sidebar-logo span { color:var(--admin-accent); }
        .sidebar-nav { flex:1; padding:15px 0; overflow-y:auto; }
        .sidebar-nav a {
            display:flex; align-items:center; gap:12px; padding:12px 20px; color:var(--admin-muted);
            text-decoration:none; font-size:0.9rem; font-weight:500; transition:all 0.2s; border-left:3px solid transparent;
        }
        .sidebar-nav a:hover { color:var(--admin-text); background:rgba(99,102,241,0.08); }
        .sidebar-nav a.active { color:var(--admin-accent); background:rgba(99,102,241,0.12); border-left-color:var(--admin-accent); }
        .sidebar-nav a i { width:20px; text-align:center; font-size:1rem; }
        .sidebar-nav .nav-section { padding:20px 20px 8px; font-size:0.7rem; text-transform:uppercase; letter-spacing:1.5px; color:#475569; font-weight:700; }
        .sidebar-bottom { padding:15px 20px; border-top:1px solid var(--admin-border); }
        .sidebar-bottom a { display:block; color:var(--admin-muted); text-decoration:none; font-size:0.85rem; padding:8px 0; }
        .sidebar-bottom a:hover { color:var(--admin-text); }

        /* Main Content */
        .main-content { margin-left:var(--admin-sidebar-w); flex:1; }
        .top-bar {
            background:var(--admin-surface); border-bottom:1px solid var(--admin-border); padding:15px 30px;
            display:flex; justify-content:space-between; align-items:center; position:sticky; top:0; z-index:50;
        }
        .top-bar h2 { font-size:1.3rem; font-weight:700; }
        .top-bar-actions { display:flex; align-items:center; gap:15px; }
        .top-bar-actions .admin-btn-sm { background:var(--admin-accent); color:#fff; border:none; padding:8px 18px; border-radius:8px; cursor:pointer; font-size:0.85rem; font-weight:600; transition:background 0.2s; }
        .top-bar-actions .admin-btn-sm:hover { background:var(--admin-accent-hover); }

        .page-content { padding:25px 30px; }

        /* Admin Panel Views */
        .admin-view { display:none; }
        .admin-view.active { display:block; }

        /* Stat Cards */
        .stats-grid { display:grid; grid-template-columns:repeat(4,1fr); gap:20px; margin-bottom:25px; }
        .stat-card {
            background:var(--admin-card); border:1px solid var(--admin-border); border-radius:12px; padding:22px;
            position:relative; overflow:hidden;
        }
        .stat-card::after { content:''; position:absolute; top:0; right:0; width:80px; height:80px; border-radius:0 0 0 80px; opacity:0.08; }
        .stat-card.blue::after { background:var(--admin-blue); }
        .stat-card.green::after { background:var(--admin-green); }
        .stat-card.orange::after { background:var(--admin-orange); }
        .stat-card.purple::after { background:var(--admin-accent); }
        .stat-label { font-size:0.8rem; color:var(--admin-muted); font-weight:600; text-transform:uppercase; letter-spacing:0.5px; margin-bottom:8px; }
        .stat-value { font-size:2rem; font-weight:800; line-height:1; margin-bottom:6px; }
        .stat-card.blue .stat-value { color:var(--admin-blue); }
        .stat-card.green .stat-value { color:var(--admin-green); }
        .stat-card.orange .stat-value { color:var(--admin-orange); }
        .stat-card.purple .stat-value { color:var(--admin-accent); }
        .stat-sub { font-size:0.8rem; color:var(--admin-muted); }

        /* Tables */
        .admin-table-wrap { background:var(--admin-card); border:1px solid var(--admin-border); border-radius:12px; overflow:hidden; margin-bottom:25px; }
        .admin-table-header { padding:18px 22px; display:flex; justify-content:space-between; align-items:center; border-bottom:1px solid var(--admin-border); }
        .admin-table-header h3 { font-size:1.05rem; font-weight:700; }
        table { width:100%; border-collapse:collapse; }
        thead th { text-align:left; padding:12px 18px; font-size:0.75rem; text-transform:uppercase; letter-spacing:0.5px; color:var(--admin-muted); font-weight:700; background:rgba(0,0,0,0.15); border-bottom:1px solid var(--admin-border); }
        tbody td { padding:14px 18px; font-size:0.9rem; border-bottom:1px solid var(--admin-border); vertical-align:middle; }
        tbody tr:hover { background:rgba(99,102,241,0.04); }
        tbody tr:last-child td { border-bottom:none; }
        .table-img { width:45px; height:45px; object-fit:cover; border-radius:8px; border:1px solid var(--admin-border); }
        .badge { padding:4px 10px; border-radius:20px; font-size:0.75rem; font-weight:600; display:inline-block; }
        .badge-success { background:rgba(34,197,94,0.15); color:var(--admin-green); }
        .badge-warning { background:rgba(245,158,11,0.15); color:var(--admin-orange); }
        .badge-danger { background:rgba(239,68,68,0.15); color:var(--admin-red); }
        .badge-info { background:rgba(59,130,246,0.15); color:var(--admin-blue); }

        /* Buttons */
        .admin-btn { padding:8px 16px; border-radius:8px; border:none; cursor:pointer; font-size:0.85rem; font-weight:600; transition:all 0.2s; }
        .admin-btn-primary { background:var(--admin-accent); color:#fff; }
        .admin-btn-primary:hover { background:var(--admin-accent-hover); }
        .admin-btn-danger { background:transparent; color:var(--admin-red); border:1px solid rgba(239,68,68,0.3); }
        .admin-btn-danger:hover { background:rgba(239,68,68,0.1); }
        .admin-btn-ghost { background:transparent; color:var(--admin-muted); border:1px solid var(--admin-border); }
        .admin-btn-ghost:hover { color:var(--admin-text); border-color:var(--admin-muted); }
        .btn-icon { background:none; border:none; color:var(--admin-muted); cursor:pointer; padding:5px; font-size:1rem; transition:color 0.2s; }
        .btn-icon:hover { color:var(--admin-text); }
        .btn-icon.edit:hover { color:var(--admin-blue); }
        .btn-icon.delete:hover { color:var(--admin-red); }

        /* Forms / Modal */
        .modal-overlay { position:fixed; inset:0; background:rgba(0,0,0,0.6); z-index:200; display:none; align-items:center; justify-content:center; backdrop-filter:blur(4px); }
        .modal-overlay.show { display:flex; }
        .modal-box { background:var(--admin-surface); border:1px solid var(--admin-border); border-radius:16px; width:700px; max-height:85vh; overflow-y:auto; padding:30px; }
        .modal-box h2 { font-size:1.3rem; margin-bottom:20px; font-weight:700; }
        .form-grid { display:grid; grid-template-columns:1fr 1fr; gap:15px; }
        .form-group { margin-bottom:15px; }
        .form-group.full { grid-column: 1 / -1; }
        .form-group label { display:block; font-size:0.8rem; font-weight:600; color:var(--admin-muted); margin-bottom:6px; text-transform:uppercase; letter-spacing:0.3px; }
        .form-group input, .form-group select, .form-group textarea {
            width:100%; padding:10px 14px; background:var(--admin-bg); border:1px solid var(--admin-border); border-radius:8px;
            color:var(--admin-text); font-size:0.9rem; font-family:inherit; outline:none; transition:border-color 0.2s;
        }
        .form-group input:focus, .form-group select:focus, .form-group textarea:focus { border-color:var(--admin-accent); }
        .form-group textarea { min-height:80px; resize:vertical; }
        .form-actions { display:flex; gap:10px; justify-content:flex-end; margin-top:20px; padding-top:15px; border-top:1px solid var(--admin-border); }

        /* Toast */
        .admin-toast { position:fixed; bottom:30px; right:30px; background:var(--admin-card); color:var(--admin-text); border:1px solid var(--admin-border); padding:14px 24px; border-radius:10px; font-size:0.9rem; font-weight:500; z-index:5000; opacity:0; transform:translateY(10px); transition:all 0.3s; box-shadow:0 8px 25px rgba(0,0,0,0.3); }
        .admin-toast.show { opacity:1; transform:translateY(0); }
        .admin-toast i { margin-right:8px; color:var(--admin-green); }

        /* Charts placeholder */
        .chart-card { background:var(--admin-card); border:1px solid var(--admin-border); border-radius:12px; padding:22px; margin-bottom:25px; }
        .chart-card h3 { font-size:1rem; font-weight:700; margin-bottom:15px; }
        .chart-bar-row { display:flex; align-items:center; gap:12px; margin-bottom:10px; }
        .chart-bar-label { width:100px; font-size:0.8rem; color:var(--admin-muted); text-align:right; }
        .chart-bar-bg { flex:1; height:24px; background:var(--admin-bg); border-radius:6px; overflow:hidden; }
        .chart-bar-fill { height:100%; border-radius:6px; transition:width 0.6s ease; }
        .chart-bar-value { width:80px; font-size:0.85rem; font-weight:600; }

        /* ===== RESPONSIVE - ALL DEVICES ===== */

        /* Tablet */
        @media(max-width:1200px) {
            .stats-grid { grid-template-columns: repeat(2,1fr); }
            .sidebar { width:200px; }
            .main-content { margin-left:200px; }
        }

        /* Mobile */
        @media(max-width:768px) {
            .sidebar {
                transform:translateX(-100%);
                transition:transform 0.3s ease;
                width:260px;
                z-index:1000;
            }
            .sidebar.open { transform:translateX(0); }
            .sidebar-overlay {
                display:none; position:fixed; inset:0; background:rgba(0,0,0,0.5);
                z-index:999; backdrop-filter:blur(2px);
            }
            .sidebar-overlay.show { display:block; }
            .main-content { margin-left:0; }
            .top-bar { padding:12px 15px; }
            .top-bar h2 { font-size:1rem; }
            .top-bar-actions .admin-btn-sm { padding:6px 12px; font-size:0.78rem; }
            .menu-toggle { display:flex !important; }
            .page-content { padding:15px; }

            /* Stats */
            .stats-grid { grid-template-columns:1fr 1fr; gap:10px; }
            .stat-card { padding:15px; }
            .stat-value { font-size:1.4rem; }
            .stat-label { font-size:0.7rem; }

            /* Tables - horizontal scroll */
            .admin-table-wrap { overflow-x:auto; -webkit-overflow-scrolling:touch; }
            table { min-width:550px; }
            thead th { padding:10px 12px; font-size:0.68rem; }
            tbody td { padding:10px 12px; font-size:0.82rem; }
            .table-img { width:35px; height:35px; }

            /* Dashboard grid */
            #av-dashboard > div:nth-child(2) { grid-template-columns:1fr !important; }

            /* Forms & Modal */
            .form-grid { grid-template-columns:1fr; }
            .modal-box { width:95%; padding:20px; max-height:90vh; }
            .modal-box h2 { font-size:1.1rem; margin-bottom:15px; }
            .form-group input, .form-group select, .form-group textarea { padding:10px 12px; font-size:0.88rem; }

            /* Upload boxes - 2 per row on mobile */
            .form-group.full > div[style*="grid-template-columns:repeat(4"] { grid-template-columns:1fr 1fr !important; gap:8px !important; }
            .upload-preview { min-height:90px; }
            .upload-preview img, .upload-preview video { height:90px; }

            /* Charts */
            .chart-card { padding:15px; }
            .chart-bar-label { width:65px; font-size:0.72rem; }
            .chart-bar-value { width:60px; font-size:0.78rem; }
            #av-analytics > div:nth-child(2) { grid-template-columns:1fr !important; }

            /* Banners */
            .banner-grid { grid-template-columns:1fr; }

            /* Order detail */
            .order-detail-grid { grid-template-columns:1fr; }

            /* Settings */
            #av-settings .form-grid { grid-template-columns:1fr; }

            /* Toast */
            .admin-toast { bottom:15px; right:15px; left:15px; text-align:center; font-size:0.85rem; padding:12px; }
        }

        /* Small phones */
        @media(max-width:400px) {
            .stats-grid { grid-template-columns:1fr; gap:8px; }
            .stat-card { padding:12px; }
            .stat-value { font-size:1.2rem; }
            .top-bar-actions .admin-btn-sm { font-size:0.72rem; padding:5px 10px; }
            .form-group.full > div[style*="grid-template-columns:repeat(4"] { grid-template-columns:1fr 1fr !important; }
            .sidebar-logo { font-size:1.1rem; padding:15px; }
        }

        /* iOS safe areas */
        @supports(padding: env(safe-area-inset-bottom)) {
            .sidebar { padding-bottom: env(safe-area-inset-bottom); }
            .admin-toast { bottom: calc(15px + env(safe-area-inset-bottom)); }
            .page-content { padding-bottom: calc(25px + env(safe-area-inset-bottom)); }
        }

        /* Menu toggle button (hidden on desktop) */
        .menu-toggle {
            display:none; align-items:center; justify-content:center;
            background:none; border:none; color:var(--admin-text);
            font-size:1.3rem; cursor:pointer; padding:5px; margin-right:10px;
        }

        /* Order Detail */
        .order-detail-grid { display:grid; grid-template-columns:1fr 1fr; gap:20px; }
        .detail-block { background:var(--admin-bg); padding:18px; border-radius:10px; border:1px solid var(--admin-border); }
        .detail-block h4 { font-size:0.8rem; text-transform:uppercase; letter-spacing:0.5px; color:var(--admin-muted); margin-bottom:10px; }
        .detail-block p { font-size:0.9rem; line-height:1.6; }

        /* Banner Manager */
        .banner-grid { display:grid; grid-template-columns:repeat(auto-fill,minmax(280px,1fr)); gap:15px; }
        .banner-card { background:var(--admin-bg); border:1px solid var(--admin-border); border-radius:10px; overflow:hidden; position:relative; }
        .banner-card img { width:100%; height:140px; object-fit:cover; }
        .banner-card-info { padding:12px; }
        .banner-card-info input { width:100%; background:transparent; border:1px solid var(--admin-border); color:var(--admin-text); padding:6px 10px; border-radius:6px; font-size:0.85rem; margin-bottom:6px; }

        /* Upload Boxes */
        .upload-box {
            border:2px dashed var(--admin-border); border-radius:10px; cursor:pointer;
            transition:border-color 0.3s, background 0.3s; overflow:hidden;
        }
        .upload-box:hover { border-color:var(--admin-accent); background:rgba(99,102,241,0.05); }
        .upload-preview {
            display:flex; flex-direction:column; align-items:center; justify-content:center;
            min-height:110px; color:var(--admin-muted); gap:6px; padding:10px;
        }
        .upload-preview i { font-size:1.5rem; }
        .upload-preview span { font-size:0.75rem; font-weight:600; }
        .upload-preview img { width:100%; height:110px; object-fit:cover; border-radius:6px; }
        .upload-preview video { width:100%; height:110px; object-fit:cover; border-radius:6px; }

        /* Hide ALL scrollbars but keep scroll working */
        * { scrollbar-width: none; }
        *::-webkit-scrollbar { display: none; }
    </style>
</head>
<body>

    <!-- Sidebar -->
    <aside class="sidebar">
        <div class="sidebar-logo">
            <span>K</span>ANASTORE
        </div>
        <nav class="sidebar-nav">
            <div class="nav-section">Main</div>
            <a href="#" class="active" onclick="showAdminView('dashboard')"><i class="fa-solid fa-chart-pie"></i> Dashboard</a>
            <a href="#" onclick="showAdminView('products')"><i class="fa-solid fa-box"></i> Products</a>
            <a href="#" onclick="showAdminView('orders')"><i class="fa-solid fa-clipboard-list"></i> Orders</a>
            <div class="nav-section">Management</div>
            <a href="#" onclick="showAdminView('customers')"><i class="fa-solid fa-users"></i> Customers</a>
            <a href="#" onclick="showAdminView('analytics')"><i class="fa-solid fa-chart-bar"></i> Analytics</a>
            <a href="#" onclick="showAdminView('banners')"><i class="fa-solid fa-image"></i> Banners</a>
            <div class="nav-section">System</div>
            <a href="#" onclick="showAdminView('settings')"><i class="fa-solid fa-gear"></i> Settings</a>
        </nav>
        <div class="sidebar-bottom">
            <a href="index.html"><i class="fa-solid fa-arrow-left"></i> Back to Store</a>
        </div>
    </aside>

    <!-- Main -->
    <div class="main-content">
        <div class="top-bar">
            <div style="display:flex; align-items:center;">
                <button class="menu-toggle" onclick="toggleSidebar()"><i class="fa-solid fa-bars"></i></button>
                <h2 id="admin-page-title">Dashboard</h2>
            </div>
            <div class="top-bar-actions">
                <button class="admin-btn-sm" onclick="openProductModal()"><i class="fa-solid fa-plus"></i> Add Product</button>
                <span style="color:var(--admin-muted); font-size:0.85rem;" id="admin-user-name">Admin</span>
            </div>
        </div>
        <!-- Mobile sidebar overlay -->
        <div class="sidebar-overlay" id="sidebar-overlay" onclick="toggleSidebar()"></div>

        <div class="page-content">

            <!-- Dashboard View -->
            <div class="admin-view active" id="av-dashboard">
                <div class="stats-grid" id="dashboard-stats"></div>
                <div style="display:grid; grid-template-columns: 1.5fr 1fr; gap:20px;">
                    <div class="admin-table-wrap">
                        <div class="admin-table-header"><h3>Recent Orders</h3></div>
                        <table><thead><tr><th>Order</th><th>Customer</th><th>Items</th><th>Total</th><th>Payment</th><th>Status</th></tr></thead>
                        <tbody id="dashboard-recent-orders"></tbody></table>
                    </div>
                    <div class="chart-card">
                        <h3>Revenue by Payment Method</h3>
                        <div id="payment-chart"></div>
                    </div>
                </div>
            </div>

            <!-- Products View -->
            <div class="admin-view" id="av-products">
                <div class="admin-table-wrap">
                    <div class="admin-table-header">
                        <h3>All Products (<span id="product-count">0</span>)</h3>
                        <button class="admin-btn admin-btn-primary" onclick="openProductModal()"><i class="fa-solid fa-plus"></i> Add Product</button>
                    </div>
                    <table><thead><tr><th></th><th>Product</th><th>Category</th><th>Price</th><th>Stock</th><th>Rating</th><th>Actions</th></tr></thead>
                    <tbody id="products-table-body"></tbody></table>
                </div>
            </div>

            <!-- Orders View -->
            <div class="admin-view" id="av-orders">
                <div class="admin-table-wrap">
                    <div class="admin-table-header">
                        <h3>All Orders (<span id="order-count">0</span>)</h3>
                    </div>
                    <table><thead><tr><th>Date</th><th>Customer</th><th>Items</th><th>Total</th><th>Payment</th><th>Address</th><th>Status</th></tr></thead>
                    <tbody id="orders-table-body"></tbody></table>
                </div>
            </div>

            <!-- Customers View -->
            <div class="admin-view" id="av-customers">
                <div class="admin-table-wrap">
                    <div class="admin-table-header"><h3>Customers</h3></div>
                    <table><thead><tr><th>Name</th><th>Email</th><th>Orders</th><th>Total Spent</th><th>Last Order</th></tr></thead>
                    <tbody id="customers-table-body"></tbody></table>
                </div>
            </div>

            <!-- Analytics View -->
            <div class="admin-view" id="av-analytics">
                <div class="stats-grid" id="analytics-stats"></div>
                <div style="display:grid; grid-template-columns:1fr 1fr; gap:20px;">
                    <div class="chart-card">
                        <h3>Sales by Category</h3>
                        <div id="category-chart"></div>
                    </div>
                    <div class="chart-card">
                        <h3>Payment Methods</h3>
                        <div id="payment-method-chart"></div>
                    </div>
                </div>
                <div class="chart-card">
                    <h3>Top Selling Products</h3>
                    <div id="top-products-chart"></div>
                </div>
            </div>

            <!-- Banners View -->
            <div class="admin-view" id="av-banners">
                <div class="chart-card">
                    <h3 style="margin-bottom:20px;">Hero Banner Images</h3>
                    <p style="color:var(--admin-muted); font-size:0.85rem; margin-bottom:20px;">Manage the homepage hero slider images and text. Changes reflect instantly on the public site.</p>
                    <div class="banner-grid" id="banners-grid"></div>
                    <button class="admin-btn admin-btn-primary" style="margin-top:20px;" onclick="saveBanners()"><i class="fa-solid fa-save"></i> Save Banner Changes</button>
                </div>
            </div>

            <!-- Settings View -->
            <div class="admin-view" id="av-settings">
                <div class="chart-card">
                    <h3>Store Settings</h3>
                    <div class="form-grid" style="margin-top:15px;">
                        <div class="form-group"><label>Store Name</label><input type="text" id="set-store-name" value="BUILDMYSIDESTORE"></div>
                        <div class="form-group"><label>Admin Password</label><input type="password" id="set-admin-pass" value="admin123"></div>
                        <div class="form-group"><label>Currency Symbol</label><input type="text" id="set-currency" value="₹"></div>
                        <div class="form-group"><label>Free Delivery Above</label><input type="number" id="set-free-delivery" value="499"></div>
                    </div>
                    <button class="admin-btn admin-btn-primary" style="margin-top:15px;" onclick="saveStoreSettings()"><i class="fa-solid fa-save"></i> Save Settings</button>
                </div>
            </div>

        </div>
    </div>

    <!-- Add/Edit Product Modal -->
    <div class="modal-overlay" id="product-modal">
        <div class="modal-box">
            <h2 id="modal-title">Add New Product</h2>
            <input type="hidden" id="edit-product-id">
            <div class="form-grid">
                <div class="form-group full"><label>Product Name</label><input type="text" id="pm-name" placeholder="e.g. BuildMySide Mamba V1 Sneaker"></div>
                <div class="form-group"><label>Category</label>
                    <select id="pm-category">
                        <option value="fashion">Fashion</option>
                        <option value="electronics">Electronics</option>
                        <option value="accessories">Accessories</option>
                    </select>
                </div>
                <div class="form-group"><label>Brand</label><input type="text" id="pm-brand" placeholder="e.g. BuildMySide Apparel"></div>
                <div class="form-group"><label>Price (₹)</label><input type="number" id="pm-price" placeholder="4999"></div>
                <div class="form-group"><label>Quantity in Stock</label><input type="number" id="pm-qty" placeholder="100" value="50"></div>
                <div class="form-group full"><label>Short Tagline</label><input type="text" id="pm-tagline" placeholder="e.g. Step Into The Future"></div>
                <div class="form-group full"><label>Full Description</label><textarea id="pm-desc" placeholder="Detailed product description..."></textarea></div>
                <div class="form-group full"><label>Features (one per line)</label><textarea id="pm-bullets" placeholder="Premium breathable upper&#10;Shock-absorbing neon sole&#10;Hand-stitched detailing"></textarea></div>
                
                <!-- Image Uploads -->
                <div class="form-group full"><label>Product Images (Select from Gallery)</label>
                    <div style="display:grid; grid-template-columns:repeat(4,1fr); gap:12px;">
                        <div class="upload-box" onclick="document.getElementById('file-img1').click()">
                            <input type="file" id="file-img1" accept="image/*" style="display:none" onchange="previewFile(this,'prev-img1','pm-img1')">
                            <input type="hidden" id="pm-img1">
                            <div class="upload-preview" id="prev-img1"><i class="fa-solid fa-cloud-arrow-up"></i><span>Main Image</span></div>
                        </div>
                        <div class="upload-box" onclick="document.getElementById('file-img2').click()">
                            <input type="file" id="file-img2" accept="image/*" style="display:none" onchange="previewFile(this,'prev-img2','pm-img2')">
                            <input type="hidden" id="pm-img2">
                            <div class="upload-preview" id="prev-img2"><i class="fa-solid fa-cloud-arrow-up"></i><span>Image 2</span></div>
                        </div>
                        <div class="upload-box" onclick="document.getElementById('file-img3').click()">
                            <input type="file" id="file-img3" accept="image/*" style="display:none" onchange="previewFile(this,'prev-img3','pm-img3')">
                            <input type="hidden" id="pm-img3">
                            <div class="upload-preview" id="prev-img3"><i class="fa-solid fa-cloud-arrow-up"></i><span>Image 3</span></div>
                        </div>
                        <div class="upload-box" onclick="document.getElementById('file-img4').click()">
                            <input type="file" id="file-img4" accept="image/*" style="display:none" onchange="previewFile(this,'prev-img4','pm-img4')">
                            <input type="hidden" id="pm-img4">
                            <div class="upload-preview" id="prev-img4"><i class="fa-solid fa-cloud-arrow-up"></i><span>Image 4</span></div>
                        </div>
                    </div>
                </div>

                <!-- Video Upload -->
                <div class="form-group full"><label>Product Video (Optional)</label>
                    <div class="upload-box" onclick="document.getElementById('file-video').click()" style="max-width:250px;">
                        <input type="file" id="file-video" accept="video/*" style="display:none" onchange="previewFile(this,'prev-video','pm-video')">
                        <input type="hidden" id="pm-video">
                        <div class="upload-preview" id="prev-video"><i class="fa-solid fa-video"></i><span>Select Video</span></div>
                    </div>
                </div>
            </div>
            <div class="form-actions">
                <button class="admin-btn admin-btn-ghost" onclick="closeProductModal()">Cancel</button>
                <button class="admin-btn admin-btn-primary" onclick="saveProduct()"><i class="fa-solid fa-save"></i> Save Product</button>
            </div>
        </div>
    </div>

    <!-- Order Detail Modal -->
    <div class="modal-overlay" id="order-detail-modal">
        <div class="modal-box" style="width:600px;">
            <h2>Order Details</h2>
            <div id="order-detail-content"></div>
            <div class="form-actions">
                <button class="admin-btn admin-btn-ghost" onclick="closeOrderDetail()">Close</button>
            </div>
        </div>
    </div>

    <div class="admin-toast" id="admin-toast"><i class="fa-solid fa-check-circle"></i> <span id="admin-toast-msg">Saved!</span></div>

    <script src="admin.js"></script>
</body>
</html>
