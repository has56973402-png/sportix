import React, { useMemo, useState } from 'react';
import './App.css';

const products = [
  {
    id: 1,
    name: 'Dri-FIT Performans Tişört',
    brand: 'NIKE',
    category: 'Erkek Spor Giyim',
    price: 899,
    oldPrice: 1499,
    discount: 40,
    rating: 4.8,
    reviews: 1240,
    image: 'https://images.unsplash.com/photo-1521572163474-6864f9cf17ab?auto=format&fit=crop&w=900&q=85',
    tag: 'Çok Satan',
    color: 'Siyah',
  },
  {
    id: 2,
    name: 'Essentials Kapüşonlu Sweatshirt',
    brand: 'ADIDAS',
    category: 'Kadın Spor Giyim',
    price: 1299,
    oldPrice: 1999,
    discount: 35,
    rating: 4.7,
    reviews: 852,
    image: 'https://images.unsplash.com/photo-1556821840-3a63f95609a7?auto=format&fit=crop&w=900&q=85',
    tag: 'Yeni Sezon',
    color: 'Gri',
  },
  {
    id: 3,
    name: 'Training Eşofman Altı',
    brand: 'PUMA',
    category: 'Erkek Spor Giyim',
    price: 1189,
    oldPrice: 1699,
    discount: 30,
    rating: 4.8,
    reviews: 576,
    image: 'https://images.unsplash.com/photo-1552902865-b72c031ac5ea?auto=format&fit=crop&w=900&q=85',
    color: 'Siyah',
  },
  {
    id: 4,
    name: 'Air Motion Spor Ayakkabı',
    brand: 'NIKE',
    category: 'Spor Ayakkabı',
    price: 2199,
    oldPrice: 3999,
    discount: 45,
    rating: 4.9,
    reviews: 2103,
    image: 'https://images.unsplash.com/photo-1542291026-7eec264c27ff?auto=format&fit=crop&w=900&q=85',
    tag: 'Favori',
    color: 'Beyaz / Kırmızı',
  },
  {
    id: 5,
    name: 'Active Destekli Spor Sütyeni',
    brand: 'UNDER ARMOUR',
    category: 'Kadın Spor Giyim',
    price: 839,
    oldPrice: 1399,
    discount: 40,
    rating: 4.8,
    reviews: 618,
    image: 'https://images.unsplash.com/photo-1506629905607-d9f8e3b3d4b4?auto=format&fit=crop&w=900&q=85',
    color: 'Pembe',
  },
  {
    id: 6,
    name: 'Lightweight Şişme Mont',
    brand: 'COLUMBIA',
    category: 'Mont & Ceket',
    price: 2599,
    oldPrice: 3999,
    discount: 35,
    rating: 4.7,
    reviews: 472,
    image: 'https://images.unsplash.com/photo-1544923246-77307dd654cb?auto=format&fit=crop&w=900&q=85',
    color: 'Siyah',
  },
  {
    id: 7,
    name: 'Sport Günlük Sırt Çantası',
    brand: 'PUMA',
    category: 'Spor Çantaları',
    price: 749,
    oldPrice: 999,
    discount: 25,
    rating: 4.6,
    reviews: 293,
    image: 'https://images.unsplash.com/photo-1553062407-98eeb64c6a62?auto=format&fit=crop&w=900&q=85',
    color: 'Siyah',
  },
  {
    id: 8,
    name: 'Pro Antrenman Eldiveni',
    brand: 'SPORTIX',
    category: 'Spor Ekipmanları',
    price: 399,
    oldPrice: 599,
    discount: 33,
    rating: 4.5,
    reviews: 186,
    image: 'https://images.unsplash.com/photo-1583454110551-21f2fa2afe61?auto=format&fit=crop&w=900&q=85',
    color: 'Siyah',
  },
];

const categories = [
  { label: 'Tümü', icon: '✦' },
  { label: 'Erkek Spor Giyim', icon: '◉' },
  { label: 'Kadın Spor Giyim', icon: '◌' },
  { label: 'Spor Ayakkabı', icon: '⌁' },
  { label: 'Mont & Ceket', icon: '♧' },
  { label: 'Spor Çantaları', icon: '▱' },
  { label: 'Spor Ekipmanları', icon: '⌁' },
];

