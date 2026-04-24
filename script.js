// ========== NAVBAR ==========
const navbar = document.getElementById('navbar');
const menuToggle = document.getElementById('menuToggle');
const navLinks = document.getElementById('navLinks');

window.addEventListener('scroll', () => {
    navbar.classList.toggle('scrolled', window.scrollY > 50);
});

menuToggle.addEventListener('click', () => {
    menuToggle.classList.toggle('active');
    navLinks.classList.toggle('open');
});

document.querySelectorAll('.nav-links a').forEach(link => {
    link.addEventListener('click', () => {
        menuToggle.classList.remove('active');
        navLinks.classList.remove('open');
    });
});

// Active nav link on scroll
const sections = document.querySelectorAll('section[id]');
window.addEventListener('scroll', () => {
    const scrollY = window.scrollY + 100;
    sections.forEach(section => {
        const top = section.offsetTop;
        const height = section.offsetHeight;
        const id = section.getAttribute('id');
        const link = document.querySelector(`.nav-links a[href="#${id}"]`);
        if (link) {
            link.classList.toggle('active', scrollY >= top && scrollY < top + height);
        }
    });
});

// ========== SCROLL REVEAL ==========
const revealElements = document.querySelectorAll('.reveal');
const revealObserver = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
        if (entry.isIntersecting) {
            entry.target.classList.add('visible');
        }
    });
}, { threshold: 0.1, rootMargin: '0px 0px -50px 0px' });

revealElements.forEach(el => revealObserver.observe(el));

// ========== DIAGNÓSTICO INTELIGENTE ==========
let currentStep = 1;
let selectedBrand = '';
let selectedSymptoms = [];

const diagnosisDB = {
    'tela-quebrada': {
        name: 'Troca de Tela Completa',
        desc: 'Substituição do display e vidro',
        icon: '📱',
        basePrice: { apple: 450, samsung: 350, xiaomi: 250, motorola: 280, lg: 200, outro: 300 },
        time: '40 - 90 min',
        category: 'hardware'
    },
    'tela-preta': {
        name: 'Diagnóstico de Placa + Tela',
        desc: 'Verificação de placa e display',
        icon: '🔍',
        basePrice: { apple: 380, samsung: 300, xiaomi: 220, motorola: 250, lg: 180, outro: 260 },
        time: '1 - 3 horas',
        category: 'hardware'
    },
    'bateria': {
        name: 'Troca de Bateria',
        desc: 'Bateria nova original',
        icon: '🔋',
        basePrice: { apple: 180, samsung: 140, xiaomi: 100, motorola: 110, lg: 90, outro: 120 },
        time: '30 - 60 min',
        category: 'hardware'
    },
    'carga': {
        name: 'Reparo no Conector de Carga',
        desc: 'Substituição ou reparo do conector',
        icon: '🔌',
        basePrice: { apple: 150, samsung: 120, xiaomi: 90, motorola: 100, lg: 80, outro: 100 },
        time: '30 - 60 min',
        category: 'hardware'
    },
    'agua': {
        name: 'Recuperação por Dano Líquido',
        desc: 'Banho químico e recuperação',
        icon: '💧',
        basePrice: { apple: 250, samsung: 200, xiaomi: 160, motorola: 170, lg: 140, outro: 180 },
        time: '2 - 24 horas',
        category: 'hardware'
    },
    'camera': {
        name: 'Troca de Módulo de Câmera',
        desc: 'Câmera frontal ou traseira',
        icon: '📷',
        basePrice: { apple: 300, samsung: 250, xiaomi: 150, motorola: 170, lg: 130, outro: 180 },
        time: '40 - 90 min',
        category: 'hardware'
    },
    'som': {
        name: 'Reparo de Alto-falante / Microfone',
        desc: 'Substituição do módulo de áudio',
        icon: '🔊',
        basePrice: { apple: 160, samsung: 130, xiaomi: 90, motorola: 100, lg: 80, outro: 110 },
        time: '30 - 60 min',
        category: 'hardware'
    },
    'wifi': {
        name: 'Reparo de Antena / Wi-Fi',
        desc: 'Diagnóstico e reparo de conectividade',
        icon: '📶',
        basePrice: { apple: 200, samsung: 170, xiaomi: 130, motorola: 140, lg: 110, outro: 150 },
        time: '1 - 2 horas',
        category: 'hardware'
    },
    'lento': {
        name: 'Otimização de Software',
        desc: 'Formatação, atualização e limpeza',
        icon: '⚙️',
        basePrice: { apple: 80, samsung: 70, xiaomi: 60, motorola: 65, lg: 50, outro: 70 },
        time: '30 - 90 min',
        category: 'software'
    },
    'superaquecendo': {
        name: 'Diagnóstico de Superaquecimento',
        desc: 'Verificação de bateria e processador',
        icon: '🌡️',
        basePrice: { apple: 180, samsung: 150, xiaomi: 120, motorola: 130, lg: 100, outro: 140 },
        time: '1 - 2 horas',
        category: 'hardware'
    }
};

