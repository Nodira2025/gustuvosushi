const products = [
    {
        id: 1,
        name: "Philas Rolls",
        category: "rolls",
        price: 8500,
        desc: "Salmón rosado, queso crema y palta. Cubierto de sésamo.",
        img: "https://images.unsplash.com/photo-1579871494447-9811cf80d66c?auto=format&fit=crop&w=500&q=80"
    },
    {
        id: 2,
        name: "Hot Rolls",
        category: "rolls",
        price: 9200,
        desc: "Roll frito relleno de salmón, queso crema y cebollín. Rebozado en panko.",
        img: "https://images.unsplash.com/photo-1617196034796-73dfa7b1fd56?auto=format&fit=crop&w=500&q=80"
    },
    {
        id: 3,
        name: "Combo Feel (15 pzs)",
        category: "combos",
        price: 15500,
        desc: "Variedad de rolls clásicos y especiales. Ideal para compartir.",
        img: "https://images.unsplash.com/photo-1553621042-f6e147245754?auto=format&fit=crop&w=500&q=80"
    },
    {
        id: 4,
        name: "Combo Premium (30 pzs)",
        category: "combos",
        price: 28000,
        desc: "Nuestra mejor selección de nigiris, sashimis y rolls especiales.",
        img: "https://images.unsplash.com/photo-1611143669185-af224c5e3252?auto=format&fit=crop&w=500&q=80"
    },
    {
        id: 5,
        name: "Gyozas (6 pzs)",
        category: "entradas",
        price: 4500,
        desc: "Empanaditas japonesas de cerdo y vegetales al vapor y selladas.",
        img: "https://images.unsplash.com/photo-1541014741259-de529411b96a?auto=format&fit=crop&w=500&q=80"
    },
    {
        id: 6,
        name: "Langostinos Rebozados",
        category: "entradas",
        price: 6800,
        desc: "Langostinos frescos en panko con salsa agridulce.",
        img: "https://images.unsplash.com/photo-1562158071-27b675b97d3f?auto=format&fit=crop&w=500&q=80"
    }
];

const productGrid = document.getElementById('product-grid');
const filterBtns = document.querySelectorAll('.filter-btn');

function renderProducts(filteredList) {
    productGrid.innerHTML = '';
    filteredList.forEach(product => {
        const card = document.createElement('div');
        card.className = `product-card ${product.category}`;
        card.innerHTML = `
            <div class="product-img">
                <img src="${product.img}" alt="${product.name}">
            </div>
            <div class="product-info">
                <h3 class="product-name">${product.name}</h3>
                <p class="product-desc">${product.desc}</p>
                <div class="product-footer">
                    <span class="product-price">$${product.price.toLocaleString('es-AR')}</span>
                    <button class="btn-cart" onclick="orderWhatsApp('${product.name}', ${product.price})">
                        <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M6 2 3 6v14a2 2 0 0 0 2 2h14a2 2 0 0 0 2-2V6l-3-4Z"/><path d="M3 6h18"/><path d="M16 10a4 4 0 0 1-8 0"/></svg>
                    </button>
                </div>
            </div>
        `;
        productGrid.appendChild(card);
    });
}

function orderWhatsApp(name, price) {
    const phone = "543816490060";
    const message = `Hola SushiFeel! Quiero pedir: ${name} - $${price.toLocaleString('es-AR')}`;
    const url = `https://wa.me/${phone}?text=${encodeURIComponent(message)}`;
    window.open(url, '_blank');
}

filterBtns.forEach(btn => {
    btn.addEventListener('click', () => {
        // Update active button
        filterBtns.forEach(b => b.classList.remove('active'));
        btn.classList.add('active');

        const filter = btn.dataset.filter;
        if (filter === 'all') {
            renderProducts(products);
        } else {
            const filtered = products.filter(p => p.category === filter);
            renderProducts(filtered);
        }
    });
});

// Initial render
renderProducts(products);

// Header background change on scroll
window.addEventListener('scroll', () => {
    const header = document.querySelector('.header');
    if (window.scrollY > 50) {
        header.style.background = 'rgba(0, 0, 0, 0.95)';
    } else {
        header.style.background = 'rgba(0, 0, 0, 0.8)';
    }
});
