// Dados globais
let selectedBarber = localStorage.getItem('selectedBarber');
let selectedServices = JSON.parse(localStorage.getItem('selectedServices') || '[]');
let selectedDateTime = JSON.parse(localStorage.getItem('selectedDateTime') || 'null');

function calculateTotal() {
    return selectedServices.reduce((total, service) => total + service.price, 0);
}

function updateUI() {
    // Atualizar textos dos botões
    document.getElementById('barbeiro-text').textContent = 
        selectedBarber ? `${selectedBarber} ✓` : 'Selecionar Barbeiro';
    
    document.getElementById('servicos-text').textContent = 
        selectedServices.length > 0 ? `${selectedServices.length} Serviço${selectedServices.length > 1 ? 's' : ''} ✓` : 'Selecionar Serviços';

    document.getElementById('datetime-text').textContent = 
        selectedDateTime ? `${selectedDateTime.date} às ${selectedDateTime.time} ✓` : 'Selecionar Data e Hora';

    // Controlar estado dos botões
    const btnServicos = document.getElementById('btn-servicos');
    const btnDatetime = document.getElementById('btn-datetime');

    if (selectedBarber) {
        btnServicos.disabled = false;
        btnServicos.className = 'btn btn-primary';
    } else {
        btnServicos.disabled = true;
        btnServicos.className = 'btn btn-disabled';
    }

    if (selectedServices.length > 0) {
        btnDatetime.disabled = false;
        btnDatetime.className = 'btn btn-primary';
    } else {
        btnDatetime.disabled = true;
        btnDatetime.className = 'btn btn-disabled';
    }

    // Mostrar/ocultar resumos
    const resumoDiv = document.getElementById('resumo');
    if (selectedBarber || selectedServices.length > 0 || selectedDateTime) {
        resumoDiv.classList.remove('hidden');
        updateResumo();
    } else {
        resumoDiv.classList.add('hidden');
    }

    const resumoFinal = document.getElementById('resumo-final');
    if (selectedBarber && selectedServices.length > 0 && selectedDateTime) {
        resumoFinal.classList.remove('hidden');
        updateResumoFinal();
    } else {
        resumoFinal.classList.add('hidden');
    }
}

function updateResumo() {
    let html = '';
    if (selectedBarber) {
        html += `<div style="margin-bottom: 8px;">👨‍💼 Barbeiro: ${selectedBarber}</div>`;
    }
    if (selectedServices.length > 0) {
        html += `<div style="margin-bottom: 5px;">✂️ Serviços:</div>`;
        selectedServices.forEach(service => {
            html += `<div style="margin-left: 20px; margin-bottom: 3px;">• ${service.name} (R$ ${service.price},00)</div>`;
        });
        html += `<div style="font-weight: bold; margin-top: 8px; color: #92400e;">💰 Total: R$ ${calculateTotal()},00</div>`;
    }
    if (selectedDateTime) {
        html += `<div style="margin-top: 8px;">📅 Data: ${selectedDateTime.date} às ${selectedDateTime.time}</div>`;
    }
    document.getElementById('resumo-content').innerHTML = html;
}

function updateResumoFinal() {
    const html = `
        <div style="margin-bottom: 8px; color: #166534;">👨‍💼 ${selectedBarber}</div>
        <div style="margin-bottom: 8px; color: #166534;">📅 ${selectedDateTime.date} às ${selectedDateTime.time}</div>
        <div style="margin-bottom: 8px; color: #166534;">✂️ ${selectedServices.length} serviço${selectedServices.length > 1 ? 's' : ''}</div>
        <div style="font-weight: bold; font-size: 1.3rem; margin-top: 10px; color: #166534;">💰 Total: R$ ${calculateTotal()},00</div>
    `;
    document.getElementById('final-content').innerHTML = html;
}

function resetSelection() {
    selectedBarber = null;
    selectedServices = [];
    selectedDateTime = null;
    
    localStorage.removeItem('selectedBarber');
    localStorage.removeItem('selectedServices');
    localStorage.removeItem('selectedDateTime');
    
    updateUI();
}

// Event listeners
document.addEventListener('DOMContentLoaded', function() {
    updateUI();
    
    document.getElementById('btn-barbeiro').addEventListener('click', () => {
        window.location.href = 'barbeiro.html';
    });

    document.getElementById('btn-servicos').addEventListener('click', () => {
        if (selectedBarber) {
            window.location.href = 'servicos.html';
        }
    });

    document.getElementById('btn-datetime').addEventListener('click', () => {
        if (selectedServices.length > 0) {
            window.location.href = 'agendamento.html';
        }
    });

    document.getElementById('btn-confirmar').addEventListener('click', () => {
        alert(`🎉 Agendamento confirmado com sucesso!\n\n👨‍💼 Barbeiro: ${selectedBarber}\n📅 Data: ${selectedDateTime.date} às ${selectedDateTime.time}\n✂️ Serviços: ${selectedServices.length}\n💰 Total: R$ ${calculateTotal()},00`);
        resetSelection();
    });
});

// Atualizar dados quando a página carrega
window.addEventListener('storage', function() {
    selectedBarber = localStorage.getItem('selectedBarber');
    selectedServices = JSON.parse(localStorage.getItem('selectedServices') || '[]');
    selectedDateTime = JSON.parse(localStorage.getItem('selectedDateTime') || 'null');
    updateUI();
});

const linhas = document.querySelectorAll('.linha');

linhas.forEach(linha => {
    const carousel = linha.querySelector('.carousel');
    const setaEsquerda = linha.querySelector('.seta.esquerda');
    const setaDireita = linha.querySelector('.seta.direita');

    if (!carousel || !setaEsquerda || !setaDireita) return;

    const passo = carousel.clientWidth * 0.8; // quanto vai andar a cada clique

    setaEsquerda.addEventListener('click', () => {
        carousel.scrollBy({
            left: -passo,
            behavior: 'smooth'
        });
    });

    setaDireita.addEventListener('click', () => {
        carousel.scrollBy({
            left: passo,
            behavior: 'smooth'
        });
    });
});