function selectBrand(el) {
    document.querySelectorAll('.brand-option').forEach(b => b.classList.remove('selected'));
    el.classList.add('selected');
    selectedBrand = el.dataset.brand;
}

function toggleSymptom(el) {
    el.classList.toggle('selected');
    const symptom = el.dataset.symptom;
    if (selectedSymptoms.includes(symptom)) {
        selectedSymptoms = selectedSymptoms.filter(s => s !== symptom);
    } else {
        selectedSymptoms.push(symptom);
    }
}

function updateSteps() {
    for (let i = 1; i <= 3; i++) {
        const stepContent = document.getElementById(`step${i}`);
        const stepDot = document.getElementById(`stepDot${i}`);
        stepContent.classList.toggle('active', i === currentStep);

        stepDot.classList.remove('active', 'completed');
        if (i === currentStep) stepDot.classList.add('active');
        if (i < currentStep) stepDot.classList.add('completed');
    }

    for (let i = 1; i <= 2; i++) {
        const line = document.getElementById(`stepLine${i}`);
        line.classList.toggle('active', i < currentStep);
    }

    document.getElementById('btnPrev').style.visibility = currentStep === 1 ? 'hidden' : 'visible';
    document.getElementById('btnNext').textContent = currentStep === 2 ? '🔍 Ver Diagnóstico' : 'Próximo →';
    document.getElementById('btnNext').style.visibility = currentStep === 3 ? 'hidden' : 'visible';
}

function nextStep() {
    if (currentStep === 1) {
        if (!selectedBrand) {
            shakeElement(document.getElementById('brandGrid'));
            return;
        }
        currentStep = 2;
    } else if (currentStep === 2) {
        if (selectedSymptoms.length === 0) {
            shakeElement(document.getElementById('symptomGrid'));
            return;
        }
        generateDiagnosis();
        currentStep = 3;
    }
    updateSteps();
}

function prevStep() {
    if (currentStep > 1) {
        currentStep--;
        updateSteps();
    }
}

function shakeElement(el) {
    el.style.animation = 'none';
    el.offsetHeight;
    el.style.animation = 'shake 0.5s ease';
    setTimeout(() => el.style.animation = '', 500);
}

