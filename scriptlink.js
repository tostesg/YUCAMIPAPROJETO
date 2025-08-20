// ==== Atualiza status de treinamento (pag_gestor) ====
function gestorConfigurarStatus(treinamentoId) {
    document.querySelectorAll(`input[name="${treinamentoId}_status"]`).forEach(input => {
        input.addEventListener('change', () => {
            localStorage.setItem(`${treinamentoId}_status`, input.value);
            gestorAtualizarExibicao(treinamentoId);
        });
    });
}

// ==== Mostra status e assinatura no gestor ====
function gestorAtualizarExibicao(treinamentoId) {
    const status = localStorage.getItem(`${treinamentoId}_status`);
    const statusSpan = document.querySelector(`#${treinamentoId}_status_span`);
    if (statusSpan) {
        statusSpan.textContent =
            status === 'realizado' ? '✅ Realizado' :
            status === 'nao_realizado' ? '❌ Não realizado' : '';
    }

    const assinatura = localStorage.getItem(`${treinamentoId}_assinatura`);
    const assinaturaImg = document.querySelector(`#${treinamentoId}_assinatura_img`);
    if (assinaturaImg) assinaturaImg.src = assinatura || '';
}

// ==== Atualiza status no funcionário ====
function funcionarioAtualizarStatus(treinamentoId) {
    const status = localStorage.getItem(`${treinamentoId}_status`);
    const statusSpan = document.querySelector(`#${treinamentoId}_status_span`);
    if (statusSpan) {
        statusSpan.textContent =
            status === 'realizado' ? '✅ Realizado' :
            status === 'nao_realizado' ? '❌ Não realizado' : '';
    }
}

// ==== Salva assinatura do funcionário ====
function funcionarioSalvarAssinatura(treinamentoId, canvasId) {
    const canvas = document.getElementById(canvasId);
    const dataURL = canvas.toDataURL();
    localStorage.setItem(`${treinamentoId}_assinatura`, dataURL);
    alert('Assinatura salva!');
}

// ==== Inicializa canvas de assinatura ====
function configurarCanvasAssinatura(canvasId) {
    const canvas = document.getElementById(canvasId);
    const ctx = canvas.getContext('2d');
    let desenhando = false;

    canvas.addEventListener('mousedown', () => { desenhando = true; ctx.beginPath(); });
    canvas.addEventListener('mouseup', () => desenhando = false);
    canvas.addEventListener('mousemove', e => {
        if (!desenhando) return;
        ctx.lineWidth = 2;
        ctx.lineCap = 'round';
        ctx.strokeStyle = '#000';
        ctx.lineTo(e.offsetX, e.offsetY);
        ctx.stroke();
        ctx.beginPath();
        ctx.moveTo(e.offsetX, e.offsetY);
    });
}