function Icon({ name, size = 20, strokeWidth = 1.8 }) {
  const common = { width: size, height: size, viewBox: '0 0 24 24', fill: 'none', stroke: 'currentColor', strokeWidth, strokeLinecap: 'round', strokeLinejoin: 'round', 'aria-hidden': true };
  const paths = {
    search: <><circle cx="10.8" cy="10.8" r="6.8" /><path d="m16 16 5 5" /></>,
    user: <><circle cx="12" cy="8" r="3.5" /><path d="M4.5 21c.8-4 3.2-6 7.5-6s6.7 2 7.5 6" /></>,
    heart: <path d="M20.8 8.8c0 5.2-8.8 10.4-8.8 10.4S3.2 14 3.2 8.8A4.5 4.5 0 0 1 12 6.4a4.5 4.5 0 0 1 8.8 2.4Z" />,
    bag: <><path d="M5 8h14l1 13H4L5 8Z" /><path d="M9 9V6a3 3 0 0 1 6 0v3" /></>,
    truck: <><path d="M3 6h11v12H3zM14 10h4l3 3v5h-7z" /><circle cx="7.5" cy="19" r="1.7" /><circle cx="17.5" cy="19" r="1.7" /></>,
    shield: <><path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10Z" /><path d="m9 12 2 2 4-4" /></>,
    refresh: <><path d="M20 7v5h-5M4 17v-5h5" /><path d="M5.7 9a7 7 0 0 1 11.7-2L20 12M4 12l2.6 5a7 7 0 0 0 11.7-2" /></>,
    arrow: <><path d="M4 12h15M13 6l6 6-6 6" /></>,
    menu: <><path d="M3 6h18M3 12h18M3 18h18" /></>,
    close: <><path d="m18 6-12 12M6 6l12 12" /></>,
    plus: <><path d="M12 5v14M5 12h14" /></>,
    minus: <path d="M5 12h14" />,
    trash: <><path d="M3 6h18M8 6V4h8v2M19 6l-1 15H6L5 6M10 11v6M14 11v6" /></>,
    check: <path d="m5 12 4 4L19 6" />,
    chevron: <path d="m6 9 6 6 6-6" />,
  };
  return <svg {...common}>{paths[name] || null}</svg>;
}

const money = (value) => new Intl.NumberFormat('tr-TR', { style: 'currency', currency: 'TRY', maximumFractionDigits: 0 }).format(value);