function generateDiagnosis() {
    const resultContainer = document.getElementById('diagResult');
    let totalPrice = 0;
    let itemsHTML = '';

    selectedSymptoms.forEach(symptom => {
        const data = diagnosisDB[symptom];
        if (!data) return;

        const price = data.basePrice[selectedBrand] || data.basePrice.outro;
        totalPrice += price;

        itemsHTML += `
            <div class="result-item">
                <div class="ri-left">
                    <div class="ri-icon">${data.icon}</div>
                    <div>
                        <div class="ri-name">${data.name}</div>
                        <div class="ri-desc">${data.desc}</div>
                    </div>
                </div>
                <div class="ri-right">
                    <div class="ri-price">R$ ${price.toFixed(2).replace('.', ',')}</div>
                    <div class="ri-time">⏱️ ${data.time}</div>
                </div>
            </div>
        `;
    });

    // Discount for multiple services
    let discount = 0;
    if (selectedSymptoms.length >= 3) discount = 0.15;
    else if (selectedSymptoms.length >= 2) discount = 0.10;

    const finalPrice = totalPrice * (1 - discount);
    const discountText = discount > 0
        ? `<small style="opacity:0.8; font-size:0.8rem;">Desconto de ${discount * 100}% aplicado!</small>`
        : '';

    resultContainer.innerHTML = `
        <div class="result-card">
            <h3>🤖 Diagnóstico para seu ${selectedBrand.charAt(0).toUpperCase() + selectedBrand.slice(1)}</h3>
            <p style="color: var(--gray-light); margin-bottom: 20px; font-size: 0.95rem;">
                Com base nos <strong>${selectedSymptoms.length} sintoma${selectedSymptoms.length > 1 ? 's' : ''}</strong> selecionados,
                identificamos ${selectedSymptoms.length} serviço${selectedSymptoms.length > 1 ? 's' : ''} necessário${selectedSymptoms.length > 1 ? 's' : ''}:
            </p>
            <div class="result-items">
                ${itemsHTML}
            </div>
            ${discount > 0
                ? `<p style="color: var(--secondary); font-size: 0.85rem; margin-top: 12px; font-weight: 600;">
                       🎉 Você ganhou ${discount * 100}% de desconto por combinar ${selectedSymptoms.length} serviços!
                   </p>`
                : ''}
            <div class="result-total">
                <h4>Estimativa Total ${discountText}</h4>
                <div class="total-price">
                    ${discount > 0
                        ? `<small style="text-decoration: line-through; opacity: 0.6; font-size: 1rem;">R$ ${totalPrice.toFixed(2).replace('.', ',')}</small><br>`
                        : ''}
                    R$ ${finalPrice.toFixed(2).replace('.', ',')}
                </div>
            </div>
        </div>
        <div class="result-actions">
            <a href="https://wa.me/5511999999999?text=${encodeURIComponent(
                `Olá! Fiz o diagnóstico online no site da TechFix.\n` +
                `Marca: ${selectedBrand}\n` +
                `Problemas: ${selectedSymptoms.map(s => diagnosisDB[s]?.name || s).join(', ')}\n` +
                `Estimativa: R$ ${finalPrice.toFixed(2).replace('.', ',')}\n` +
                `Gostaria de agendar!`
            )}" target="_blank" class="btn btn-primary">
                💬 Agendar via WhatsApp
            </a>
            <button class="btn btn-secondary" onclick="resetDiagnosis()">
                🔄 Novo Diagnóstico
            </button>
        </div>
    `;
}

function resetDiagnosis() {
    currentStep = 1;
    selectedBrand = '';
    selectedSymptoms = [];
    document.querySelectorAll('.brand-option').forEach(b => b.classList.remove('selected'));
    document.querySelectorAll('.symptom-option').forEach(s => s.classList.remove('selected'));
    updateSteps();
}

// ========== CONTACT FORM ==========
function handleContactForm(e) {
    e.preventDefault();
    const btn = e.target.querySelector('button[type="submit"]');
    const originalText = btn.innerHTML;
    btn.innerHTML = '✅ Mensagem Enviada!';
    btn.style.background = 'var(--secondary)';
    setTimeout(() => {
        btn.innerHTML = originalText;
        btn.style.background = '';
        e.target.reset();
    }, 3000);
}

// ========== COUNTER ANIMATION ==========
function animateCounters() {
    const stats = document.querySelectorAll('.stat h3');
    stats.forEach(stat => {
        const text = stat.textContent;
        const num = parseInt(text.replace(/\D/g, ''));
        const suffix = text.replace(/[\d]/g, '');
        let current = 0;
        const increment = num / 60;
        const timer = setInterval(() => {
            current += increment;
            if (current >= num) {
                current = num;
                clearInterval(timer);
            }
            stat.textContent = Math.floor(current).toLocaleString('pt-BR') + suffix;
        }, 20);
    });
}

// Trigger counter animation when hero is visible
const heroObserver = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
        if (entry.isIntersecting) {
            animateCounters();
            heroObserver.unobserve(entry.target);
        }
    });
}, { threshold: 0.5 });

heroObserver.observe(document.querySelector('.hero-stats'));