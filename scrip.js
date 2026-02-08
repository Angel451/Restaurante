const platos = [
    { 
        nombre: "PULPO CRIO-GEN", 
        cat: "mar", 
        precio: "32€", 
        desc: "Tentáculo de pulpo braseado, espuma de patata violeta y aire de mar con nitrógeno.",
        img: "https://images.unsplash.com/photo-1551248429-40975aa4de74?w=500" 
    },
    { 
        nombre: "WAGYU NEBULA", 
        cat: "tierra", 
        precio: "55€", 
        desc: "Corte A5 ahumado en mesa con madera de cerezo y ceniza de puerro.",
        img: "https://images.unsplash.com/photo-1544025162-d76694265947?w=500" 
    },
    { 
        nombre: "HUERTO FLUOR", 
        cat: "huerto", 
        precio: "18€", 
        desc: "Mini vegetales orgánicos, tierra de setas shiitake y emulsión de clorofila.",
        img: "https://images.unsplash.com/photo-1547592166-23ac45744acd?w=500" 
    },
    { 
        nombre: "BACALAO CIAN", 
        cat: "mar", 
        precio: "29€", 
        desc: "Confuso en aceite de vainilla, perlas de tapioca azul y crujiente de alga nori.",
        img: "https://images.unsplash.com/photo-1534604973900-c41ab4c5e636?w=500" 
    },
    { 
        nombre: "ESFERA DE CRISTAL", 
        cat: "postres", 
        precio: "15€", 
        desc: "Azúcar soplado relleno de mousse de lichi y corazón de frambuesa ácida.",
        img: "https://images.unsplash.com/photo-1563805042-7684c019e1cb?w=500" 
    },
    { 
        nombre: "CORDERO ECLIPSE", 
        cat: "tierra", 
        precio: "34€", 
        desc: "Costillar a baja temperatura con costra de carbón vegetal y jugo de moras.",
        img: "https://images.unsplash.com/photo-1529692236671-f1f6e9460272?w=500" 
    },
    { 
        nombre: "RISOTTO ELÉCTRICO", 
        cat: "huerto", 
        precio: "24€", 
        desc: "Arroz carnaroli, flores eléctricas (Szechuan Buttons) y queso pecorino trufado.",
        img: "https://images.unsplash.com/photo-1476124369491-e7addf5db371?w=500" 
    },
    { 
        nombre: "TÁRTAR DE ATÚN UV", 
        cat: "mar", 
        precio: "26€", 
        desc: "Atún rojo, yema curada en soja, aguacate osmotizado y sésamo negro.",
        img: "https://images.unsplash.com/photo-1546069901-ba9599a7e63c?w=500" 
    },
    { 
        nombre: "BOMBA DE NEÓN", 
        cat: "postres", 
        precio: "12€", 
        desc: "Ganache de chocolate blanco y té matcha que brilla bajo luz ultravioleta.",
        img: "https://images.unsplash.com/photo-1551024601-bec78aea704b?w=500" 
    }
];

const grid = document.getElementById('menu-grid');

function renderMenu(filtro = 'todos') {
    grid.innerHTML = '';
    const filtrados = filtro === 'todos' ? platos : platos.filter(p => p.cat === filtro);

    filtrados.forEach((p, index) => {
        const div = document.createElement('div');
        div.className = 'food-card';
        div.style.animation = `fadeInUp 0.6s ease forwards ${index * 0.1}s`;
        
        div.innerHTML = `
            <img src="${p.img}" alt="${p.nombre}">
            <h3>${p.nombre}</h3>
            <p>${p.desc}</p>
            <div style="display:flex; justify-content:space-between; align-items:center; margin-top:20px;">
                <span style="color:var(--cian); font-weight:800; font-size:1.2rem;">${p.precio}</span>
                <button class="btn-fire-cta" style="padding: 8px 15px; font-size:0.7rem;">PEDIR</button>
            </div>
        `;
        grid.appendChild(div);
    });
}

// Lógica de filtros
document.querySelectorAll('.btn-food-filter').forEach(btn => {
    btn.addEventListener('click', (e) => {
        document.querySelector('.btn-food-filter.active').classList.remove('active');
        e.target.classList.add('active');
        renderMenu(e.target.dataset.filter);
    });
});

window.onload = () => renderMenu();