export default function App() {
  const [activeCategory, setActiveCategory] = useState('Tümü');
  const [search, setSearch] = useState('');
  const [favorites, setFavorites] = useState([]);
  const [cart, setCart] = useState([]);
  const [cartOpen, setCartOpen] = useState(false);
  const [favoritesOnly, setFavoritesOnly] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [toast, setToast] = useState('');

  const visibleProducts = useMemo(() => products.filter((product) => {
    const matchesCategory = activeCategory === 'Tümü' || product.category === activeCategory;
    const query = search.trim().toLocaleLowerCase('tr-TR');
    const matchesSearch = !query || `${product.name} ${product.brand} ${product.category}`.toLocaleLowerCase('tr-TR').includes(query);
    const matchesFavorites = !favoritesOnly || favorites.includes(product.id);
    return matchesCategory && matchesSearch && matchesFavorites;
  }), [activeCategory, search, favorites, favoritesOnly]);

  const cartCount = cart.reduce((total, item) => total + item.quantity, 0);
  const cartTotal = cart.reduce((total, item) => total + item.price * item.quantity, 0);

  const notify = (message) => {
    setToast(message);
    window.clearTimeout(notify.timer);
    notify.timer = window.setTimeout(() => setToast(''), 2200);
  };

  const addToCart = (product) => {
    setCart((current) => {
      const found = current.find((item) => item.id === product.id);
      return found
        ? current.map((item) => item.id === product.id ? { ...item, quantity: item.quantity + 1 } : item)
        : [...current, { ...product, quantity: 1 }];
    });
    notify('Ürün sepetine eklendi.');
  };

  const changeQuantity = (id, amount) => {
    setCart((current) => current
      .map((item) => item.id === id ? { ...item, quantity: item.quantity + amount } : item)
      .filter((item) => item.quantity > 0));
  };

  const toggleFavorite = (id) => {
    setFavorites((current) => current.includes(id) ? current.filter((item) => item !== id) : [...current, id]);
  };

  const chooseCategory = (category) => {
    setActiveCategory(category);
    setFavoritesOnly(false);
    setMobileMenuOpen(false);
    document.getElementById('products')?.scrollIntoView({ behavior: 'smooth', block: 'start' });
  };

  return (
    <div className="storefront">
      <div className="top-strip">
        <div className="top-strip-inner">
          <span><Icon name="truck" size={19} /> 750 TL ve üzeri ücretsiz kargo</span>
          <span><Icon name="shield" size={19} /> Güvenli ödeme</span>
          <span><Icon name="refresh" size={19} /> 14 gün kolay iade</span>
        </div>
      </div>

      <header className="site-header">
        <div className="header-main page-width">
          <button className="mobile-menu-button icon-button" aria-label="Menüyü aç" onClick={() => setMobileMenuOpen(!mobileMenuOpen)}>
            <Icon name="menu" size={23} />
          </button>
          <a className="brand-logo" href="#top" onClick={() => { setActiveCategory('Tümü'); setFavoritesOnly(false); }}>
            <span className="brand-mark">S</span>
            <span className="brand-name">SPORTIX<small>MOVE BETTER.</small></span>
          </a>
          <div className="header-benefits">
            <div><Icon name="truck" size={23} /><span><b>Ücretsiz Kargo</b><small>750 TL ve üzeri</small></span></div>
            <div><Icon name="shield" size={23} /><span><b>Güvenli Ödeme</b><small>Korunan alışveriş</small></span></div>
            <div><Icon name="refresh" size={23} /><span><b>Kolay İade</b><small>14 gün içinde</small></span></div>
          </div>
          <div className="header-actions">
            <button className="header-action account-action" onClick={() => notify('Üyelik alanı yakında aktif olacak.')}><Icon name="user" size={21} /><span>Hesabım</span></button>
            <button className={`icon-button ${favoritesOnly ? 'is-active' : ''}`} aria-label="Favoriler" onClick={() => { setFavoritesOnly(!favoritesOnly); setActiveCategory('Tümü'); document.getElementById('products')?.scrollIntoView({ behavior: 'smooth' }); }}>
              <Icon name="heart" size={23} /><span className="action-count">{favorites.length}</span>
            </button>
            <button className="icon-button cart-trigger" aria-label="Sepet" onClick={() => setCartOpen(true)}>
              <Icon name="bag" size={23} /><span className="cart-count">{cartCount}</span>
            </button>
          </div>
        </div>

        <div className="nav-row">
          <div className="page-width nav-inner">
            <button className="all-categories" onClick={() => chooseCategory('Tümü')}><Icon name="menu" size={18} /> Tüm Kategoriler <Icon name="chevron" size={16} /></button>
            <nav className={mobileMenuOpen ? 'main-nav is-open' : 'main-nav'}>
              <button className={activeCategory === 'Tümü' && !favoritesOnly ? 'nav-link active' : 'nav-link'} onClick={() => chooseCategory('Tümü')}>Anasayfa</button>
              <button className="nav-link" onClick={() => chooseCategory('Erkek Spor Giyim')}>Erkek</button>
              <button className="nav-link" onClick={() => chooseCategory('Kadın Spor Giyim')}>Kadın</button>
              <button className="nav-link" onClick={() => chooseCategory('Spor Ayakkabı')}>Ayakkabı</button>
              <button className="nav-link" onClick={() => chooseCategory('Spor Ekipmanları')}>Ekipmanlar</button>
              <button className="nav-link sale-link" onClick={() => { setActiveCategory('Tümü'); setFavoritesOnly(false); setSearch(''); document.getElementById('products')?.scrollIntoView({ behavior: 'smooth' }); }}>İndirimler</button>
            </nav>
            <label className="search-box">
              <input value={search} onChange={(event) => { setSearch(event.target.value); setFavoritesOnly(false); }} placeholder="Ürün ara..." aria-label="Ürün ara" />
              <Icon name="search" size={21} />
            </label>
          </div>
        </div>
      </header>

      <main id="top">
        <section className="hero page-width">
          <div className="hero-backdrop" />
          <div className="hero-content">
            <span className="eyebrow"><i /> HAREKETE GEÇ</span>
            <h1>SPORUN<br /><em>ENERJİSİ SENİNLE!</em></h1>
            <p>Performansını artıracak en iyi spor giyim<br className="desktop-break" /> ürünleri şimdi Sportix'te.</p>
            <button className="primary-button" onClick={() => chooseCategory('Tümü')}>Alışverişe Başla <Icon name="arrow" size={18} /></button>
          </div>
          <div className="hero-side-copy">DAHA AKTİF.<br />DAHA GÜÇLÜ.<br /><strong>DAHA MUTLU.</strong></div>
          <div className="hero-bottom-note"><span /> Yeni sezon koleksiyonu</div>
        </section>

        <section className="category-strip page-width" aria-label="Ürün kategorileri">
          {categories.map((category) => (
            <button key={category.label} className={activeCategory === category.label && !favoritesOnly ? 'category-tile selected' : 'category-tile'} onClick={() => chooseCategory(category.label)}>
              <span className="category-symbol">{category.icon}</span>
              <span>{category.label === 'Tümü' ? 'Tüm Ürünler' : category.label}</span>
            </button>
          ))}
        </section>

        <section className="products-section page-width" id="products">
          <div className="section-heading">
            <div>
              <span className="section-kicker">SPORTIX SEÇKİSİ</span>
              <h2>{favoritesOnly ? 'Favori Ürünlerin' : activeCategory === 'Tümü' ? 'Öne Çıkan Ürünler' : activeCategory}</h2>
              <p>{visibleProducts.length} ürün listeleniyor</p>
            </div>
            <button className="text-link" onClick={() => { setActiveCategory('Tümü'); setFavoritesOnly(false); setSearch(''); }}>Tüm Ürünleri Gör <Icon name="arrow" size={17} /></button>
          </div>

          {visibleProducts.length > 0 ? (
            <div className="product-grid">
              {visibleProducts.map((product) => (
                <article className="product-card" key={product.id}>
                  <div className="product-image-wrap">
                    <img src={product.image} alt={product.name} loading="lazy" />
                    {product.discount && <span className="discount-badge">%{product.discount} İndirim</span>}
                    {product.tag && <span className="product-tag">{product.tag}</span>}
                    <button className={`favorite-button ${favorites.includes(product.id) ? 'selected' : ''}`} aria-label="Favorilere ekle" onClick={() => toggleFavorite(product.id)}>
                      <Icon name="heart" size={20} />
                    </button>
                    <button className="quick-add" onClick={() => addToCart(product)}>+ Sepete Ekle</button>
                  </div>
                  <div className="product-info">
                    <span className="product-brand">{product.brand}</span>
                    <h3>{product.name}</h3>
                    <div className="rating"><span>★★★★★</span><small>{product.rating} ({product.reviews.toLocaleString('tr-TR')})</small></div>
                    <div className="price-row"><del>{money(product.oldPrice)}</del><strong>{money(product.price)}</strong></div>
                  </div>
                </article>
              ))}
            </div>
          ) : (
            <div className="empty-state"><span>⌕</span><h3>Aradığın ürün bulunamadı</h3><p>Başka bir kelime deneyebilir veya tüm ürünlere göz atabilirsin.</p><button className="primary-button" onClick={() => { setSearch(''); setFavoritesOnly(false); setActiveCategory('Tümü'); }}>Tüm Ürünleri Göster</button></div>
          )}
        </section>

        <section className="promo-band page-width">
          <div><span>SPORTIX CLUB</span><h2>Hedeflerine<br /><em>bir adım daha yakın.</em></h2><p>Yeni sezon ürünlerinde fırsatları kaçırma.</p></div>
          <button className="outline-button" onClick={() => chooseCategory('Spor Ekipmanları')}>Koleksiyonu Keşfet <Icon name="arrow" size={17} /></button>
          <div className="promo-watermark">S</div>
        </section>
      </main>

      <footer className="site-footer">
        <div className="page-width footer-inner">
          <a className="brand-logo footer-logo" href="#top"><span className="brand-mark">S</span><span className="brand-name">SPORTIX<small>MOVE BETTER.</small></span></a>
          <p>Hareketin gücünü keşfet. Her gün daha iyiye.</p>
          <span className="copyright">© 2026 Sportix. Tüm hakları saklıdır.</span>
        </div>
      </footer>

      {cartOpen && <div className="drawer-backdrop" onClick={() => setCartOpen(false)}>
        <aside className="cart-drawer" onClick={(event) => event.stopPropagation()}>
          <div className="drawer-header"><div><span>ALIŞVERİŞ</span><h2>Sepetim ({cartCount})</h2></div><button className="icon-button" aria-label="Sepeti kapat" onClick={() => setCartOpen(false)}><Icon name="close" size={22} /></button></div>
          {cart.length ? <>
            <div className="cart-items">{cart.map((item) => <div className="cart-item" key={item.id}>
              <img src={item.image} alt={item.name} />
              <div className="cart-item-info"><span>{item.brand}</span><h3>{item.name}</h3><strong>{money(item.price)}</strong><div className="quantity-control"><button onClick={() => changeQuantity(item.id, -1)} aria-label="Adet azalt"><Icon name="minus" size={14} /></button><b>{item.quantity}</b><button onClick={() => changeQuantity(item.id, 1)} aria-label="Adet artır"><Icon name="plus" size={14} /></button></div></div>
              <button className="remove-item" aria-label="Ürünü sil" onClick={() => setCart((current) => current.filter((entry) => entry.id !== item.id))}><Icon name="trash" size={17} /></button>
            </div>)}</div>
            <div className="cart-summary"><div><span>Ara toplam</span><strong>{money(cartTotal)}</strong></div><small>Kargo ücreti ödeme adımında hesaplanır.</small><button className="checkout-button" onClick={() => notify('Demo mağaza: ödeme altyapısı henüz bağlı değil.')}>Ödemeye Geç <Icon name="arrow" size={18} /></button></div>
          </> : <div className="empty-cart"><Icon name="bag" size={42} /><h3>Sepetin şu an boş</h3><p>Beğendiğin ürünleri sepete ekleyerek alışverişe başlayabilirsin.</p><button className="primary-button" onClick={() => setCartOpen(false)}>Alışverişe Devam Et</button></div>}
        </aside>
      </div>}

      {toast && <div className="toast"><Icon name="check" size={18} /> {toast}</div>}
    </div>
  );
}
