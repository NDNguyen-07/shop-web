/* ============================================================
   LÉGANT - FULL LOGIC BỘ SƯU TẬP, PHÂN TRANG, AUTH & ADMIN
   ============================================================ */
(function () {
    'use strict';

    const DEFAULT_CATALOG = [
        { id: 1, name: 'Váy Dáng Dài Lụa Satin', description: 'Kiểu dáng: Váy dạ hội dáng dài xòe rộng màu đỏ nổi bật, chất liệu lụa satin có độ rũ và bóng nhẹ. Thiết kế sát nách phù hợp cho các buổi tiệc hoặc sự kiện quan trọng.', price: 850000, salePrice: 750000, cat: 'Đồ nữ', img: 'https://images.unsplash.com/photo-1595777457583-95e059d581b8?auto=format&fit=crop&w=600&q=80' },
        { id: 2, name: 'Áo Khoác Blazer Thanh Lịch', description: 'Kiểu dáng: Blazer nữ phom đứng, đường cắt may thanh lịch và dễ phối cùng quần tây hoặc chân váy. Phù hợp đi làm, gặp gỡ hoặc dự sự kiện.', price: 1250000, salePrice: 0, cat: 'Đồ nữ', img: 'https://images.unsplash.com/photo-1584273143981-41c073dfe8f8?auto=format&fit=crop&w=600&q=80' },
        { id: 3, name: 'Đầm Hoa Vintage Nhẹ Nhàng', description: 'Kiểu dáng: Đầm họa tiết hoa phong cách vintage với phom dáng nữ tính, nhẹ nhàng. Thích hợp dạo phố, hẹn hò hoặc tham gia những buổi gặp mặt.', price: 690000, salePrice: 590000, cat: 'Đồ nữ', img: 'https://images.unsplash.com/photo-1572804013309-59a88b7e92f1?auto=format&fit=crop&w=600&q=80' },
        { id: 4, name: 'Set Áo Quần Linen Tự Nhiên', description: 'Kiểu dáng: Bộ áo và quần linen đồng bộ, phom thoải mái và thoáng mát. Có thể mặc cùng nhau hoặc phối riêng từng món cho phong cách thường ngày.', price: 760000, salePrice: 0, cat: 'Đồ nữ', img: 'https://images.unsplash.com/photo-1515886657613-9f3515b0c78f?auto=format&fit=crop&w=600&q=80' },
        { id: 5, name: 'Chân Váy Xếp Ly Midi', description: 'Kiểu dáng: Chân váy midi xếp ly tạo độ rũ mềm và chuyển động nhẹ nhàng. Dễ phối với áo sơ mi, áo kiểu hoặc áo len mỏng.', price: 520000, salePrice: 0, cat: 'Đồ nữ', img: 'https://images.unsplash.com/photo-1583496661160-fb5886a0aaaa?auto=format&fit=crop&w=600&q=80' },
        { id: 6, name: 'Áo Sơ Mi Lụa Cổ Đức', description: 'Kiểu dáng: Áo sơ mi nữ cổ Đức bằng chất liệu lụa mềm, bề mặt mượt và nhẹ. Phù hợp phối cùng quần tây hoặc chân váy khi đi làm và dự tiệc.', price: 590000, salePrice: 490000, cat: 'Đồ nữ', img: 'https://images.unsplash.com/photo-1604014237800-1c9102c219da?auto=format&fit=crop&w=600&q=80' },
        { id: 7, name: 'Quần Culottes Linen', description: 'Kiểu dáng: Quần culottes ống rộng bằng linen thoáng nhẹ, tạo cảm giác thoải mái khi vận động. Dễ kết hợp với áo sơ mi hoặc áo thun.', price: 640000, salePrice: 0, cat: 'Đồ nữ', img: 'https://images.unsplash.com/photo-1509631179647-0177331693ae?auto=format&fit=crop&w=600&q=80' },
        { id: 8, name: 'Áo Cardigan Len Mỏng', description: 'Kiểu dáng: Cardigan len mỏng, nhẹ và dễ mặc khoác ngoài áo thun hoặc váy. Phù hợp những ngày thời tiết se mát hoặc môi trường máy lạnh.', price: 720000, salePrice: 650000, cat: 'Đồ nữ', img: 'https://images.unsplash.com/photo-1434389677669-e08b4cac3105?auto=format&fit=crop&w=600&q=80' },
        { id: 9, name: 'Áo Sơ Mi Linen Tay Dài', description: 'Kiểu dáng: Áo sơ mi nam tay dài bằng linen thoáng mát, phom gọn gàng và dễ phối. Có thể mặc đi làm hoặc phối cùng quần jeans khi đi chơi.', price: 590000, salePrice: 0, cat: 'Đồ nam', img: 'https://images.unsplash.com/photo-1602810318383-e386cc2a3ccf?auto=format&fit=crop&w=600&q=80' },
        { id: 10, name: 'Quần Tây Âu Slim Fit', description: 'Kiểu dáng: Quần tây nam phom slim fit hiện đại, tạo vẻ chỉn chu khi phối cùng sơ mi hoặc blazer. Phù hợp môi trường công sở và sự kiện.', price: 720000, salePrice: 620000, cat: 'Đồ nam', img: 'https://images.unsplash.com/photo-1479064555552-3ef4979f8908?auto=format&fit=crop&w=600&q=80' },
        { id: 11, name: 'Áo Polo Cotton Cao Cấp', description: 'Kiểu dáng: Áo polo nam cổ bẻ bằng cotton mềm mại, thoáng khí và dễ vận động. Phối hợp được với quần jeans, kaki hoặc quần short.', price: 450000, salePrice: 0, cat: 'Đồ nam', img: 'https://images.unsplash.com/photo-1586363104862-3a5e2ab60d99?auto=format&fit=crop&w=600&q=80' },
        { id: 12, name: 'Áo Khoác Blazer Nam', description: 'Kiểu dáng: Blazer nam phom thanh lịch, dễ mặc cùng sơ mi hoặc áo thun. Lựa chọn phù hợp cho công việc, buổi gặp mặt và dịp trang trọng.', price: 1190000, salePrice: 990000, cat: 'Đồ nam', img: 'https://images.unsplash.com/photo-1507679799987-c73779587ccf?auto=format&fit=crop&w=600&q=80' },
        { id: 13, name: 'Áo Thun Basic Cổ Tròn', description: 'Kiểu dáng: Áo thun nam cổ tròn thiết kế tối giản, chất liệu cotton mềm và dễ phối đồ. Có thể mặc riêng hoặc làm lớp áo bên trong.', price: 290000, salePrice: 0, cat: 'Đồ nam', img: 'https://images.unsplash.com/photo-1521572163474-6864f9cf17ab?auto=format&fit=crop&w=600&q=80' },
        { id: 14, name: 'Quần Kaki Ống Đứng', description: 'Kiểu dáng: Quần kaki nam ống đứng, phong cách gọn gàng và linh hoạt. Phối cùng áo polo, áo thun hoặc sơ mi cho nhiều dịp khác nhau.', price: 540000, salePrice: 480000, cat: 'Đồ nam', img: 'https://images.unsplash.com/photo-1624378439575-d8705ad7ae80?auto=format&fit=crop&w=600&q=80' },
        { id: 15, name: 'Set Linen Nam Thoáng Mát', description: 'Kiểu dáng: Set áo và quần linen nam đồng bộ, nhẹ và thoáng mát. Thiết kế thoải mái phù hợp đi dạo, du lịch hoặc mặc thường ngày.', price: 780000, salePrice: 0, cat: 'Đồ nam', img: 'https://images.unsplash.com/photo-1506794778202-cad84cf45f1d?auto=format&fit=crop&w=600&q=80' },
        { id: 16, name: 'Áo Len Cổ Lọ Mỏng', description: 'Kiểu dáng: Áo len nam cổ lọ mỏng, phom gọn và dễ phối cùng áo khoác hoặc blazer. Phù hợp thời tiết se lạnh và phong cách tối giản.', price: 620000, salePrice: 0, cat: 'Đồ nam', img: 'https://images.unsplash.com/photo-1618354691373-d851c5c3a990?auto=format&fit=crop&w=600&q=80' }
    ];

    const DEFAULT_SELLER = {
        email: 'boutique@legant.vn',
        pass: '123456',
        name: 'LÉGANT Boutique',
        role: 'seller',
        sellerStatus: 'approved'
    };

    const DEFAULT_USERS = [
        { email: 'admin@legant.vn', pass: '123456', name: 'Chủ Shop Admin', role: 'admin' },
        { email: 'user@gmail.com', pass: '123456', name: 'Nguyễn Văn A', role: 'user' },
        DEFAULT_SELLER
    ];

    const $ = (sel, root) => (root || document).querySelector(sel);
    const fmt = n => Number(n).toLocaleString('vi-VN') + ' đ';
    const formatDateTime = value => {
        if (!value) return 'Chưa có dữ liệu thời gian';
        const date = new Date(value);
        return Number.isNaN(date.getTime())
            ? 'Chưa có dữ liệu thời gian'
            : date.toLocaleString('vi-VN', { dateStyle: 'short', timeStyle: 'short' });
    };
    const esc = s => String(s || '').replace(/[&<>"']/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));
    const norm = s => String(s).normalize('NFD').replace(/[\u0300-\u036f]/g, '').replace(/đ/g, 'd').replace(/Đ/g, 'D').toLowerCase();

    function load(key, fallback) {
        try {
            const v = JSON.parse(localStorage.getItem(key));
            return v === null || v === undefined ? fallback : v;
        } catch (e) { return fallback; }
    }
    function save(key, value) {
        try {
            localStorage.setItem(key, JSON.stringify(value));
        } catch (e) {
            console.error(`Không thể lưu dữ liệu "${key}" vào localStorage.`, e);
            toast('Không thể lưu dữ liệu trong trình duyệt.');
        }
    }

    function getCatalog() {
        const catalog = load('legant_catalog', DEFAULT_CATALOG);
        if (!Array.isArray(catalog)) return DEFAULT_CATALOG.map(product => ({
            ...product,
            sellerEmail: DEFAULT_SELLER.email,
            approvalStatus: 'approved'
        }));

        let changed = false;
        const migratedCatalog = catalog.map(product => {
            const defaultProduct = DEFAULT_CATALOG.find(item => item.id === product.id);
            const previousSharedDescription = DEFAULT_CATALOG[0].description;
            let migratedProduct = product;
            if (defaultProduct && defaultProduct.description &&
                (!product.description || (product.description === previousSharedDescription && defaultProduct.description !== previousSharedDescription))) {
                changed = true;
                migratedProduct = { ...migratedProduct, description: defaultProduct.description };
            }
            if (defaultProduct && (!migratedProduct.sellerEmail ||
                (migratedProduct.sellerEmail === DEFAULT_SELLER.email && !migratedProduct.approvalStatus))) {
                changed = true;
                migratedProduct = {
                    ...migratedProduct,
                    sellerEmail: DEFAULT_SELLER.email,
                    approvalStatus: migratedProduct.approvalStatus || 'approved'
                };
            }
            return migratedProduct;
        });
        if (changed) save('legant_catalog', migratedCatalog);
        return migratedCatalog;
    }
    function getUsers() {
        const users = load('legant_users', DEFAULT_USERS);
        if (!Array.isArray(users)) return DEFAULT_USERS;

        return DEFAULT_USERS.filter(user => user.role !== 'user' && !users.some(account => account.email === user.email))
            .reduce((accounts, user) => [...accounts, user], users);
    }
    function getOrders() { return load('legant_orders', []); }

    const PLATFORM_COMMISSION_RATE = 0.03;

    function isPlatformPaymentConfirmed(order) {
        return order.paymentStatusCode === 'paid' && Boolean(order.paymentConfirmedAt && order.paymentConfirmedBy);
    }

    function getPaymentStatusLabel(order) {
        return isPlatformPaymentConfirmed(order) ? 'Nền tảng đã xác nhận nhận tiền' : 'Chờ nền tảng xác nhận thanh toán';
    }

    function getSellerOrderStatus(order, sellerEmail) {
        if (order.status === 'cancelled') return 'cancelled';
        return (order.sellerStatuses || {})[sellerEmail] || order.status || 'pending';
    }

    function getSellerSettlement(order, sellerEmail) {
        const items = (order.items || []).filter(item => item.sellerEmail === sellerEmail);
        const gross = items.reduce((sum, item) => sum + Number(item.price || 0) * Number(item.qty || 0), 0);
        const commission = Math.round(gross * PLATFORM_COMMISSION_RATE);
        const payout = (order.sellerPayouts || {})[sellerEmail];
        const status = getSellerOrderStatus(order, sellerEmail);
        return {
            items,
            gross,
            commission,
            net: gross - commission,
            status,
            payout,
            eligible: status === 'delivered' && isPlatformPaymentConfirmed(order)
        };
    }

    function getSellerSettlements(orders, sellerEmail) {
        return orders
            .filter(order => (order.items || []).some(item => item.sellerEmail === sellerEmail))
            .map(order => ({ order, ...getSellerSettlement(order, sellerEmail) }))
            .filter(settlement => settlement.items.length > 0);
    }

    function recordSellerDelivery(order, sellerEmails, timestamp = new Date().toISOString()) {
        const deliveredAt = { ...(order.sellerDeliveredAt || {}) };
        sellerEmails.forEach(email => {
            if ((order.sellerStatuses || {})[email] === 'delivered' && !deliveredAt[email]) {
                deliveredAt[email] = timestamp;
            }
        });
        order.sellerDeliveredAt = deliveredAt;
        const orderSellers = [...new Set((order.items || []).map(item => item.sellerEmail).filter(Boolean))];
        if (orderSellers.length && orderSellers.every(email => (order.sellerStatuses || {})[email] === 'delivered') && !order.deliveredAt) {
            order.deliveredAt = timestamp;
        }
    }

    function renderDeliveryTimes(order, sellerEmails) {
        const sellers = sellerEmails || [...new Set((order.items || []).map(item => item.sellerEmail).filter(Boolean))];
        if (!sellers.length) {
            return `<li>${order.status === 'delivered' ? `Đã giao: ${formatDateTime(order.deliveredAt)}` : 'Chưa giao'}</li>`;
        }
        return sellers.map(email => {
            const status = getSellerOrderStatus(order, email);
            const deliveredAt = (order.sellerDeliveredAt || {})[email] || order.deliveredAt;
            return `<li>${esc(email)}: ${status === 'delivered' ? `Đã giao lúc ${formatDateTime(deliveredAt)}` : 'Chưa giao'}</li>`;
        }).join('');
    }

    function saveBuyerDetails(user, details) {
        const users = getUsers();
        const account = users.find(item => item.email === user.email && item.role === 'user');
        if (!account) return false;
        account.name = details.name.trim();
        account.phone = details.phone.trim();
        account.address = details.address.trim();
        save('legant_users', users);
        save('legant_session', account);
        return true;
    }

    const ORDER_STATUS_LABELS = {
        pending: 'Chờ xử lý',
        confirmed: 'Đã xác nhận đơn',
        shipping: 'Đang giao',
        delivered: 'Đã giao',
        cancelled: 'Đã hủy'
    };

    function getOrderStatusLabel(order) {
        if (order.status === 'cancelled') return ORDER_STATUS_LABELS.cancelled;
        const sellerStatuses = Object.values(order.sellerStatuses || {});
        if (!sellerStatuses.length) {
            return ORDER_STATUS_LABELS[order.status] || order.statusLabel || ORDER_STATUS_LABELS.pending;
        }
        if (sellerStatuses.every(status => status === 'delivered')) return ORDER_STATUS_LABELS.delivered;
        if (sellerStatuses.some(status => status === 'shipping')) return ORDER_STATUS_LABELS.shipping;
        if (sellerStatuses.some(status => status === 'confirmed')) return ORDER_STATUS_LABELS.confirmed;
        return ORDER_STATUS_LABELS.pending;
    }

    function canCancelOrder(order) {
        if (order.status === 'delivered' || order.status === 'cancelled') return false;
        return !Object.values(order.sellerStatuses || {}).some(status => status === 'delivered');
    }

    function isProductApproved(product) {
        return product.approvalStatus === 'approved' || (!product.approvalStatus && !product.sellerEmail);
    }

    function isProductActive(product) {
        return isProductApproved(product) && product.status !== 'hidden';
    }

    function getPublicCatalog() {
        return getCatalog().filter(isProductActive);
    }

    const PRODUCT_COLORS = [
        { name: 'Đen', value: '#1a1a1a' },
        { name: 'Trắng', value: '#f5f5f5' },
        { name: 'Be', value: '#d8c3a5' },
        { name: 'Nâu', value: '#795548' },
        { name: 'Xanh navy', value: '#24344d' }
    ];

    function getProductSeller(product) {
        if (product.sellerEmail) {
            const seller = getUsers().find(user => user.email === product.sellerEmail && user.role === 'seller');
            return { email: product.sellerEmail, name: seller ? seller.name : 'Shop người bán' };
        }
        return DEFAULT_SELLER;
    }

    let toastTimer;
    function toast(msg) {
        let el = $('#toast');
        if (!el) {
            el = document.createElement('div');
            el.id = 'toast'; el.className = 'toast';
            document.body.appendChild(el);
        }
        el.textContent = msg; el.classList.add('show');
        clearTimeout(toastTimer);
        toastTimer = setTimeout(() => el.classList.remove('show'), 2200);
    }

    /* GIỎ HÀNG LOGIC */
    const Cart = {
        storageKey() {
            const user = Auth.current();
            return user ? `legant_cart:${encodeURIComponent(user.email.toLowerCase())}` : null;
        },
        get() {
            const key = this.storageKey();
            return key ? load(key, []) : [];
        },
        set(c) {
            const key = this.storageKey();
            if (!key) {
                updateBadge();
                return false;
            }
            save(key, c);
            updateBadge();
            return true;
        },
        add(id, size, color, quantity = 1) {
            if (!this.storageKey()) {
                toast('Vui lòng đăng nhập để lưu sản phẩm vào giỏ hàng riêng của bạn.');
                return false;
            }
            if (!size) {
                toast('Vui lòng chọn size sản phẩm.');
                return false;
            }
            if (!PRODUCT_COLORS.some(option => option.name === color)) {
                toast('Vui lòng chọn màu sắc sản phẩm.');
                return false;
            }
            if (!getPublicCatalog().some(product => product.id === id)) {
                toast('Sản phẩm hiện không có sẵn.');
                return false;
            }
            const c = this.get();
            const it = c.find(x => x.id === id && x.size === size && (x.color || '') === color);
            if (it) it.qty = Math.min(99, it.qty + quantity);
            else c.push({ id: id, size, color, qty: Math.min(99, quantity) });
            this.set(c);
            return true;
        },
        setQty(id, size, color, qty) {
            let c = this.get();
            if (qty <= 0) c = c.filter(x => !(x.id === id && (x.size || '') === size && (x.color || '') === color));
            else c.forEach(x => { if (x.id === id && (x.size || '') === size && (x.color || '') === color) x.qty = Math.min(qty, 99); });
            this.set(c);
        },
        setSize(id, oldSize, color, newSize) {
            if (!newSize) return;
            const cart = this.get();
            const item = cart.find(entry => entry.id === id && (entry.size || '') === oldSize && (entry.color || '') === color);
            if (!item) return;
            const existing = cart.find(entry => entry.id === id && entry.size === newSize && (entry.color || '') === color);
            if (existing && existing !== item) {
                existing.qty = Math.min(99, existing.qty + item.qty);
                this.set(cart.filter(entry => entry !== item));
            } else {
                item.size = newSize;
                this.set(cart);
            }
        },
        setColor(id, size, oldColor, newColor) {
            if (!PRODUCT_COLORS.some(option => option.name === newColor)) return;
            const cart = this.get();
            const item = cart.find(entry => entry.id === id && (entry.size || '') === size && (entry.color || '') === oldColor);
            if (!item) return;
            const existing = cart.find(entry => entry.id === id && (entry.size || '') === size && (entry.color || '') === newColor);
            if (existing && existing !== item) {
                existing.qty = Math.min(99, existing.qty + item.qty);
                this.set(cart.filter(entry => entry !== item));
            } else {
                item.color = newColor;
                this.set(cart);
            }
        },
        remove(id, size, color) { this.set(this.get().filter(x => !(x.id === id && (x.size || '') === size && (x.color || '') === color))); },
        clear() { this.set([]); },
        count() { return this.detailed().reduce((sum, item) => sum + item.qty, 0); },
        detailed() {
            return this.get().map(x => {
                const p = getPublicCatalog().find(item => item.id === x.id);
                if (!p) return null;
                const activePrice = (p.salePrice && p.salePrice > 0) ? p.salePrice : p.price;
                return Object.assign({}, p, { qty: x.qty, size: x.size || '', color: x.color || '', activePrice: activePrice });
            }).filter(Boolean);
        },
        subtotal() { return this.detailed().reduce((s, x) => s + x.activePrice * x.qty, 0); }
    };

    function updateBadge() {
        const b = $('#cart-badge');
        if (!b) return;
        const n = Cart.count();
        b.textContent = n;
        b.style.display = n ? 'inline-block' : 'none';
    }

    /* XÁC THỰC TÀI KHOẢN */
    const Auth = {
        current() {
            const session = load('legant_session', null);
            if (!session) return null;
            const user = getUsers().find(item => item.email === session.email);
            if (!user) {
                localStorage.removeItem('legant_session');
                return null;
            }
            return user;
        },
        login(email, pass) {
            const users = getUsers();
            const normalizedEmail = email.trim().toLowerCase();
            const u = users.find(x => x.email.toLowerCase() === normalizedEmail && x.pass === pass);
            if (u) {
                save('legant_session', u);
                return { success: true, user: u };
            }
            return { success: false, msg: 'Email hoặc mật khẩu không chính xác!' };
        },
        changePassword(email, currentPassword, newPassword) {
            const users = getUsers();
            const account = users.find(item => item.email === email);
            if (!account || account.pass !== currentPassword) {
                return { success: false, msg: 'Mật khẩu hiện tại không chính xác.' };
            }
            if (newPassword.length < 8) {
                return { success: false, msg: 'Mật khẩu mới cần có ít nhất 8 ký tự.' };
            }
            account.pass = newPassword;
            save('legant_users', users);
            save('legant_session', account);
            return { success: true };
        },
        register(name, email, pass, role) {
            let users = getUsers();
            email = email.trim().toLowerCase();
            if (role !== 'seller' && role !== 'user') {
                return { success: false, msg: 'Vai trò đăng ký không hợp lệ.' };
            }
            if (users.some(x => x.email === email)) {
                return { success: false, msg: 'Email này đã được đăng ký!' };
            }
            const newUser = {
                name,
                email,
                pass,
                role,
                createdAt: new Date().toISOString(),
                ...(role === 'seller' ? { sellerStatus: 'pending' } : {})
            };
            users.push(newUser);
            save('legant_users', users);
            save('legant_session', newUser);
            return { success: true, user: newUser };
        },
        logout() {
            localStorage.removeItem('legant_session');
            window.location.reload();
        }
    };

    /* NAVBAR & TÌM KIẾM */
    function buildNav() {
        const box = $('.nav-icons');
        if (!box) return;
        const user = Auth.current();
        
        let userHtml = `<a href="Dangnhap.html" class="icon user-link">👤 Đăng nhập</a>`;
        if (user) {
            userHtml = `<span style="font-size:13px; font-weight:600; color:var(--accent);">Hi, ${esc(user.name)}</span>`;
            if (user.role === 'admin') {
                userHtml += ` <a href="admin.html" style="font-size:12px; font-weight:700; color:#c0392b; text-decoration:underline;">[Quản Trị Shop]</a>`;
            } else if (user.role === 'seller') {
                userHtml += ` <a href="seller.html" style="font-size:12px; font-weight:700; text-decoration:underline;">[Kênh Người Bán]</a>`;
            } else {
                userHtml += ` <a href="Dangnhap.html" style="font-size:12px; text-decoration:underline;">[Đơn mua]</a>`;
            }
            userHtml += ` <a href="Dangnhap.html" style="font-size:12px; text-decoration:underline;">[Tài khoản]</a>`;
            userHtml += ` <button id="btn-logout" type="button" style="background:none; border:none; color:var(--muted); font-size:12px; cursor:pointer; text-decoration:underline;">(Đăng xuất)</button>`;
        }

        box.innerHTML = `
            <form class="search-box" id="site-search-form">
                <span class="search-icon-btn">🔍</span>
                <input type="search" id="site-search" class="search-input" placeholder="Tìm sản phẩm..." aria-label="Tìm sản phẩm" />
            </form>
            ${userHtml}
            <a href="Giohang.html" class="icon" aria-label="Giỏ hàng">🛒 <span class="cart-count" id="cart-badge">0</span></a>
        `;

        updateBadge();

        const logoutBtn = $('#btn-logout');
        if (logoutBtn) logoutBtn.onclick = () => Auth.logout();

        const searchInput = $('#site-search');
        if (searchInput) {
            const searchForm = $('#site-search-form');
            const queryFromUrl = new URLSearchParams(window.location.search).get('q') || '';
            searchInput.value = queryFromUrl;
            searchInput.oninput = () => searchProducts(searchInput.value);
            searchForm.onsubmit = (e) => {
                e.preventDefault();
                const query = searchInput.value.trim();
                if (!$('#collection-grid') && query) {
                    window.location.href = `Bosuutap.html?q=${encodeURIComponent(query)}`;
                } else {
                    searchProducts(query);
                }
            };
        }
    }

    function searchProducts(query) {
        const searchQuery = norm(query.trim());
        if ($('#collection-grid')) {
            filterAndRenderCollection(searchQuery, 1);
        } else if ($('.product-grid')) {
            renderCategoryProducts(searchQuery);
        }
    }

    /* BỘ SƯU TẬP 3 CỘT VÀ CHUYỂN TRANG */
    let currentPage = 1;
    const ITEMS_PER_PAGE = 6;

    function getProductSizes(product) {
        const name = norm(product.name);
        if (!name.includes('set') && (name.includes('quan') || name.includes('culottes') || name.includes('kaki') || name.includes('tay au'))) {
            return ['28', '30', '32', '34', '36'];
        }
        return ['XS', 'S', 'M', 'L', 'XL', 'XXL'];
    }

    function openProductDetail(productId, intent = 'add') {
        const product = getPublicCatalog().find(item => item.id === productId);
        if (!product) {
            toast('Sản phẩm hiện không có sẵn.');
            return;
        }

        let dialog = $('#product-detail-dialog');
        if (!dialog) {
            dialog = document.createElement('dialog');
            dialog.id = 'product-detail-dialog';
            dialog.className = 'product-dialog';
            dialog.addEventListener('click', event => {
                if (event.target === dialog) dialog.close();
            });
            dialog.addEventListener('close', () => {
                document.body.classList.remove('dialog-open');
            });
            document.body.appendChild(dialog);
        }

        const sizes = getProductSizes(product);
        const hasSale = product.salePrice > 0;
        const seller = getProductSeller(product);
        dialog.innerHTML = `
            <button type="button" class="product-dialog-close" data-close-product aria-label="Đóng chi tiết">×</button>
            <div class="product-detail-layout">
                <img class="product-detail-image" src="${esc(product.img)}" alt="${esc(product.name)}">
                <div class="product-detail-content">
                    <p class="breadcrumb">${esc(product.cat)}</p>
                    <h2>${esc(product.name)}</h2>
                    <p class="product-detail-price">${hasSale ? `<del>${fmt(product.price)}</del> ` : ''}${fmt(hasSale ? product.salePrice : product.price)}</p>
                    <p class="product-seller-line">Người bán:
                        <a class="product-seller-link" href="seller-shop.html?seller=${encodeURIComponent(seller.email)}">${esc(seller.name)}</a>
                    </p>
                    <div class="product-detail-description">${esc(product.description || 'Chưa có mô tả chi tiết cho sản phẩm này.')}</div>
                    <label class="product-option-label" for="detail-size">Chọn size</label>
                    <select id="detail-size" required>
                        <option value="">-- Chọn size --</option>
                        ${sizes.map(size => `<option value="${size}">${size}</option>`).join('')}
                    </select>
                    <p class="form-hint product-size-hint">${sizes[0] === '28' ? 'Quần: chọn size theo số đo vòng eo.' : 'Áo, váy và set: chọn size theo phom mặc.'}</p>
                    <label class="product-option-label" for="detail-color">Chọn màu (5 màu)</label>
                    <select id="detail-color" required>
                        <option value="">-- Chọn màu --</option>
                        ${PRODUCT_COLORS.map(color => `<option value="${esc(color.name)}">${esc(color.name)}</option>`).join('')}
                    </select>
                    <label class="product-option-label" for="detail-quantity">Số lượng</label>
                    <div class="quantity-picker">
                        <button type="button" data-quantity-step="-1" aria-label="Giảm số lượng">−</button>
                        <input id="detail-quantity" type="number" min="1" max="99" value="1" inputmode="numeric" aria-label="Số lượng">
                        <button type="button" data-quantity-step="1" aria-label="Tăng số lượng">+</button>
                    </div>
                    <p id="product-detail-message" class="form-hint" role="status" aria-live="polite"></p>
                    <div class="product-detail-actions">
                        <button type="button" class="btn-buy" data-confirm-product="${product.id}" data-purchase-intent="buy">Mua ngay</button>
                        <button type="button" class="btn-add" data-confirm-product="${product.id}" data-purchase-intent="add">Thêm vào giỏ</button>
                    </div>
                </div>
            </div>
        `;

        dialog.querySelector('[data-close-product]').onclick = () => dialog.close();
        dialog.querySelectorAll('[data-quantity-step]').forEach(button => {
            button.onclick = () => {
                const quantityInput = $('#detail-quantity', dialog);
                const quantity = Number(quantityInput.value) || 1;
                quantityInput.value = String(Math.min(99, Math.max(1, quantity + Number(button.dataset.quantityStep))));
            };
        });
        dialog.querySelectorAll('[data-confirm-product]').forEach(button => {
            button.onclick = event => {
                const size = $('#detail-size', dialog).value;
                const color = $('#detail-color', dialog).value;
                const quantity = Number($('#detail-quantity', dialog).value);
                const message = $('#product-detail-message', dialog);
                if (!size) {
                    message.textContent = 'Vui lòng chọn size trước khi tiếp tục.';
                    return;
                }
                if (!color) {
                    message.textContent = 'Vui lòng chọn màu sắc trước khi tiếp tục.';
                    return;
                }
                if (!Number.isInteger(quantity) || quantity < 1 || quantity > 99) {
                    message.textContent = 'Số lượng cần từ 1 đến 99.';
                    return;
                }
                if (!Auth.current()) {
                    message.textContent = 'Vui lòng đăng nhập để lưu sản phẩm vào giỏ riêng.';
                    return;
                }
                if (!Cart.add(product.id, size, color, quantity)) return;
                dialog.close();
                if (event.currentTarget.dataset.purchaseIntent === 'buy') {
                    window.location.href = 'Giohang.html';
                } else {
                    toast('Đã thêm sản phẩm vào giỏ hàng.');
                }
            };
        });
        dialog.showModal();
        document.body.classList.add('dialog-open');
    }

    function filterAndRenderCollection(searchQuery = '', page = 1) {
        const grid = $('#collection-grid');
        const paginationBox = $('#pagination-box');
        if (!grid) return;

        let catalog = getPublicCatalog();
        if (searchQuery) {
            catalog = catalog.filter(p => norm(p.name).includes(searchQuery) || norm(p.cat).includes(searchQuery));
        }

        const totalPages = Math.ceil(catalog.length / ITEMS_PER_PAGE) || 1;
        currentPage = Math.min(Math.max(1, page), totalPages);

        const start = (currentPage - 1) * ITEMS_PER_PAGE;
        const pageItems = catalog.slice(start, start + ITEMS_PER_PAGE);

        if (pageItems.length === 0) {
            grid.innerHTML = `<div style="grid-column: 1/-1; text-align:center; padding: 40px; color:#888;">Không tìm thấy sản phẩm phù hợp.</div>`;
            if (paginationBox) paginationBox.innerHTML = '';
            return;
        }

        grid.innerHTML = pageItems.map(p => {
            const hasSale = p.salePrice && p.salePrice > 0;
            const priceHtml = hasSale 
                ? `<span style="text-decoration:line-through; color:#888; font-size:13px; margin-right:6px;">${fmt(p.price)}</span>${fmt(p.salePrice)}` 
                : fmt(p.price);

            return `
            <div class="product-card" data-product-detail="${p.id}" tabindex="0" aria-label="Xem chi tiết: ${esc(p.name)}">
                <div class="product-img-box">
                    <img src="${p.img}" alt="${esc(p.name)}" loading="lazy">
                    ${hasSale ? `<span class="tag-sale">GIẢM GIÁ</span>` : ''}
                </div>
                <div class="product-info">
                    <h3>${esc(p.name)}</h3>
                    <p class="price">${priceHtml}</p>
                    <div class="card-btn-group">
                        <button type="button" class="btn-buy" data-open-product="${p.id}" data-purchase-intent="buy">MUA NGAY</button>
                        <button type="button" class="btn-add" data-open-product="${p.id}" data-purchase-intent="add">THÊM VÀO GIỎ</button>
                    </div>
                </div>
            </div>`;
        }).join('');

        if (paginationBox) {
            let pageBtns = '';
            pageBtns += `<button class="page-btn" ${currentPage === 1 ? 'disabled' : ''} data-page="${currentPage - 1}">← Trước</button>`;
            for (let i = 1; i <= totalPages; i++) {
                pageBtns += `<button class="page-btn ${i === currentPage ? 'active' : ''}" data-page="${i}">${i}</button>`;
            }
            pageBtns += `<button class="page-btn" ${currentPage === totalPages ? 'disabled' : ''} data-page="${currentPage + 1}">Sau →</button>`;
            paginationBox.innerHTML = pageBtns;

            paginationBox.onclick = (e) => {
                const btn = e.target.closest('[data-page]');
                if (btn && !btn.disabled) {
                    const targetPage = Number(btn.dataset.page);
                    filterAndRenderCollection(searchQuery, targetPage);
                    window.scrollTo({ top: grid.offsetTop - 100, behavior: 'smooth' });
                }
            };
        }
    }

    function renderCategoryProducts(searchQuery = '') {
        const grid = $('.product-grid');
        if (!grid || $('#collection-grid')) return;

        const catalog = getPublicCatalog();
        const pageTitle = (document.title || '').toLowerCase();
        let filtered = catalog;

        if (pageTitle.includes('đồ nam')) {
            filtered = catalog.filter(p => norm(p.cat || '').includes('nam'));
        } else if (pageTitle.includes('đồ nữ')) {
            filtered = catalog.filter(p => norm(p.cat || '').includes('nu'));
        }
        if (searchQuery) {
            filtered = filtered.filter(p => norm(p.name).includes(searchQuery) || norm(p.cat).includes(searchQuery));
        }

        grid.innerHTML = filtered.length ? filtered.map(p => {
            const hasSale = p.salePrice && p.salePrice > 0;
            const priceHtml = hasSale 
                ? `<span style="text-decoration:line-through; color:#888; font-size:13px; margin-right:6px;">${fmt(p.price)}</span>${fmt(p.salePrice)}` 
                : fmt(p.price);

            return `
            <div class="product-card" data-product-detail="${p.id}" tabindex="0" aria-label="Xem chi tiết: ${esc(p.name)}">
                <div class="product-img-box">
                    <img src="${p.img}" alt="${esc(p.name)}" loading="lazy">
                    ${hasSale ? `<span class="tag-sale">GIẢM GIÁ</span>` : ''}
                </div>
                <div class="product-info">
                    <h3>${esc(p.name)}</h3>
                    <p class="price">${priceHtml}</p>
                    <div class="card-btn-group">
                        <button type="button" class="btn-buy" data-open-product="${p.id}" data-purchase-intent="buy">MUA NGAY</button>
                        <button type="button" class="btn-add" data-open-product="${p.id}" data-purchase-intent="add">THÊM VÀO GIỎ</button>
                    </div>
                </div>
            </div>`;
        }).join('') : `<p class="empty-state">Không tìm thấy sản phẩm phù hợp.</p>`;
    }

    function bindButtons() {
        if (document.body.dataset.bound === 'true') return;
        document.body.dataset.bound = 'true';

        document.addEventListener('click', e => {
            const openButton = e.target.closest('[data-open-product]');
            const card = e.target.closest('[data-product-detail]');
            const productId = openButton
                ? Number(openButton.dataset.openProduct)
                : card && !e.target.closest('button')
                    ? Number(card.dataset.productDetail)
                    : 0;
            if (productId) openProductDetail(productId, openButton && openButton.dataset.purchaseIntent || 'add');
        });
        document.addEventListener('keydown', event => {
            if ((event.key === 'Enter' || event.key === ' ') && event.target.matches('.product-card')) {
                event.preventDefault();
                openProductDetail(Number(event.target.dataset.productDetail));
            }
        });
    }

    /* TRANG ĐĂNG NHẬP / ĐĂNG KÝ PHÂN QUYỀN */
    function renderAuthPage() {
        const root = $('#auth-root');
        if (!root) return;

        const user = Auth.current();
        if (user) {
            const roleName = user.role === 'admin'
                ? 'Chủ sở hữu'
                : user.role === 'seller' ? 'Người bán' : 'Người mua';
            const roleContent = user.role === 'admin'
                ? '<a href="admin.html" class="btn-shop">Vào trang quản trị</a>'
                : user.role === 'seller'
                    ? (user.sellerStatus === 'approved'
                        ? '<a href="seller.html" class="btn-shop">Vào kênh người bán</a>'
                        : `<p class="notice">Hồ sơ người bán đang ${user.sellerStatus === 'rejected' ? 'bị từ chối' : 'chờ chủ sở hữu duyệt'}. Bạn chưa thể đăng sản phẩm.</p>`)
                    : '';
            const orders = getOrders().filter(order => order.customerEmail === user.email);
            const accountStatus = user.role === 'seller'
                ? (user.sellerStatus === 'approved' ? 'Đã được duyệt' : user.sellerStatus === 'rejected' ? 'Chưa được duyệt' : 'Đang chờ duyệt')
                : user.role === 'admin' ? 'Toàn quyền quản trị demo' : 'Đang hoạt động';
            root.innerHTML = `
                <section class="dashboard-panel account-profile">
                    <h2>Thông tin tài khoản</h2>
                    <dl class="account-details">
                        <div><dt>Họ và tên</dt><dd id="account-name-display">${esc(user.name)}</dd></div>
                        <div><dt>Email tài khoản</dt><dd>${esc(user.email)}</dd></div>
                        <div><dt>Vai trò</dt><dd>${roleName}</dd></div>
                        <div><dt>Trạng thái</dt><dd>${accountStatus}</dd></div>
                    </dl>
                    <div class="account-actions">
                        ${roleContent}
                        <button type="button" class="btn-shop" id="change-password-toggle" aria-expanded="false" aria-controls="change-password-panel">Đổi mật khẩu</button>
                        <button type="button" class="btn-shop" id="logout-act">Đăng xuất</button>
                    </div>
                </section>
                ${user.role === 'user' ? `
                    <section class="dashboard-panel account-profile">
                        <h2>Thông tin nhận hàng</h2>
                        <p class="form-hint">Thông tin được lưu riêng cho tài khoản này và tự điền khi thanh toán.</p>
                        <form id="buyer-details-form">
                            <div class="form-group">
                                <label for="buyer-name">Họ tên người nhận</label>
                                <input id="buyer-name" maxlength="100" value="${esc(user.name)}" required>
                            </div>
                            <div class="form-group">
                                <label for="buyer-phone">Số điện thoại</label>
                                <input id="buyer-phone" type="tel" pattern="[0-9]{9,11}" value="${esc(user.phone || '')}" required>
                            </div>
                            <div class="form-group">
                                <label for="buyer-address">Địa chỉ nhận hàng</label>
                                <textarea id="buyer-address" rows="3" maxlength="500" required>${esc(user.address || '')}</textarea>
                            </div>
                            <p id="buyer-details-message" class="form-hint" role="status" aria-live="polite"></p>
                            <button type="submit" class="btn-shop">Lưu thông tin nhận hàng</button>
                        </form>
                    </section>
                    <section class="dashboard-panel account-profile account-delete-panel">
                        <h2>Xóa tài khoản</h2>
                        <p class="form-hint">Đơn hàng cũ sẽ được giữ để đối soát nhưng tên, email, số điện thoại và địa chỉ của bạn sẽ được ẩn.</p>
                        <button type="button" class="btn-danger" id="delete-account">Xóa tài khoản của tôi</button>
                    </section>
                ` : ''}
                <section class="dashboard-panel password-panel" id="change-password-panel" hidden>
                    <h2>Đổi mật khẩu</h2>
                    <p class="form-hint">Dùng được cho tài khoản chủ sở hữu, người bán và người mua. Mật khẩu mới cần ít nhất 8 ký tự.</p>
                    <form id="change-password-form">
                        <div class="form-group">
                            <label for="current-password">Mật khẩu hiện tại</label>
                            <input id="current-password" type="password" autocomplete="current-password" required>
                        </div>
                        <div class="form-group">
                            <label for="new-password">Mật khẩu mới</label>
                            <input id="new-password" type="password" autocomplete="new-password" minlength="8" required>
                        </div>
                        <div class="form-group">
                            <label for="confirm-password">Nhập lại mật khẩu mới</label>
                            <input id="confirm-password" type="password" autocomplete="new-password" minlength="8" required>
                        </div>
                        <p id="password-message" class="form-hint" role="status" aria-live="polite"></p>
                        <button class="btn-shop" type="submit">Cập nhật mật khẩu</button>
                    </form>
                </section>
                ${user.role === 'user' ? `
                    <section class="dashboard-panel">
                        <h2>Đơn hàng của tôi (${orders.length})</h2>
                        ${orders.length ? orders.slice().reverse().map(order => `
                            <article class="order-card">
                                <div class="order-heading">
                                    <strong>Đơn #${esc(order.id)}</strong>
                                    <span>${esc(getOrderStatusLabel(order))}</span>
                                </div>
                                <ul class="order-product-snapshots">${order.items.map(item => `<li>${item.img ? `<img src="${esc(item.img)}" alt="">` : ''}<span><strong>${esc(item.name)}</strong>${item.description ? ` — ${esc(item.description)}` : ''}${item.size ? ` · Size ${esc(item.size)}` : ''}${item.color ? ` · Màu ${esc(item.color)}` : ''} · ${item.qty} sản phẩm · ${fmt(item.price * item.qty)}</span></li>`).join('')}</ul>
                                ${[...new Set(order.items.map(item => item.sellerEmail).filter(Boolean))].map(sellerEmail => {
                                    const sellerStatus = (order.sellerStatuses || {})[sellerEmail] || 'pending';
                                    return `<p>Người bán ${esc(sellerEmail)}: <strong>${esc(ORDER_STATUS_LABELS[sellerStatus] || ORDER_STATUS_LABELS.pending)}</strong></p>`;
                                }).join('')}
                                <p>Thanh toán: <strong>${esc(order.paymentMethod)}</strong> — ${esc(getPaymentStatusLabel(order))}</p>
                                <ul class="order-timeline">
                                    <li>Đặt hàng: ${formatDateTime(order.createdAt)}</li>
                                    <li>${isPlatformPaymentConfirmed(order) ? `Admin xác nhận nền tảng nhận tiền: ${formatDateTime(order.paymentConfirmedAt)}` : 'Đang chờ admin xác nhận nền tảng nhận tiền'}</li>
                                    ${renderDeliveryTimes(order)}
                                </ul>
                                <p>Mã vận đơn: <strong>${esc(order.trackingCode || 'Chưa có')}</strong></p>
                                <p>Địa chỉ nhận: ${esc(order.address)}</p>
                                <strong>Tổng: ${fmt(order.total)}</strong>
                                ${canCancelOrder(order) ? `<div><button type="button" class="btn-danger" data-cancel-order="${esc(order.id)}">Hủy đơn hàng</button><p class="form-hint">Bạn có thể hủy đơn trước khi sản phẩm được giao.</p></div>` : ''}
                            </article>
                        `).join('') : '<p class="empty-state">Bạn chưa có đơn hàng nào.</p>'}
                    </section>
                ` : ''}
            `;
            $('#logout-act').onclick = () => Auth.logout();
            $('#change-password-toggle').onclick = event => {
                const button = event.currentTarget;
                const panel = $('#change-password-panel');
                panel.hidden = !panel.hidden;
                button.setAttribute('aria-expanded', String(!panel.hidden));
                button.textContent = panel.hidden ? 'Đổi mật khẩu' : 'Đóng đổi mật khẩu';
                if (!panel.hidden) $('#current-password').focus();
            };
            $('#change-password-form').onsubmit = event => {
                event.preventDefault();
                const currentPassword = $('#current-password').value;
                const newPassword = $('#new-password').value;
                const confirmation = $('#confirm-password').value;
                const message = $('#password-message');
                if (newPassword !== confirmation) {
                    message.textContent = 'Hai mật khẩu mới chưa khớp.';
                    return;
                }
                const result = Auth.changePassword(user.email, currentPassword, newPassword);
                message.textContent = result.success
                    ? 'Đã đổi mật khẩu. Hãy dùng mật khẩu mới ở lần đăng nhập sau.'
                    : result.msg;
                if (result.success) event.currentTarget.reset();
            };
            const buyerDetailsForm = $('#buyer-details-form');
            if (buyerDetailsForm) {
                buyerDetailsForm.onsubmit = event => {
                    event.preventDefault();
                    const saved = saveBuyerDetails(user, {
                        name: $('#buyer-name').value,
                        phone: $('#buyer-phone').value,
                        address: $('#buyer-address').value
                    });
                    $('#buyer-details-message').textContent = saved
                        ? 'Đã lưu thông tin nhận hàng cho tài khoản này.'
                        : 'Không thể lưu thông tin tài khoản.';
                    if (saved) {
                        $('#account-name-display').textContent = user.name = $('#buyer-name').value.trim();
                        user.phone = $('#buyer-phone').value.trim();
                        user.address = $('#buyer-address').value.trim();
                        toast('Đã lưu thông tin nhận hàng.');
                    }
                };
            }
            root.onclick = event => {
                const deleteButton = event.target.closest('#delete-account');
                if (deleteButton) {
                    const confirmed = confirm('Bạn có chắc muốn xóa tài khoản? Các đơn hàng cũ sẽ được giữ nhưng thông tin cá nhân sẽ bị ẩn. Thao tác này không thể hoàn tác.');
                    if (!confirmed) return;
                    const users = getUsers().filter(item => item.email !== user.email);
                    const orders = getOrders().map(order => {
                        if (order.customerEmail !== user.email) return order;
                        return {
                            ...order,
                            customerEmail: 'Tài khoản đã xóa',
                            customerName: 'Người mua đã xóa tài khoản',
                            phone: '',
                            address: ''
                        };
                    });
                    save('legant_users', users);
                    save('legant_orders', orders);
                    try {
                        localStorage.removeItem(`legant_cart:${encodeURIComponent(user.email.toLowerCase())}`);
                        localStorage.removeItem('legant_session');
                    } catch (error) {
                        console.error('Không thể dọn dữ liệu tài khoản đã xóa.', error);
                        toast('Không thể xóa toàn bộ dữ liệu tài khoản. Vui lòng kiểm tra bộ nhớ trình duyệt.');
                        return;
                    }
                    window.location.href = 'Dangnhap.html';
                    return;
                }
                const orders = getOrders();
                const button = event.target.closest('[data-cancel-order]');
                if (!button) return;
                const order = orders.find(item => item.id === button.dataset.cancelOrder && item.customerEmail === user.email);
                if (!order || !canCancelOrder(order)) {
                    toast('Không thể hủy đơn vì sản phẩm đã giao hoặc đơn đã hủy.');
                    renderAuthPage();
                    return;
                }
                order.status = 'cancelled';
                order.statusLabel = ORDER_STATUS_LABELS.cancelled;
                order.sellerStatuses = Object.fromEntries(
                    Object.keys(order.sellerStatuses || {}).map(sellerEmail => [sellerEmail, 'cancelled'])
                );
                save('legant_orders', orders);
                toast('Đã hủy đơn hàng.');
                renderAuthPage();
            };
            return;
        }

        let isRegister = false;
        let selectedRole = 'user';

        function renderForm() {
            root.innerHTML = `
                <div class="auth-container">
                    <div class="auth-tabs">
                        <button type="button" class="auth-tab ${!isRegister ? 'active' : ''}" id="tab-login">ĐĂNG NHẬP</button>
                        <button type="button" class="auth-tab ${isRegister ? 'active' : ''}" id="tab-reg">ĐĂNG KÝ TÀI KHOẢN</button>
                    </div>
                    <form id="auth-form">
                        ${isRegister ? `
                            <div class="form-group">
                                <label>Họ và tên</label>
                                <input type="text" id="auth-name" placeholder="Nguyễn Văn A" required>
                            </div>
                            <div class="form-group">
                                <label>Đăng ký với tư cách</label>
                                <div class="role-selector">
                                    <div class="role-option ${selectedRole === 'user' ? 'active' : ''}" data-role="user">👤 Người Mua Hàng</div>
                                    <div class="role-option ${selectedRole === 'seller' ? 'active' : ''}" data-role="seller">🏬 Người Bán</div>
                                </div>
                                ${selectedRole === 'seller' ? '<p class="form-hint">Tài khoản người bán cần chủ sở hữu duyệt trước khi được đăng sản phẩm.</p>' : ''}
                            </div>
                        ` : ''}
                        <div class="form-group">
                            <label for="auth-email">Email tài khoản</label>
                            <input type="email" id="auth-email" placeholder="Nhập email tài khoản" autocomplete="username" required>
                        </div>
                        <div class="form-group">
                            <label for="auth-pass">Mật khẩu</label>
                            <input type="password" id="auth-pass" placeholder="Nhập mật khẩu" autocomplete="current-password" required>
                        </div>
                        ${!isRegister ? '<p id="auth-error" class="auth-error" role="alert" aria-live="polite"></p>' : ''}
                        <button type="submit" class="btn-shop btn-block">${isRegister ? 'ĐĂNG KÝ TÀI KHOẢN' : 'ĐĂNG NHẬP'}</button>
                        ${!isRegister ? '<p class="form-hint">Vai trò được nhận diện tự động theo tài khoản. Để vào trang quản trị, đăng nhập bằng tài khoản chủ sở hữu.</p>' : ''}
                    </form>
                </div>
            `;

            $('#tab-login').onclick = () => { isRegister = false; renderForm(); };
            $('#tab-reg').onclick = () => { isRegister = true; renderForm(); };

            root.querySelectorAll('.role-option').forEach(opt => {
                opt.onclick = () => {
                    selectedRole = opt.dataset.role;
                    renderForm();
                };
            });

            $('#auth-form').onsubmit = (e) => {
                e.preventDefault();
                const email = $('#auth-email').value.trim();
                const pass = $('#auth-pass').value.trim();

                if (isRegister) {
                    const name = $('#auth-name').value.trim();
                    const res = Auth.register(name, email, pass, selectedRole);
                    if (res.success) {
                        toast(selectedRole === 'seller'
                            ? 'Đăng ký người bán thành công. Hồ sơ đã lưu và đang chờ admin duyệt.'
                            : 'Đăng ký thành công!');
                        window.location.reload();
                    } else { alert(res.msg); }
                } else {
                    const res = Auth.login(email, pass);
                    if (res.success) {
                        toast('Đăng nhập thành công!');
                        window.location.reload();
                    } else {
                        $('#auth-error').textContent = res.msg;
                    }
                }
            };
        }

        renderForm();
    }

    /* TRANG QUẢN TRỊ CHỦ SỞ HỮU */
    function renderAdminPage() {
        const root = $('#admin-root');
        if (!root) return;

        const user = Auth.current();
        if (!user || user.role !== 'admin') {
            root.innerHTML = '<div class="notice notice-error">Chỉ tài khoản chủ sở hữu mới được mở trang quản trị. <a href="Dangnhap.html">Đăng nhập</a></div>';
            return;
        }

        function refreshAdmin() {
            const catalog = getCatalog();
            const users = getUsers();
            const orders = getOrders();
            const sellers = users.filter(item => item.role === 'seller');
            const sellerApplications = sellers
                .filter(seller => seller.sellerStatus !== 'approved' && seller.sellerStatus !== 'rejected')
                .sort((a, b) => new Date(b.createdAt || 0) - new Date(a.createdAt || 0));
            const reviewProducts = catalog.filter(item => item.approvalStatus === 'pending');
            const sellerSummaries = sellers.slice().sort((a, b) => {
                const priority = seller => seller.sellerStatus !== 'approved' && seller.sellerStatus !== 'rejected' ? 0 : 1;
                return priority(a) - priority(b) || a.name.localeCompare(b.name, 'vi');
            }).map(seller => {
                const settlements = getSellerSettlements(orders, seller.email);
                const status = seller.sellerStatus === 'approved' ? 'Đã duyệt' : seller.sellerStatus === 'rejected' ? 'Đã từ chối' : 'Chờ duyệt';
                return `
                    <a class="admin-seller-link" href="admin.html?seller=${encodeURIComponent(seller.email)}">
                        <span><strong>${esc(seller.name)}</strong><small>${esc(seller.email)}</small></span>
                        <span>${status}${seller.createdAt ? ` · Đăng ký ${formatDateTime(seller.createdAt)}` : ''} · ${settlements.length} đơn</span>
                    </a>
                `;
            }).join('');
            const sellerApplicationsHtml = sellerApplications.length ? `
                <section class="dashboard-panel admin-seller-applications" aria-labelledby="seller-applications-title">
                    <h2 id="seller-applications-title">Người bán chờ cấp quyền (${sellerApplications.length})</h2>
                    <p class="form-hint">Các shop này chưa được phép đăng bán. Duyệt tài khoản để cấp quyền.</p>
                    ${sellerApplications.map(seller => `
                        <article class="admin-seller-application">
                            <div>
                                <strong>${esc(seller.name)}</strong>
                                <small>${esc(seller.email)}</small>
                                <small>Đăng ký: ${formatDateTime(seller.createdAt)}</small>
                            </div>
                            <div class="action-row">
                                <button type="button" class="btn-shop" data-seller-approval="${esc(seller.email)}" data-approval="approved">Cấp quyền bán</button>
                                <button type="button" class="btn-secondary" data-seller-approval="${esc(seller.email)}" data-approval="rejected">Từ chối</button>
                            </div>
                        </article>
                    `).join('')}
                </section>
            ` : '';
            const selectedSellerEmail = new URLSearchParams(window.location.search).get('seller');
            const selectedSeller = sellers.find(seller => seller.email === selectedSellerEmail);
            const selectedSellerSettlements = selectedSeller ? getSellerSettlements(orders, selectedSeller.email) : [];
            const eligibleSettlements = selectedSellerSettlements.filter(item => item.eligible);
            const unpaidSettlements = eligibleSettlements.filter(item => !item.payout || item.payout.status !== 'paid');
            const selectedReceived = selectedSellerSettlements
                .filter(item => isPlatformPaymentConfirmed(item.order))
                .reduce((sum, item) => sum + item.gross, 0);
            const selectedGross = eligibleSettlements.reduce((sum, item) => sum + item.gross, 0);
            const selectedCommission = eligibleSettlements.reduce((sum, item) => sum + item.commission, 0);
            const selectedPaid = eligibleSettlements.filter(item => item.payout && item.payout.status === 'paid')
                .reduce((sum, item) => sum + Number(item.payout.net || item.net), 0);
            const selectedPayable = eligibleSettlements.filter(item => !item.payout || item.payout.status !== 'paid')
                .reduce((sum, item) => sum + item.net, 0);
            const productStats = new Map();
            selectedSellerSettlements.forEach(settlement => settlement.items.forEach(item => {
                const key = String(item.id);
                const stat = productStats.get(key) || { name: item.name, qty: 0, gross: 0 };
                stat.qty += Number(item.qty || 0);
                stat.gross += Number(item.price || 0) * Number(item.qty || 0);
                productStats.set(key, stat);
            }));
            const deliveredProductStats = new Map();
            eligibleSettlements.forEach(settlement => {
                if (!settlement.gross) return;
                const productLines = settlement.items.map(item => ({
                    id: String(item.id),
                    name: item.name,
                    qty: Number(item.qty || 0),
                    gross: Number(item.price || 0) * Number(item.qty || 0)
                })).filter(item => item.gross > 0);
                const commissionShares = productLines.map(item => {
                    const exact = settlement.commission * item.gross / settlement.gross;
                    const commission = Math.floor(exact);
                    return { ...item, commission, remainder: exact - commission };
                });
                let commissionRemaining = settlement.commission - commissionShares.reduce((sum, item) => sum + item.commission, 0);
                commissionShares.slice().sort((a, b) => b.remainder - a.remainder).slice(0, commissionRemaining)
                    .forEach(item => { item.commission += 1; });
                commissionShares.forEach(item => {
                    const stat = deliveredProductStats.get(item.id) || { name: item.name, qty: 0, gross: 0, commission: 0 };
                    stat.qty += item.qty;
                    stat.gross += item.gross;
                    stat.commission += item.commission;
                    deliveredProductStats.set(item.id, stat);
                });
            });
            const deliveredProductRows = [...deliveredProductStats.values()].map(stat => `
                <tr>
                    <td>${esc(stat.name)}</td>
                    <td>${stat.qty}</td>
                    <td>${fmt(stat.gross)}</td>
                    <td>${fmt(stat.commission)}</td>
                    <td>${fmt(stat.gross - stat.commission)}</td>
                </tr>
            `).join('') || '<tr><td colspan="5">Chưa có sản phẩm vừa được admin xác nhận thanh toán vừa được shop giao thành công.</td></tr>';
            const invoices = selectedSellerSettlements.length ? selectedSellerSettlements.map(settlement => {
                const statusLabel = ORDER_STATUS_LABELS[settlement.status] || settlement.status;
                const paymentLabel = getPaymentStatusLabel(settlement.order);
                const payoutLabel = settlement.payout && settlement.payout.status === 'paid'
                    ? `Đã ghi nhận đã thanh toán${settlement.payout.paidAt ? ` · ${new Date(settlement.payout.paidAt).toLocaleDateString('vi-VN')}` : ''}`
                    : settlement.eligible ? 'Chờ admin chuyển cho shop' : settlement.status === 'cancelled' ? 'Đã hủy' : settlement.status === 'delivered' && !isPlatformPaymentConfirmed(settlement.order) ? 'Chờ admin xác nhận nền tảng nhận tiền' : 'Chưa đủ điều kiện';
                return `
                    <tr>
                        <td>#${esc(settlement.order.id)}</td>
                        <td>${settlement.items.map(item => `${esc(item.name)} × ${Number(item.qty || 0)}`).join('<br>')}</td>
                        <td>${esc(statusLabel)}</td>
                        <td>${esc(paymentLabel)}</td>
                        <td>${fmt(settlement.gross)}</td>
                        <td>${fmt(settlement.commission)}</td>
                        <td>${fmt(settlement.net)}</td>
                        <td>${payoutLabel}</td>
                        <td>${settlement.eligible && (!settlement.payout || settlement.payout.status !== 'paid')
                            ? `<button type="button" class="btn-secondary" data-admin-payout="${esc(settlement.order.id)}" data-payout-seller="${esc(selectedSeller.email)}">Ghi nhận đã chuyển tiền</button>`
                            : ''}</td>
                    </tr>
                `;
            }).join('') : '<tr><td colspan="9">Shop chưa có đơn hàng.</td></tr>';
            const allSettlements = sellers.flatMap(seller => getSellerSettlements(orders, seller.email));
            const completedSettlements = allSettlements.filter(item => item.eligible);
            const platformReceived = allSettlements
                .filter(item => isPlatformPaymentConfirmed(item.order))
                .reduce((sum, item) => sum + item.gross, 0);
            const platformCommission = completedSettlements.reduce((sum, item) => sum + item.commission, 0);
            const platformPaid = completedSettlements.filter(item => item.payout && item.payout.status === 'paid')
                .reduce((sum, item) => sum + Number(item.payout.net || item.net), 0);
            const platformPayable = completedSettlements.filter(item => !item.payout || item.payout.status !== 'paid')
                .reduce((sum, item) => sum + item.net, 0);
            const sellerTab = new URLSearchParams(window.location.search).get('tab');
            const managementOpen = Boolean(root.querySelector('.admin-management-accordion')?.open || selectedSeller || window.location.hash === '#seller-list');
            const sellerListOpen = Boolean(root.querySelector('.admin-seller-management')?.open || window.location.hash === '#seller-list');
            const sellerDetail = selectedSeller ? `
                <section class="dashboard-panel admin-seller-page">
                    <a class="btn-secondary admin-back-link" href="admin.html#seller-list">← Danh sách người bán</a>
                    <h2>${esc(selectedSeller.name)}</h2>
                    <p>${esc(selectedSeller.email)} · ${selectedSeller.sellerStatus === 'approved' ? 'Đã duyệt' : selectedSeller.sellerStatus === 'rejected' ? 'Đã từ chối' : 'Chờ duyệt'}</p>
                    ${selectedSeller.sellerStatus !== 'approved' ? `<div class="action-row"><button type="button" class="btn-shop" data-seller-approval="${esc(selectedSeller.email)}" data-approval="approved">Duyệt người bán</button><button type="button" class="btn-secondary" data-seller-approval="${esc(selectedSeller.email)}" data-approval="rejected">Từ chối</button></div>` : ''}
                    <div class="action-row seller-account-actions">
                        <label>Tên shop <input data-edit-name="${esc(selectedSeller.email)}" value="${esc(selectedSeller.name)}"></label>
                        <button type="button" class="btn-secondary" data-save-user="${esc(selectedSeller.email)}">Lưu thông tin shop</button>
                        <button type="button" class="btn-danger" data-delete-user="${esc(selectedSeller.email)}">Xóa shop</button>
                    </div>
                    <nav class="admin-seller-tabs" aria-label="Thông tin shop">
                        <a class="${sellerTab === 'products' ? 'active' : ''}" href="admin.html?seller=${encodeURIComponent(selectedSeller.email)}&tab=products">Sản phẩm</a>
                        <a class="${sellerTab === 'revenue' ? 'active' : ''}" href="admin.html?seller=${encodeURIComponent(selectedSeller.email)}&tab=revenue">Doanh thu</a>
                    </nav>
                    ${sellerTab === 'products' ? `
                        <section class="admin-seller-tab-content" id="seller-products">
                            <h3>Sản phẩm của shop</h3>
                            <div class="table-wrap">
                                <table class="management-table">
                                    <thead><tr><th>Sản phẩm</th><th>Danh mục</th><th>Giá bán</th><th>Đã đặt</th><th>Duyệt</th><th>Trạng thái</th></tr></thead>
                                    <tbody>${catalog.filter(product => product.sellerEmail === selectedSeller.email).map(product => {
                                        const stat = productStats.get(String(product.id));
                                        const price = Number(product.salePrice) > 0 ? product.salePrice : product.price;
                                        return `<tr><td>${esc(product.name)}</td><td>${esc(product.cat)}</td><td>${fmt(price)}</td><td>${stat ? stat.qty : 0}</td><td>${product.approvalStatus === 'approved' ? 'Đã duyệt' : product.approvalStatus === 'rejected' ? 'Từ chối' : 'Chờ duyệt'}</td><td>${product.status === 'hidden' ? 'Đang ẩn' : 'Đang bán'}</td></tr>`;
                                    }).join('') || '<tr><td colspan="6">Shop chưa có sản phẩm.</td></tr>'}</tbody>
                                </table>
                            </div>
                        </section>
                    ` : sellerTab === 'revenue' ? `
                        <section class="admin-seller-tab-content" id="seller-revenue">
                            <h3>Doanh thu và đối soát</h3>
                            <p class="form-hint">Chỉ các đơn admin xác nhận đã nhận tiền và shop xác nhận giao thành công mới được tính. Hoa hồng 3% được phân bổ theo doanh thu từng sản phẩm; tổng phần phân bổ khớp với phí đối soát của các đơn. Thanh toán trong bản demo chỉ ghi sổ, không chuyển tiền thật.</p>
                            <div class="seller-settlement-metrics">
                                <div><span>Nền tảng đã xác nhận nhận tiền</span><strong>${fmt(selectedReceived)}</strong></div>
                                <div><span>Số lượng đã giao đủ điều kiện</span><strong>${[...deliveredProductStats.values()].reduce((sum, item) => sum + item.qty, 0)}</strong></div>
                                <div><span>Doanh thu đủ điều kiện đối soát</span><strong>${fmt(selectedGross)}</strong></div>
                                <div><span>Hoa hồng nền tảng (3%)</span><strong>${fmt(selectedCommission)}</strong></div>
                                <div><span>Đã chuyển cho seller</span><strong>${fmt(selectedPaid)}</strong></div>
                                <div><span>Còn phải chuyển cho seller</span><strong>${fmt(selectedPayable)}</strong></div>
                            </div>
                            ${unpaidSettlements.length ? `<div class="action-row seller-payout-actions"><button type="button" class="btn-shop" data-admin-payout-shop="${esc(selectedSeller.email)}">Thanh toán cho shop (${fmt(selectedPayable)})</button><span class="form-hint">Ghi nhận thanh toán gộp cho ${unpaidSettlements.length} đơn đủ điều kiện.</span></div>` : ''}
                            <h4>Số lượng đã giao và hoa hồng theo sản phẩm</h4>
                            <div class="table-wrap">
                                <table class="management-table settlement-table">
                                    <thead><tr><th>Sản phẩm</th><th>Số lượng đã giao</th><th>Doanh thu</th><th>Hoa hồng phân bổ (3%)</th><th>Shop nhận</th></tr></thead>
                                    <tbody>${deliveredProductRows}</tbody>
                                </table>
                            </div>
                            <div class="table-wrap">
                                <table class="management-table settlement-table">
                                    <thead><tr><th>Đơn</th><th>Sản phẩm</th><th>Trạng thái đơn</th><th>Thanh toán người mua</th><th>Doanh thu</th><th>Phí 3%</th><th>Seller nhận</th><th>Đối soát</th><th>Thao tác</th></tr></thead>
                                    <tbody>${invoices}</tbody>
                                </table>
                            </div>
                        </section>
                    ` : '<p class="empty-state">Chọn Sản phẩm hoặc Doanh thu để xem thông tin chi tiết.</p>'}
                </section>
            ` : '';

            root.innerHTML = `
                ${sellerApplicationsHtml}
                <section class="dashboard-panel">
                    <h2>Đối soát tiền bán hàng</h2>
                    <p class="form-hint">Chỉ admin xác nhận nền tảng đã nhận tiền; seller xác nhận giao hàng thành công. Khi cả hai điều kiện đủ, admin đối soát hoa hồng 3% và khoản trả seller 97%. Luồng này chỉ mô phỏng, không phát sinh giao dịch thật.</p>
                    <div class="seller-settlement-metrics">
                        <div><span>Nền tảng đã xác nhận nhận tiền</span><strong>${fmt(platformReceived)}</strong></div>
                        <div><span>Hoa hồng nền tảng (3%)</span><strong>${fmt(platformCommission)}</strong></div>
                        <div><span>Đã chuyển cho seller</span><strong>${fmt(platformPaid)}</strong></div>
                        <div><span>Còn phải thanh toán seller</span><strong>${fmt(platformPayable)}</strong></div>
                    </div>
                </section>

                <details class="dashboard-panel admin-management-accordion" ${managementOpen ? 'open' : ''}>
                    <summary>Quản lý sản phẩm và tài khoản <span>Quản lý người bán · Quản lý người dùng · Duyệt sản phẩm</span></summary>
                    <div class="admin-management-content">
                        ${selectedSeller ? sellerDetail : `
                            <details class="admin-seller-management" id="seller-list" ${sellerListOpen ? 'open' : ''}>
                                <summary>Quản lý người bán (${sellers.length})</summary>
                                <p class="form-hint">Chọn shop để mở trang sản phẩm và doanh thu của người bán.</p>
                                <div class="admin-seller-list">${sellerSummaries || '<p class="empty-state">Chưa có tài khoản người bán.</p>'}</div>
                            </details>

                        <section class="admin-management-subsection">
                            <h2>Quản lý người dùng (${users.filter(account => account.role !== 'seller').length})</h2>
                            <form id="admin-user-form" class="inline-form">
                                <input id="new-user-name" placeholder="Họ tên" required>
                                <input id="new-user-email" type="email" placeholder="Email" required>
                                <input id="new-user-pass" type="password" placeholder="Mật khẩu" required>
                                <select id="new-user-role">
                                    <option value="user">Người mua</option>
                                    <option value="seller">Người bán (chờ duyệt)</option>
                                </select>
                                <button class="btn-shop" type="submit">Tạo tài khoản</button>
                            </form>
                            <div class="table-wrap">
                                <table class="management-table">
                                    <thead><tr><th>Tên</th><th>Email</th><th>Vai trò</th><th>Thao tác</th></tr></thead>
                                    <tbody>${users.filter(account => account.role !== 'seller').map(account => `
                                        <tr>
                                            <td><input data-edit-name="${esc(account.email)}" value="${esc(account.name)}" aria-label="Tên"></td>
                                            <td>${esc(account.email)}</td>
                                            <td>${account.role === 'admin' ? 'Chủ sở hữu' : `
                                                <select data-edit-role="${esc(account.email)}">
                                                    <option value="user" ${account.role === 'user' ? 'selected' : ''}>Người mua</option>
                                                    <option value="seller">Người bán</option>
                                                </select>
                                            `}</td>
                                            <td class="action-row">${account.role !== 'admin' ? `<button type="button" class="btn-secondary" data-save-user="${esc(account.email)}">Lưu</button><button type="button" class="btn-danger" data-delete-user="${esc(account.email)}">Xóa</button>` : 'Tài khoản chủ sở hữu'}</td>
                                        </tr>
                                    `).join('')}</tbody>
                                </table>
                            </div>
                        </section>

                        <details class="admin-product-management">
                            <summary>Duyệt và quản lý sản phẩm (${catalog.length}) · ${reviewProducts.length} sản phẩm chờ duyệt</summary>
                            ${reviewProducts.length ? reviewProducts.map(product => `
                                <article class="order-card">
                                    <strong>${esc(product.name)}</strong> — ${esc(product.cat)} — ${fmt(product.price)}
                                    <p>Người bán: ${esc(product.sellerEmail || 'Không rõ')}</p>
                                    <img class="review-thumb" src="${esc(product.img)}" alt="${esc(product.name)}">
                                    <div class="action-row">
                                        <button type="button" class="btn-shop" data-product-review="${product.id}" data-approval="approved">Duyệt đăng bán</button>
                                        <button type="button" class="btn-secondary" data-product-review="${product.id}" data-approval="rejected">Từ chối</button>
                                    </div>
                                </article>
                            `).join('') : '<p class="empty-state">Không có sản phẩm chờ duyệt.</p>'}
                            <div class="table-wrap">
                                <table class="management-table">
                                    <thead><tr><th>Sản phẩm</th><th>Danh mục</th><th>Giá</th><th>Người bán</th><th>Duyệt</th><th>Trạng thái</th><th></th></tr></thead>
                                    <tbody>${catalog.map(product => `
                                        <tr>
                                            <td>${esc(product.name)}</td><td>${esc(product.cat)}</td><td>${fmt(product.price)}</td>
                                            <td>${esc(product.sellerEmail || 'Cửa hàng')}</td>
                                            <td>${product.approvalStatus === 'pending' ? 'Chờ duyệt' : product.approvalStatus === 'rejected' ? 'Từ chối' : 'Đã duyệt'}</td>
                                            <td>${product.status === 'hidden' ? 'Đang ẩn' : 'Đang bán'}</td>
                                            <td><button type="button" class="btn-danger" data-delete-product="${product.id}">Xóa</button></td>
                                        </tr>
                                    `).join('')}</tbody>
                                </table>
                            </div>
                        </details>
                        `}
                    </div>
                </details>

                ${selectedSeller ? '' : `<section class="dashboard-panel">
                    <h2>Đơn hàng và thanh toán (${orders.length})</h2>
                    ${orders.length ? orders.slice().reverse().map(order => `
                        <article class="order-card">
                            <strong>Đơn #${esc(order.id)}</strong>
                            <ul class="order-product-snapshots">${order.items.map(item => `<li>${item.img ? `<img src="${esc(item.img)}" alt="">` : ''}<span><strong>${esc(item.name)}</strong>${item.description ? ` — ${esc(item.description)}` : ''}${item.size ? ` · Size ${esc(item.size)}` : ''}${item.color ? ` · Màu ${esc(item.color)}` : ''} · ${item.qty} sản phẩm · ${fmt(item.price * item.qty)}</span></li>`).join('')}</ul>
                            <p>Phương thức: ${esc(order.paymentMethod)} · Thanh toán: <strong>${esc(getPaymentStatusLabel(order))}</strong></p>
                            <ul class="order-timeline">
                                <li>Đặt hàng: ${formatDateTime(order.createdAt)}</li>
                                <li>${isPlatformPaymentConfirmed(order) ? `Admin xác nhận nền tảng nhận tiền: ${formatDateTime(order.paymentConfirmedAt)} (${esc(order.paymentConfirmedBy)})` : 'Đang chờ admin xác nhận nền tảng nhận tiền'}</li>
                                ${renderDeliveryTimes(order)}
                            </ul>
                            ${!isPlatformPaymentConfirmed(order) && order.status !== 'cancelled' ? `<button type="button" class="btn-shop" data-admin-confirm-payment="${esc(order.id)}">Xác nhận nền tảng đã nhận tiền</button><p class="form-hint">Chỉ xác nhận sau khi đã kiểm tra giao dịch thanh toán thực tế.</p>` : ''}
                            <div class="inline-form">
                                <span>Trạng thái giao hàng: <strong>${esc(getOrderStatusLabel(order))}</strong> (do seller cập nhật)</span>
                                <label>Mã vận đơn <input data-tracking-code="${esc(order.id)}" value="${esc(order.trackingCode || '')}" placeholder="Nhập mã vận đơn"></label>
                                <button type="button" class="btn-secondary" data-save-order="${esc(order.id)}">Lưu mã vận đơn</button>
                            </div>
                        </article>
                    `).join('') : '<p class="empty-state">Chưa có đơn hàng.</p>'}
                </section>`}
            `;

            const adminUserForm = $('#admin-user-form');
            if (adminUserForm) {
                adminUserForm.onsubmit = event => {
                    event.preventDefault();
                    const email = $('#new-user-email').value.trim().toLowerCase();
                    const role = $('#new-user-role').value;
                    const accounts = getUsers();
                    if (accounts.some(account => account.email.toLowerCase() === email)) {
                        alert('Email này đã được đăng ký.');
                        return;
                    }
                    accounts.push({
                        name: $('#new-user-name').value.trim(),
                        email,
                        pass: $('#new-user-pass').value,
                        role,
                        createdAt: new Date().toISOString(),
                        ...(role === 'seller' ? { sellerStatus: 'pending' } : {})
                    });
                    save('legant_users', accounts);
                    toast('Đã tạo tài khoản.');
                    refreshAdmin();
                };
            }
        }

        root.onclick = event => {
            const target = event.target.closest('[data-seller-approval], [data-product-review], [data-save-user], [data-delete-user], [data-delete-product], [data-admin-payout-shop], [data-admin-payout], [data-admin-confirm-payment], [data-save-order]') || event.target;
            if (target.dataset.sellerApproval) {
                const accounts = getUsers();
                const seller = accounts.find(item => item.email === target.dataset.sellerApproval);
                if (seller) {
                    seller.sellerStatus = target.dataset.approval;
                    save('legant_users', accounts);
                    toast(target.dataset.approval === 'approved' ? 'Đã duyệt người bán.' : 'Đã từ chối người bán.');
                }
                refreshAdmin();
            } else if (target.dataset.productReview) {
                const products = getCatalog();
                const product = products.find(item => item.id === Number(target.dataset.productReview));
                if (product) {
                    product.approvalStatus = target.dataset.approval;
                    product.status = target.dataset.approval === 'approved' ? 'active' : 'hidden';
                    save('legant_catalog', products);
                    toast(target.dataset.approval === 'approved' ? 'Đã duyệt sản phẩm.' : 'Đã từ chối sản phẩm.');
                }
                refreshAdmin();
            } else if (target.dataset.saveUser) {
                const accounts = getUsers();
                const account = accounts.find(item => item.email === target.dataset.saveUser);
                if (account) {
                    account.name = $(`[data-edit-name="${CSS.escape(account.email)}"]`, root).value.trim();
                    const roleInput = $(`[data-edit-role="${CSS.escape(account.email)}"]`, root);
                    if (roleInput && account.role !== roleInput.value) {
                        const previousRole = account.role;
                        account.role = roleInput.value;
                        if (account.role === 'seller') account.sellerStatus = 'pending';
                        else delete account.sellerStatus;
                        if (previousRole === 'seller' && account.role !== 'seller') {
                            save('legant_catalog', getCatalog().map(product =>
                                product.sellerEmail === account.email
                                    ? Object.assign({}, product, { status: 'hidden' })
                                    : product
                            ));
                        }
                    }
                    save('legant_users', accounts);
                    toast('Đã cập nhật tài khoản.');
                }
                refreshAdmin();
            } else if (target.dataset.deleteUser) {
                const email = target.dataset.deleteUser;
                if (email !== user.email && confirm('Xóa tài khoản này?')) {
                    const account = getUsers().find(item => item.email === email);
                    save('legant_users', getUsers().filter(account => account.email !== email));
                    if (account && account.role === 'seller') {
                        save('legant_catalog', getCatalog().filter(product => product.sellerEmail !== email));
                    }
                    toast('Đã xóa tài khoản.');
                    refreshAdmin();
                }
            } else if (target.dataset.deleteProduct) {
                const productId = Number(target.dataset.deleteProduct);
                if (confirm('Xóa sản phẩm này?')) {
                    save('legant_catalog', getCatalog().filter(product => product.id !== productId));
                    toast('Đã xóa sản phẩm.');
                    refreshAdmin();
                }
            } else if (target.dataset.adminConfirmPayment) {
                const orderId = target.dataset.adminConfirmPayment;
                const orders = getOrders();
                const order = orders.find(item => String(item.id) === orderId);
                if (!order || order.status === 'cancelled' || isPlatformPaymentConfirmed(order)) {
                    toast('Không thể xác nhận thanh toán cho đơn hàng này.');
                    refreshAdmin();
                    return;
                }
                order.paymentStatusCode = 'paid';
                order.paymentConfirmedAt = new Date().toISOString();
                order.paymentConfirmedBy = user.email;
                order.paymentStatus = 'Nền tảng đã xác nhận nhận tiền (mô phỏng)';
                save('legant_orders', orders);
                toast('Đã ghi nhận xác nhận nhận tiền trong sổ demo.');
                refreshAdmin();
            } else if (target.dataset.adminPayoutShop) {
                const sellerEmail = target.dataset.adminPayoutShop;
                const seller = getUsers().find(item => item.email === sellerEmail && item.role === 'seller');
                const orders = getOrders();
                const settlements = seller ? getSellerSettlements(orders, sellerEmail) : [];
                const payable = settlements.filter(item => item.eligible && (!item.payout || item.payout.status !== 'paid'));
                const amount = payable.reduce((sum, item) => sum + item.net, 0);
                if (!seller || !payable.length || amount <= 0) {
                    toast('Shop không có khoản thanh toán đủ điều kiện.');
                    refreshAdmin();
                    return;
                }
                if (!confirm(`Ghi nhận đã thanh toán ${fmt(amount)} cho ${seller.name} (${payable.length} đơn)?\n\nĐây chỉ là thao tác mô phỏng, không chuyển tiền thật.`)) return;
                const paidAt = new Date().toISOString();
                payable.forEach(settlement => {
                    const order = orders.find(item => String(item.id) === String(settlement.order.id));
                    if (!order) return;
                    order.sellerPayouts = {
                        ...(order.sellerPayouts || {}),
                        [sellerEmail]: {
                            status: 'paid',
                            gross: settlement.gross,
                            commission: settlement.commission,
                            net: settlement.net,
                            paidAt,
                            recordedBy: user.email,
                            simulated: true
                        }
                    };
                });
                save('legant_orders', orders);
                toast(`Đã ghi nhận thanh toán mô phỏng ${fmt(amount)} cho shop.`);
                refreshAdmin();
            } else if (target.dataset.adminPayout) {
                const orderId = target.dataset.adminPayout;
                const sellerEmail = target.dataset.payoutSeller;
                const orders = getOrders();
                const order = orders.find(item => String(item.id) === orderId);
                const seller = getUsers().find(item => item.email === sellerEmail && item.role === 'seller');
                if (!order || !seller) {
                    toast('Không tìm thấy đơn hàng hoặc tài khoản người bán.');
                    refreshAdmin();
                    return;
                }
                const settlement = getSellerSettlement(order, sellerEmail);
                if (!settlement.eligible || (settlement.payout && settlement.payout.status === 'paid')) {
                    toast('Đơn chưa đủ điều kiện hoặc hóa đơn đã được đối soát.');
                    refreshAdmin();
                    return;
                }
                order.sellerPayouts = {
                    ...(order.sellerPayouts || {}),
                    [sellerEmail]: {
                        status: 'paid',
                        gross: settlement.gross,
                        commission: settlement.commission,
                        net: settlement.net,
                        paidAt: new Date().toISOString(),
                        recordedBy: user.email,
                        simulated: true
                    }
                };
                save('legant_orders', orders);
                toast('Đã ghi nhận thanh toán seller trong sổ demo (không chuyển tiền thật).');
                refreshAdmin();
            } else if (target.dataset.saveOrder) {
                const orderId = target.dataset.saveOrder;
                const orders = getOrders();
                const order = orders.find(item => String(item.id) === orderId);
                if (order) {
                    order.trackingCode = $(`[data-tracking-code="${CSS.escape(orderId)}"]`, root).value.trim();
                    save('legant_orders', orders);
                    toast('Đã lưu mã vận đơn.');
                    refreshAdmin();
                }
            }
        };

        window.addEventListener('storage', event => {
            if (['legant_users', 'legant_catalog', 'legant_orders'].includes(event.key)) {
                refreshAdmin();
            }
        });

        refreshAdmin();
    }

    /* KÊNH NGƯỜI BÁN */
    function renderSellerPage() {
        const root = $('#seller-root');
        if (!root) return;

        const user = Auth.current();
        if (!user || user.role !== 'seller') {
            root.innerHTML = '<div class="notice notice-error">Đăng nhập bằng tài khoản người bán để tiếp tục. <a href="Dangnhap.html">Đăng nhập</a></div>';
            return;
        }
        if (user.sellerStatus !== 'approved') {
            root.innerHTML = `<div class="notice">${user.sellerStatus === 'rejected' ? 'Hồ sơ người bán đã bị từ chối. Vui lòng liên hệ cửa hàng.' : 'Hồ sơ người bán đang chờ chủ sở hữu duyệt.'}</div>`;
            return;
        }

        function refreshSeller() {
            const products = getCatalog().filter(product => product.sellerEmail === user.email);
            const sellerOrders = getOrders().filter(order => order.items.some(item => item.sellerEmail === user.email));
            const settlements = getSellerSettlements(sellerOrders, user.email).reverse();
            const completedSettlements = settlements.filter(item => item.eligible);
            const completedGross = completedSettlements.reduce((sum, item) => sum + item.gross, 0);
            const completedCommission = completedSettlements.reduce((sum, item) => sum + item.commission, 0);
            const paidTotal = completedSettlements.filter(item => item.payout && item.payout.status === 'paid')
                .reduce((sum, item) => sum + Number(item.payout.net || item.net), 0);
            const payableTotal = completedSettlements.filter(item => !item.payout || item.payout.status !== 'paid')
                .reduce((sum, item) => sum + item.net, 0);
            const requestedSellerTab = new URLSearchParams(window.location.search).get('tab');
            const sellerTab = ['products', 'orders', 'revenue'].includes(requestedSellerTab) ? requestedSellerTab : 'products';
            root.innerHTML = `
                <nav class="seller-dashboard-tabs" aria-label="Quản lý shop">
                    <a class="${sellerTab === 'products' ? 'active' : ''}" href="seller.html?tab=products">Sản phẩm <span>${products.length}</span></a>
                    <a class="${sellerTab === 'orders' ? 'active' : ''}" href="seller.html?tab=orders">Đơn hàng <span>${sellerOrders.length}</span></a>
                    <a class="${sellerTab === 'revenue' ? 'active' : ''}" href="seller.html?tab=revenue">Doanh thu</a>
                </nav>
                ${sellerTab === 'products' ? `
                <section class="dashboard-panel">
                    <h2>Thêm sản phẩm</h2>
                    <p class="form-hint">Sản phẩm mới phải được chủ sở hữu duyệt trước khi xuất hiện trong cửa hàng.</p>
                    <form id="seller-product-form">
                        <div class="form-group"><label for="seller-product-name">Tên sản phẩm</label><input id="seller-product-name" required maxlength="100"></div>
                        <div class="form-group"><label for="seller-product-description">Mô tả sản phẩm (không bắt buộc)</label><textarea id="seller-product-description" rows="4" maxlength="1000" placeholder="Chất liệu, kiểu dáng, kích cỡ..."></textarea></div>
                        <div class="form-group"><label for="seller-product-price">Giá (VNĐ)</label><input id="seller-product-price" type="number" min="1000" step="1000" required></div>
                        <div class="form-group"><label for="seller-product-category">Danh mục</label><select id="seller-product-category"><option>Đồ nữ</option><option>Đồ nam</option></select></div>
                        <div class="form-group"><label for="seller-product-image">Đường dẫn ảnh (HTTP/HTTPS)</label><input id="seller-product-image" type="url" required placeholder="https://..."></div>
                        <button class="btn-shop" type="submit">Gửi duyệt sản phẩm</button>
                    </form>
                </section>
                <section class="dashboard-panel">
                    <h2>Sản phẩm của tôi (${products.length})</h2>
                    ${products.length ? products.map(product => `
                        <article class="order-card seller-product">
                            <div class="seller-product-preview">
                                <img src="${esc(product.img)}" alt="${esc(product.name)}" data-seller-image-preview>
                                <span class="seller-image-preview-message" data-seller-image-message role="status">Đang tải ảnh xem trước…</span>
                            </div>
                            <div class="seller-product-content">
                                <strong>${esc(product.name)}</strong>
                                ${product.description ? `<p>${esc(product.description)}</p>` : ''}
                                <p>${esc(product.cat)} · ${product.salePrice > 0 ? `<del>${fmt(product.price)}</del> <strong>${fmt(product.salePrice)}</strong>` : fmt(product.price)}</p>
                                <p>Duyệt: ${product.approvalStatus === 'approved' ? 'Đã duyệt' : product.approvalStatus === 'rejected' ? 'Bị từ chối' : 'Chờ duyệt'} · Trạng thái: ${product.status === 'hidden' ? 'Đang ẩn' : product.status === 'active' ? 'Đang bán' : 'Chưa đăng bán'}</p>
                                <form class="seller-product-edit-form" data-seller-product-form="${product.id}">
                                    <label class="seller-edit-name">Tên sản phẩm<input name="name" maxlength="100" value="${esc(product.name)}" required></label>
                                    <label class="seller-edit-description">Mô tả<textarea name="description" rows="3" maxlength="1000">${esc(product.description || '')}</textarea></label>
                                    <label>Giá gốc (VNĐ)<input name="price" type="number" min="1000" step="1000" value="${Number(product.price)}" required></label>
                                    <label>Giá khuyến mãi (VNĐ)<input name="salePrice" type="number" min="0" step="1000" value="${Number(product.salePrice) || 0}"></label>
                                    <label class="seller-edit-image">Đường dẫn ảnh trực tiếp<input name="image" type="url" value="${esc(product.img)}" placeholder="https://.../anh-san-pham.jpg" required></label>
                                    <p class="seller-image-help">Dán liên kết ảnh trực tiếp. Nếu khung xem trước báo lỗi, liên kết đó có thể là trang sản phẩm chứ không phải tệp ảnh.</p>
                                    <button type="submit" class="btn-shop">Lưu thay đổi</button>
                                </form>
                                <p class="seller-edit-note">Giá khuyến mãi phải thấp hơn giá gốc. Thay đổi không sửa thông tin trong các đơn đã đặt.</p>
                                ${product.approvalStatus === 'approved' ? `<button type="button" class="btn-secondary" data-seller-toggle="${product.id}">${product.status === 'hidden' ? 'Hiện lại' : 'Ẩn sản phẩm'}</button>` : ''}
                                <button type="button" class="btn-danger" data-seller-delete="${product.id}">Xóa</button>
                            </div>
                        </article>
                    `).join('') : '<p class="empty-state">Bạn chưa đăng sản phẩm nào.</p>'}
                </section>
                ` : ''}
                ${sellerTab === 'orders' ? `<section class="dashboard-panel">
                    <h2>Đơn hàng sản phẩm của tôi (${sellerOrders.length})</h2>
                    <p class="form-hint">Đơn hàng chỉ được xử lý sau khi admin xác nhận nền tảng đã nhận thanh toán. Shop có thể xác nhận đơn, đang giao và giao hàng thành công. Thông tin sản phẩm được giữ theo thời điểm khách đặt hàng.</p>
                    ${sellerOrders.length ? sellerOrders.slice().reverse().map(order => {
                        const sellerStatus = order.status === 'cancelled' ? 'cancelled' : (order.sellerStatuses || {})[user.email] || 'pending';
                        const nextStatus = isPlatformPaymentConfirmed(order)
                            ? { pending: 'confirmed', confirmed: 'shipping', shipping: 'delivered' }[sellerStatus]
                            : null;
                        const nextActionLabels = { confirmed: 'Xác nhận đơn hàng', shipping: 'Xác nhận đang giao', delivered: 'Xác nhận đã giao thành công' };
                        const sellerItems = order.items.filter(item => item.sellerEmail === user.email);
                        return `
                            <article class="order-card">
                                <div class="order-heading"><strong>Đơn #${esc(order.id)}</strong><span class="status-pill">${esc(ORDER_STATUS_LABELS[sellerStatus] || ORDER_STATUS_LABELS.pending)}</span></div>
                                <ul class="order-timeline">
                                    <li>Đặt hàng: ${formatDateTime(order.createdAt)}</li>
                                    <li>${isPlatformPaymentConfirmed(order) ? `Admin xác nhận nền tảng nhận tiền: ${formatDateTime(order.paymentConfirmedAt)}` : 'Đang chờ admin xác nhận nền tảng nhận tiền'}</li>
                                    <li>${sellerStatus === 'delivered' ? `Shop giao hàng lúc ${formatDateTime((order.sellerDeliveredAt || {})[user.email] || order.deliveredAt)}` : 'Shop chưa giao hàng'}</li>
                                </ul>
                                <p>Người mua: <strong>${esc(order.customerName)}</strong> (${esc(order.customerEmail)}) · SĐT: ${esc(order.phone)}</p>
                                <p>Địa chỉ giao hàng: ${esc(order.address)}</p>
                                <p>Thanh toán: <strong>${esc(getPaymentStatusLabel(order))}</strong></p>
                                <ul class="order-product-snapshots">${sellerItems.map(item => `<li>${item.img ? `<img src="${esc(item.img)}" alt="">` : ''}<span><strong>${esc(item.name)}</strong>${item.description ? ` — ${esc(item.description)}` : ''}${item.size ? ` · Size ${esc(item.size)}` : ''}${item.color ? ` · Màu ${esc(item.color)}` : ''} · ${item.qty} sản phẩm · ${fmt(item.price * item.qty)}</span></li>`).join('')}</ul>
                                ${nextStatus && order.status !== 'cancelled' ? `<button type="button" class="btn-secondary" data-advance-seller-order="${esc(order.id)}" data-next-status="${nextStatus}">${nextActionLabels[nextStatus]}</button>` : `<p class="form-hint">${order.status === 'cancelled' ? 'Đơn hàng đã bị hủy.' : sellerStatus === 'delivered' ? 'Shop đã xác nhận giao hàng thành công.' : !isPlatformPaymentConfirmed(order) ? 'Đang chờ admin xác nhận nền tảng nhận tiền trước khi shop xử lý đơn.' : 'Không thể cập nhật trạng thái đơn hàng.'}</p>`}
                            </article>
                        `;
                    }).join('') : '<p class="empty-state">Chưa có đơn hàng chứa sản phẩm của bạn.</p>'}
                </section>` : ''}
                ${sellerTab === 'revenue' ? `<section class="dashboard-panel">
                    <h2>Hóa đơn và đối soát thanh toán</h2>
                    <p class="form-hint">Chỉ đơn admin xác nhận nền tảng đã nhận tiền và shop đã xác nhận giao hàng thành công mới đủ điều kiện đối soát; đây là dữ liệu demo, không phải giao dịch ngân hàng.</p>
                    <div class="seller-settlement-metrics">
                        <div><span>Doanh thu đủ điều kiện đối soát</span><strong>${fmt(completedGross)}</strong></div>
                        <div><span>Hoa hồng nền tảng (3%)</span><strong>${fmt(completedCommission)}</strong></div>
                        <div><span>Đã thanh toán (admin ghi nhận)</span><strong>${fmt(paidTotal)}</strong></div>
                        <div><span>Đang chờ thanh toán</span><strong>${fmt(payableTotal)}</strong></div>
                    </div>
                    <div class="table-wrap">
                        <table class="management-table settlement-table">
                            <thead><tr><th>Đơn</th><th>Sản phẩm của shop</th><th>Trạng thái</th><th>Thanh toán người mua</th><th>Doanh thu</th><th>Phí 3%</th><th>Seller nhận</th><th>Thanh toán</th></tr></thead>
                            <tbody>${settlements.length ? settlements.map(settlement => {
                                const payoutLabel = settlement.payout && settlement.payout.status === 'paid'
                                    ? `Đã thanh toán${settlement.payout.paidAt ? ` · ${new Date(settlement.payout.paidAt).toLocaleDateString('vi-VN')}` : ''}`
                                    : settlement.eligible ? 'Chờ admin thanh toán' : settlement.status === 'cancelled' ? 'Đã hủy' : settlement.status === 'delivered' && !isPlatformPaymentConfirmed(settlement.order) ? 'Chờ admin xác nhận nền tảng nhận tiền' : 'Chưa đủ điều kiện';
                                return `
                                    <tr>
                                        <td>#${esc(settlement.order.id)}</td>
                                        <td>${settlement.items.map(item => `${esc(item.name)}${item.size ? ` (size ${esc(item.size)})` : ''}${item.color ? ` (màu ${esc(item.color)})` : ''} × ${Number(item.qty || 0)}`).join('<br>')}</td>
                                        <td>${esc(ORDER_STATUS_LABELS[settlement.status] || settlement.status)}</td>
                                        <td>${esc(getPaymentStatusLabel(settlement.order))}</td>
                                        <td>${fmt(settlement.gross)}</td>
                                        <td>${fmt(settlement.commission)}</td>
                                        <td>${fmt(settlement.net)}</td>
                                        <td>${payoutLabel}</td>
                                    </tr>
                                `;
                            }).join('') : '<tr><td colspan="8">Shop chưa có hóa đơn.</td></tr>'}</tbody>
                        </table>
                    </div>
                </section>` : ''}
            `;

            const newProductForm = $('#seller-product-form', root);
            if (newProductForm) newProductForm.onsubmit = event => {
                event.preventDefault();
                let image;
                try {
                    image = new URL($('#seller-product-image').value.trim());
                } catch (error) {
                    alert('Vui lòng nhập đường dẫn ảnh hợp lệ.');
                    return;
                }
                if (!['http:', 'https:'].includes(image.protocol)) {
                    alert('Đường dẫn ảnh phải bắt đầu bằng http:// hoặc https://.');
                    return;
                }
                const product = {
                    id: Date.now(),
                    name: $('#seller-product-name').value.trim(),
                    description: $('#seller-product-description').value.trim(),
                    price: Number($('#seller-product-price').value),
                    salePrice: 0,
                    cat: $('#seller-product-category').value,
                    img: image.href,
                    sellerEmail: user.email,
                    approvalStatus: 'pending',
                    status: 'pending'
                };
                if (!product.name || !Number.isFinite(product.price) || product.price <= 0) {
                    alert('Vui lòng nhập tên và giá hợp lệ.');
                    return;
                }
                const catalog = getCatalog();
                catalog.unshift(product);
                save('legant_catalog', catalog);
                toast('Đã gửi sản phẩm chờ chủ sở hữu duyệt.');
                refreshSeller();
            };

            root.querySelectorAll('.seller-product-edit-form').forEach(form => {
                const imageInput = form.elements.image;
                const imagePreview = form.closest('.seller-product').querySelector('[data-seller-image-preview]');
                const imageMessage = form.closest('.seller-product').querySelector('[data-seller-image-message]');
                const showPreview = () => {
                    let imageUrl;
                    try {
                        imageUrl = new URL(imageInput.value.trim());
                    } catch (error) {
                        imagePreview.removeAttribute('src');
                        imagePreview.dataset.imageState = 'invalid';
                        imageMessage.textContent = 'Nhập một liên kết ảnh hợp lệ để xem trước.';
                        return;
                    }
                    if (!['http:', 'https:'].includes(imageUrl.protocol)) {
                        imagePreview.removeAttribute('src');
                        imagePreview.dataset.imageState = 'invalid';
                        imageMessage.textContent = 'Liên kết ảnh cần bắt đầu bằng http:// hoặc https://.';
                        return;
                    }
                    imagePreview.dataset.imageState = 'loading';
                    imageMessage.textContent = 'Đang tải ảnh xem trước…';
                    imagePreview.src = imageUrl.href;
                };
                imagePreview.onload = () => {
                    imagePreview.dataset.imageState = 'loaded';
                    imageMessage.textContent = '';
                };
                imagePreview.onerror = () => {
                    imagePreview.dataset.imageState = 'error';
                    imageMessage.textContent = 'Không tải được ảnh. Hãy dùng liên kết ảnh trực tiếp, không dùng đường dẫn trang sản phẩm.';
                };
                imageInput.addEventListener('input', showPreview);
                if (imagePreview.complete && imagePreview.naturalWidth > 0) {
                    imagePreview.dataset.imageState = 'loaded';
                    imageMessage.textContent = '';
                } else {
                    showPreview();
                }
                form.onsubmit = event => {
                    event.preventDefault();
                    const productId = Number(form.dataset.sellerProductForm);
                    const name = form.elements.name.value.trim();
                    const description = form.elements.description.value.trim();
                    const imageValue = imageInput.value.trim();
                    const price = Number(form.elements.price.value);
                    const salePrice = Number(form.elements.salePrice.value) || 0;
                    let imageUrl;
                    try {
                        imageUrl = new URL(imageValue);
                    } catch (error) {
                        toast('Vui lòng nhập đường dẫn ảnh hợp lệ.');
                        return;
                    }
                    const catalog = getCatalog();
                    const product = catalog.find(item => item.id === productId && item.sellerEmail === user.email);
                    if (!product) {
                        toast('Không thể cập nhật sản phẩm này.');
                        return;
                    }
                    if (!['http:', 'https:'].includes(imageUrl.protocol) ||
                        (imageValue !== product.img && imagePreview.dataset.imageState !== 'loaded') ||
                        !name || name.length > 100 || description.length > 1000 ||
                        !Number.isFinite(price) || price < 1000 ||
                        !Number.isFinite(salePrice) || salePrice < 0 ||
                        (salePrice > 0 && salePrice >= price)) {
                        toast('Kiểm tra liên kết ảnh xem trước, tên, mô tả và giá. Giá gốc tối thiểu 1.000 đ; giá khuyến mãi phải thấp hơn giá gốc.');
                        return;
                    }
                    if (product.approvalStatus !== 'approved' && product.approvalStatus !== 'pending') {
                        toast('Sản phẩm bị từ chối. Hãy gửi sản phẩm mới để được duyệt.');
                        return;
                    }
                    if (product.name === name && (product.description || '') === description && product.img === imageUrl.href &&
                        Number(product.price) === price && Number(product.salePrice || 0) === salePrice) {
                        toast('Sản phẩm chưa có thay đổi mới.');
                        return;
                    }
                    product.name = name;
                    product.description = description;
                    product.img = imageUrl.href;
                    product.price = price;
                    product.salePrice = salePrice;
                    save('legant_catalog', catalog);
                    toast('Đã cập nhật tên, mô tả và giá sản phẩm.');
                    refreshSeller();
                };
            });
        }

        root.onclick = event => {
            const target = event.target.closest('button');
            if (!target) return;
            const orderId = target.dataset.advanceSellerOrder;
            if (orderId) {
                const orders = getOrders();
                const order = orders.find(item => item.id === orderId && item.items.some(product => product.sellerEmail === user.email));
                const currentStatus = order && (order.sellerStatuses || {})[user.email] || 'pending';
                const allowedNextStatus = { pending: 'confirmed', confirmed: 'shipping', shipping: 'delivered' }[currentStatus];
                if (!order || order.status === 'cancelled' || !isPlatformPaymentConfirmed(order) || allowedNextStatus !== target.dataset.nextStatus) {
                    toast('Trạng thái đơn hàng đã thay đổi hoặc không thể cập nhật.');
                    refreshSeller();
                    return;
                }
                order.sellerStatuses = { ...(order.sellerStatuses || {}), [user.email]: allowedNextStatus };
                if (allowedNextStatus === 'delivered') recordSellerDelivery(order, [user.email]);
                order.status = allowedNextStatus;
                order.statusLabel = getOrderStatusLabel(order);
                save('legant_orders', orders);
                toast(`Đã cập nhật đơn hàng: ${ORDER_STATUS_LABELS[allowedNextStatus]}.`);
                refreshSeller();
                return;
            }
            const productId = Number(target.dataset.sellerToggle || target.dataset.sellerDelete);
            if (!productId) return;
            const catalog = getCatalog();
            const product = catalog.find(item => item.id === productId && item.sellerEmail === user.email);
            if (!product) return;
            if (target.dataset.sellerDelete) {
                if (!confirm('Xóa sản phẩm này?')) return;
                save('legant_catalog', catalog.filter(item => item.id !== productId));
                toast('Đã xóa sản phẩm.');
            } else if (product.approvalStatus === 'approved') {
                product.status = product.status === 'hidden' ? 'active' : 'hidden';
                save('legant_catalog', catalog);
                toast(product.status === 'hidden' ? 'Đã ẩn sản phẩm.' : 'Đã bật bán sản phẩm.');
            }
            refreshSeller();
        };

        refreshSeller();
    }

    function renderSellerShopPage() {
        const root = $('#seller-shop-root');
        if (!root) return;

        const email = new URLSearchParams(window.location.search).get('seller');
        const heading = $('#seller-shop-name');
        if (!email) {
            if (heading) heading.textContent = 'Không tìm thấy cửa hàng';
            root.innerHTML = '<p class="notice">Liên kết cửa hàng không hợp lệ. <a href="Bosuutap.html">Quay lại cửa hàng</a></p>';
            return;
        }

        const sellerEmail = email === 'official' ? DEFAULT_SELLER.email : email;
        const seller = getUsers().find(user => user.email === sellerEmail && user.role === 'seller');
        if (!seller) {
            if (heading) heading.textContent = 'Không tìm thấy cửa hàng';
            root.innerHTML = '<p class="notice">Cửa hàng này hiện không khả dụng. <a href="Bosuutap.html">Khám phá sản phẩm</a></p>';
            return;
        }

        if (heading) heading.textContent = seller.name;
        const products = getPublicCatalog().filter(product => product.sellerEmail === seller.email);
        const sellerContact = `<p class="seller-shop-email">Gmail: <a href="mailto:${encodeURIComponent(seller.email)}">${esc(seller.email)}</a></p>`;
        root.innerHTML = `
            <section class="seller-shop-intro">
                <span class="seller-shop-avatar" aria-hidden="true">L</span>
                <div><h2>${esc(seller.name)}</h2>${sellerContact}<p>${products.length} sản phẩm đang bán</p></div>
            </section>
            <section aria-label="Sản phẩm của người bán">
                <h2 class="seller-shop-products-title">Sản phẩm của shop</h2>
                <div class="product-grid seller-shop-grid">
                    ${products.length ? products.map(product => {
                        const hasSale = product.salePrice > 0;
                        const priceHtml = hasSale
                            ? `<span class="seller-shop-old-price">${fmt(product.price)}</span>${fmt(product.salePrice)}`
                            : fmt(product.price);
                        return `
                            <div class="product-card" data-product-detail="${product.id}" tabindex="0" aria-label="Xem chi tiết: ${esc(product.name)}">
                                <div class="product-img-box">
                                    <img src="${esc(product.img)}" alt="${esc(product.name)}" loading="lazy">
                                    ${hasSale ? '<span class="tag-sale">GIẢM GIÁ</span>' : ''}
                                </div>
                                <div class="product-info">
                                    <h3>${esc(product.name)}</h3>
                                    <p class="price">${priceHtml}</p>
                                    <div class="card-btn-group">
                                        <button type="button" class="btn-buy" data-open-product="${product.id}" data-purchase-intent="buy">Mua ngay</button>
                                        <button type="button" class="btn-add" data-open-product="${product.id}" data-purchase-intent="add">Thêm vào giỏ</button>
                                    </div>
                                </div>
                            </div>
                        `;
                    }).join('') : '<p class="empty-state">Shop chưa có sản phẩm nào đang bán.</p>'}
                </div>
            </section>
        `;
    }

    /* THANH TOÁN DEMO */
    function renderCheckoutPage() {
        const root = $('#checkout-root');
        if (!root) return;

        const user = Auth.current();
        if (!user || user.role !== 'user') {
            root.innerHTML = '<div class="notice">Đăng nhập bằng tài khoản người mua để đặt hàng. <a href="Dangnhap.html">Đăng nhập / đăng ký</a></div>';
            return;
        }

        const items = Cart.detailed();
        if (!items.length) {
            root.innerHTML = '<div class="notice">Giỏ hàng đang trống. <a href="Bosuutap.html">Chọn sản phẩm</a></div>';
            return;
        }
        if (items.some(item => !item.size || !item.color)) {
            root.innerHTML = '<div class="notice">Một số sản phẩm trong giỏ chưa có size hoặc màu. Quay lại giỏ hàng để kiểm tra, sau đó chọn lại sản phẩm nếu cần. <a href="Bosuutap.html">Quay lại cửa hàng</a></div>';
            return;
        }

        const total = Cart.subtotal();
        root.innerHTML = `
            <form id="checkout-form" class="checkout-form dashboard-panel">
                <h2>Thông tin nhận hàng</h2>
                <div class="form-group"><label for="checkout-name">Họ tên người nhận</label><input id="checkout-name" maxlength="100" value="${esc(user.name)}" required></div>
                <div class="form-group"><label for="checkout-phone">Số điện thoại</label><input id="checkout-phone" type="tel" pattern="[0-9]{9,11}" value="${esc(user.phone || '')}" required></div>
                <div class="form-group"><label for="checkout-address">Địa chỉ giao hàng</label><textarea id="checkout-address" rows="3" maxlength="500" required>${esc(user.address || '')}</textarea></div>
                <div class="form-group">
                    <label>Phương thức thanh toán</label>
                    <strong>Thanh toán trực tiếp cho nền tảng</strong>
                    <p class="form-hint">Bản Live Server chưa kết nối cổng thanh toán nên không thể nhận tiền thật. Admin chỉ xác nhận sau khi đối chiếu giao dịch ngoài hệ thống.</p>
                </div>
                <h3>Sản phẩm: ${items.map(item => `${esc(item.name)} (size ${esc(item.size)}, màu ${esc(item.color)}) × ${item.qty}`).join(', ')}</h3>
                <p class="order-total">Tổng thanh toán: ${fmt(total)}</p>
                <button class="btn-shop" type="submit">Xác nhận đặt hàng</button>
            </form>
        `;

        $('#checkout-form').addEventListener('input', () => {
            saveBuyerDetails(user, {
                name: $('#checkout-name').value,
                phone: $('#checkout-phone').value,
                address: $('#checkout-address').value
            });
        });

        $('#checkout-form').onsubmit = event => {
            event.preventDefault();
            saveBuyerDetails(user, {
                name: $('#checkout-name').value,
                phone: $('#checkout-phone').value,
                address: $('#checkout-address').value
            });
            const order = {
                id: `LG${Date.now()}`,
                customerEmail: user.email,
                customerName: $('#checkout-name').value.trim(),
                phone: $('#checkout-phone').value.trim(),
                address: $('#checkout-address').value.trim(),
                items: items.map(item => ({
                    id: item.id,
                    name: item.name,
                    description: item.description || '',
                    img: item.img,
                    size: item.size,
                    color: item.color,
                    qty: item.qty,
                    price: item.activePrice,
                    sellerEmail: item.sellerEmail || ''
                })),
                total,
                sellerStatuses: Object.fromEntries([...new Set(items.map(item => item.sellerEmail).filter(Boolean))].map(sellerEmail => [sellerEmail, 'pending'])),
                paymentMethod: 'Thanh toán trực tiếp cho nền tảng (mô phỏng)',
                paymentStatusCode: 'pending',
                paymentStatus: 'Chờ admin xác nhận nền tảng đã nhận tiền',
                status: 'pending',
                statusLabel: 'Chờ xác nhận',
                trackingCode: '',
                createdAt: new Date().toISOString()
            };
            const orders = getOrders();
            orders.push(order);
            save('legant_orders', orders);
            Cart.clear();
            toast('Đã tạo đơn hàng.');
            window.location.href = 'Dangnhap.html';
        };
    }

    /* TRANG GIỎ HÀNG */
    function renderCartPage() {
        const root = $('#cart-root');
        if (!root) return;
        const items = Cart.detailed();
        if (!items.length) {
            const user = Auth.current();
            const message = user
                ? 'Giỏ hàng của tài khoản này đang trống.'
                : 'Bạn cần đăng nhập để xem và lưu giỏ hàng riêng của mình.';
            const accountLink = user ? '' : '<a class="btn-shop" href="Dangnhap.html" style="margin:15px 8px 0;">Đăng nhập</a>';
            root.innerHTML = `<div style="text-align:center; padding:50px; background:#fff; border:1px solid #e5dfd5; border-radius:8px;"><p>${message}</p>${accountLink}<a class="btn-shop" href="Bosuutap.html" style="margin:15px 8px 0;">Khám Phá Bộ Sưu Tập</a></div>`;
            return;
        }
        const sub = Cart.subtotal();
        root.innerHTML = `
            <p class="form-hint">Giỏ hàng này thuộc tài khoản ${esc(Auth.current().email)}.</p>
            <div class="cart-layout">
                <div class="cart-list">
                    ${items.map(it => `
                        <div class="cart-item">
                            <div class="cart-thumb"><img src="${it.img}" alt=""></div>
                            <div class="cart-detail">
                                <h3>${esc(it.name)}</h3>
                                <label class="cart-size-label">Size
                                    <select data-cart-size="${it.id}" data-old-size="${esc(it.size)}" data-cart-color="${esc(it.color)}">
                                        ${it.size ? '' : '<option value="">-- Chọn size --</option>'}
                                        ${getProductSizes(it).map(size => `<option value="${size}" ${it.size === size ? 'selected' : ''}>${size}</option>`).join('')}
                                    </select>
                                </label>
                                <label class="cart-size-label">Màu
                                    <select data-cart-color-select="${it.id}" data-cart-size-value="${esc(it.size)}" data-old-color="${esc(it.color)}">
                                        <option value="">-- Chọn màu --</option>
                                        ${PRODUCT_COLORS.map(color => `<option value="${esc(color.name)}" ${it.color === color.name ? 'selected' : ''}>${esc(color.name)}</option>`).join('')}
                                    </select>
                                </label>
                                <p style="font-size:13px; color:var(--muted);">${fmt(it.activePrice)}</p>
                            </div>
                            <div class="qty">
                                <button type="button" data-dec="${it.id}" data-size="${esc(it.size)}" data-color="${esc(it.color)}">−</button>
                                <span>${it.qty}</span>
                                <button type="button" data-inc="${it.id}" data-size="${esc(it.size)}" data-color="${esc(it.color)}">+</button>
                            </div>
                            <div class="cart-line">
                                <strong>${fmt(it.activePrice * it.qty)}</strong>
                                <button type="button" style="background:none; border:none; color:var(--sale); cursor:pointer; font-size:12px; text-decoration:underline;" data-remove="${it.id}" data-size="${esc(it.size)}" data-color="${esc(it.color)}">Xóa</button>
                            </div>
                        </div>
                    `).join('')}
                </div>
                <div class="summary">
                    <h3 style="margin-bottom:15px; font-size:18px;">Tóm Tắt Đơn Hàng</h3>
                    <div class="sum-row"><span>Tạm tính</span><span>${fmt(sub)}</span></div>
                    <div class="sum-row"><span>Phí giao hàng</span><span>Miễn phí</span></div>
                    <div class="sum-total"><span>Tổng cộng</span><span>${fmt(sub)}</span></div>
                    <a class="btn-shop btn-block checkout-link" href="Thanhtoan.html">TIẾN HÀNH THANH TOÁN</a>
                </div>
            </div>
        `;

        root.onchange = event => {
            const select = event.target.closest('[data-cart-size]');
            if (select) {
                Cart.setSize(Number(select.dataset.cartSize), select.dataset.oldSize || '', select.dataset.cartColor || '', select.value);
                renderCartPage();
                return;
            }
            const colorSelect = event.target.closest('[data-cart-color-select]');
            if (colorSelect && colorSelect.value) {
                Cart.setColor(Number(colorSelect.dataset.cartColorSelect), colorSelect.dataset.cartSizeValue || '', colorSelect.dataset.oldColor || '', colorSelect.value);
                renderCartPage();
            }
        };
        root.onclick = e => {
            const t = e.target.closest('button');
            if (!t) return;
            const id = Number(t.dataset.inc || t.dataset.dec || t.dataset.remove);
            const size = t.dataset.size || '';
            const color = t.dataset.color || '';
            const getCur = () => (Cart.get().find(x => x.id === id && (x.size || '') === size && (x.color || '') === color) || { qty: 0 }).qty;
            if (t.dataset.inc) Cart.setQty(id, size, color, getCur() + 1);
            else if (t.dataset.dec) Cart.setQty(id, size, color, getCur() - 1);
            else if (t.dataset.remove) Cart.remove(id, size, color);
            renderCartPage();
        };
    }

    /* INITIALIZATION */
    try {
        localStorage.removeItem('legant_cart');
    } catch (error) {
        console.error('Không thể xóa giỏ hàng dùng chung cũ khỏi trình duyệt.', error);
    }
    buildNav();
    const initialSearch = norm(new URLSearchParams(window.location.search).get('q') || '');
    filterAndRenderCollection(initialSearch, 1);
    renderCategoryProducts(initialSearch);
    bindButtons();
    renderAuthPage();
    renderAdminPage();
    renderSellerPage();
    renderSellerShopPage();
    renderCartPage();
    renderCheckoutPage();
})();