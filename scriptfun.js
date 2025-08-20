(function(){
    emailjs.init("LDWaFPK5qVOMNx58q"); // sua Public Key do EmailJS
})();




// Configuração do Firebase removida


function mostrarTela(id) {
  const telas = document.querySelectorAll('.tela, .subconteudo');
  telas.forEach(tela => {
    tela.classList.remove('active');
    tela.style.display = 'none';
  });

  const telaAtiva = document.getElementById(id);
  if (telaAtiva) {
    telaAtiva.classList.add('active');
    telaAtiva.style.display = 'block';
  }

  const links = document.querySelectorAll('.sidebar a');
  links.forEach(link => {
    link.classList.remove('active');
  });

  const botaoAtivo = document.querySelector(`.sidebar a[onclick*="${id}"]`);
  if (botaoAtivo) {
    botaoAtivo.classList.add('active');
  }
}

function mostrarSubAba(id) {
  const aba = document.getElementById(id);
  const botao = document.querySelector(`.abas-perfil .subaba[onclick*="${id}"]`);

  const jaAtiva = aba.classList.contains('ativo');

  document.querySelectorAll('.subconteudo').forEach(el => el.classList.remove('ativo'));
  document.querySelectorAll('.abas-perfil .subaba').forEach(el => el.classList.remove('ativa'));

  if (!jaAtiva) {
    aba.classList.add('ativo');
    botao.classList.add('ativa');
  }
}

function mostrarSubAbaPerfil(id) {
  const alvo = document.getElementById(id);
  if (!alvo) return;

  if (alvo.style.display === 'block') {
    alvo.style.display = 'none';
    return;
  }

  const caixa = alvo.closest('.caixa-perfil');
  caixa.querySelectorAll('.subconteudo-perfil')
       .forEach(el => el.style.display = 'none');

  alvo.style.display = 'block';
}

function iniciarAssinatura(canvasId, limparId) {
  console.log(`Iniciando assinatura para ${canvasId} e ${limparId}`);
  const canvas = document.getElementById(canvasId);
  if (!canvas) {
    console.error(`Canvas ${canvasId} não encontrado`);
    return;
  }

  // Definir dimensões explícitas do canvas se não estiverem definidas
  if (!canvas.style.width) {
    canvas.style.width = '400px';
  }
  if (!canvas.style.height) {
    canvas.style.height = '150px';
  }
  
  // Garantir que o canvas tenha um estilo que permita interação
  canvas.style.border = '1px solid #000';
  canvas.style.backgroundColor = '#fff';
  canvas.style.touchAction = 'none'; // Impede o comportamento padrão de toque
  canvas.style.position = 'relative';
  canvas.style.zIndex = '100';
  canvas.style.pointerEvents = 'auto';
  
  // Clonar o canvas para remover event listeners antigos
  const novoCanvas = canvas.cloneNode(true);
  if (canvas.parentNode) {
    canvas.parentNode.replaceChild(novoCanvas, canvas);
  }
  
  // Obter referência ao novo canvas
  const canvas2 = document.getElementById(canvasId);
  if (!canvas2) {
    console.error(`Novo canvas ${canvasId} não encontrado após clonagem`);
    return;
  }
  
  const ctx = canvas2.getContext('2d');
  let desenhando = false;
  let lastX, lastY;

  // Função para obter a posição do cursor/toque
  function getPos(e) {
    const rect = canvas2.getBoundingClientRect();
    return {
      x: (e.clientX || (e.touches && e.touches[0] ? e.touches[0].clientX : 0)) - rect.left,
      y: (e.clientY || (e.touches && e.touches[0] ? e.touches[0].clientY : 0)) - rect.top
    };
  }

  // Função para iniciar o desenho
  function start(e) {
    console.log(`Iniciando desenho em ${canvasId}`);
    e.preventDefault();
    desenhando = true;
    const pos = getPos(e);
    lastX = pos.x;
    lastY = pos.y;
    
    // Iniciar o caminho imediatamente com um ponto
    ctx.beginPath();
    ctx.arc(lastX, lastY, 1, 0, 2 * Math.PI);
    ctx.fill();
    ctx.beginPath();
    ctx.moveTo(lastX, lastY);
  }

  // Função para desenhar
  function move(e) {
    if (!desenhando) return;
    e.preventDefault();
    const pos = getPos(e);
    ctx.lineWidth = 2;
    ctx.lineCap = 'round';
    ctx.strokeStyle = '#000';
    ctx.moveTo(lastX, lastY);
    ctx.lineTo(pos.x, pos.y);
    ctx.stroke();
    lastX = pos.x;
    lastY = pos.y;
  }

  // Função para parar o desenho
  function end() {
    console.log(`Finalizando desenho em ${canvasId}`);
    desenhando = false;
  }

  // Eventos de mouse
  canvas2.addEventListener('mousedown', start);
  canvas2.addEventListener('mousemove', move);
  canvas2.addEventListener('mouseup', end);
  canvas2.addEventListener('mouseleave', end);

  // Eventos de toque para dispositivos móveis
  canvas2.addEventListener('touchstart', start, { passive: false });
  canvas2.addEventListener('touchmove', move, { passive: false });
  canvas2.addEventListener('touchend', end, { passive: false });
  canvas2.addEventListener('touchcancel', end, { passive: false }); // Adicionar evento de cancelamento de toque

  // Botão para limpar a assinatura
  const botaoLimpar = document.getElementById(limparId);
  if (botaoLimpar) {
    console.log(`Botão de limpar ${limparId} encontrado`);
    // Remover eventos existentes para evitar duplicação
    const novoBtn = botaoLimpar.cloneNode(true);
    if (botaoLimpar.parentNode) {
      botaoLimpar.parentNode.replaceChild(novoBtn, botaoLimpar);
    }
    
    // Adicionar evento ao novo botão
    const limparBtn2 = document.getElementById(limparId);
    if (limparBtn2) {
      limparBtn2.addEventListener('click', function() {
        console.log(`Limpando canvas ${canvasId}`);
        ctx.clearRect(0, 0, canvas2.width, canvas2.height);
      });
    }
  } else {
    console.error(`Botão de limpar ${limparId} não encontrado`);
  }
}

// Inicialização das assinaturas padrão


// Removido o código duplicado para inicialização de assinaturas
// Agora usamos apenas a função iniciarAssinatura para todas as assinaturas

function toggleFormulario(formId) {
  const conteudo = document.getElementById(formId);
  const todosConteudos = document.querySelectorAll('.conteudo-formulario');
  
  todosConteudos.forEach(item => {
    if (item.id !== formId) {
      item.style.display = 'none';
    }
  });
  
  if (conteudo) {
    conteudo.style.display = conteudo.style.display === 'none' ? 'block' : 'none';
  }
}

function abrirModal(conteudoHTML) {
  const modal = document.getElementById('modalTreino');
  const modalBody = document.getElementById('modal-body');

  if (!modal || !modalBody) return;

  modalBody.innerHTML = conteudoHTML;
  inicializarEstrelas();
  modal.style.display = 'block';
  document.body.style.overflow = 'hidden'; // Impede rolagem do body

  // Fecha modal ao clicar fora
  modal.onclick = function(event) {
    if (event.target === modal) {
      fecharModal();
    }
  };

  // adiciona evento de troca de semana e criação do gráfico
  setTimeout(() => {
    modalBody.querySelectorAll('.estrela-input').forEach(input => {
  input.addEventListener('input', () => {
    verificarNotasEExibirGraficoFinal();
  });
});

    modalBody.addEventListener('click', (e) => {
      if (!e.target.classList.contains('btn-semana')) return;

      const destino = e.target.dataset.target;

      modalBody.querySelectorAll('.btn-semana').forEach(btn =>
        btn.classList.toggle('ativa', btn === e.target)
      );

      modalBody.querySelectorAll('.semana-conteudo').forEach(sec =>
        sec.style.display = (sec.id === destino) ? 'block' : 'none'
      );

      if (destino === 'sem1') {
        const canvas = document.getElementById('graficosem1');
        if (!canvas || canvas.dataset.graficoCriado) return;

        const ctx = canvas.getContext('2d');
        new Chart(ctx, {
          type: 'bar',
          data: {
            labels: ['Jan', 'Fev', 'Mar', 'Abr', 'Mai'],
            datasets: [{
              label: 'Desempenho',
              data: [12, 19, 3, 5, 2],
              backgroundColor: 'rgba(54,162,235,0.5)',
              borderColor:   'rgba(54,162,235,1)',
              borderWidth: 1
            }]
          },
          options: {
            responsive: true,
            scales: {
              y: { beginAtZero: true }
            }
          }
        });

        canvas.dataset.graficoCriado = true;
      }
    });

    // força o clique do botão da 1ª semana
    const btnSemana1 = modalBody.querySelector('.btn-semana[data-target="sem1"]');
    if (btnSemana1) btnSemana1.click();
  }, 50);


function inicializarEstrelas() {
  const todos = document.querySelectorAll(".estrelas");

  todos.forEach(container => {
    container.innerHTML = "";

    // Criando 5 estrelas
    for (let i = 1; i <= 5; i++) {
      const estrela = document.createElement("span");
      estrela.innerHTML = "★";
      estrela.dataset.valor = i; // Valor inteiro de 1 a 5
      container.appendChild(estrela);
    }

    container.querySelectorAll("span").forEach(estrela => {
      estrela.addEventListener("click", () => {
        const nota = parseInt(estrela.dataset.valor);
        container.dataset.valor = nota;

        container.querySelectorAll("span").forEach(s => {
          const valor = parseInt(s.dataset.valor);
          s.classList.toggle("selecionada", valor <= nota);
        });

        verificarEstrelasEExibirGrafico();
      });
    });
  });
}
}

function fecharModal() {
  const modal = document.getElementById('modalTreino');
  if (!modal) return;
  
  modal.style.display = 'none';
  document.body.style.overflow = 'auto'; // Restaura rolagem do body
}

function abrirModalSuporte() {
  document.getElementById('modalSuporte').style.display = 'block';
}

function fecharModalSuporte() {
  document.getElementById('modalSuporte').style.display = 'none';
}


// Esta função foi movida para o HTML e definida como window.togglePerfilDropdown
// Mantendo esta versão para compatibilidade com código existente
// colocar isto no scriptfun.js (após funções utilitárias)
// garantia de estar disponível globalmente:


// Esta função foi movida para o escopo global no HTML
// Mantendo aqui apenas para compatibilidade com código existente
function sair() {
// Se existir um handler global de logout, use-o (por exemplo: window.handleLogout)
if (typeof window.handleLogout === 'function') {
window.handleLogout();
return;
}
// Comportamento padrão: notificação bonita e redirecionamento
if (typeof Swal !== 'undefined') {
  Swal.fire({
    title: 'Logout realizado!',
    text: 'Você foi desconectado com sucesso.',
    icon: 'success',
    timer: 1500,
    showConfirmButton: false,
    timerProgressBar: true
  }).then(() => {
    window.location.href = 'index.html';
  });
} else {
  // Fallback caso SweetAlert2 não esteja disponível
  window.location.href = 'index.html';
}
}
// garante compatibilidade caso algum lugar chame window.sair diretamente
window.sair = sair;
function baixarPDF(formId, nomeArquivo) {
  // Se formId é um elemento HTML, use-o diretamente
  const form = typeof formId === 'string' ? document.getElementById(formId) : formId;
  
  if (!form) {
    alert('Download iniciado!');
    return;
  }

  // Se nenhum nome de arquivo foi fornecido, use um nome padrão
  if (!nomeArquivo) {
    const titulo = form.querySelector('summary')?.textContent.trim() || 'formulario';
    nomeArquivo = `${titulo.replace(/[^a-z0-9]/gi, '_').toLowerCase()}.pdf`;
  }

  const opt = {
    margin: 1,
    filename: nomeArquivo,
    image: { type: 'jpeg', quality: 0.98 },
    html2canvas: { scale: 2 },
    jsPDF: { unit: 'in', format: 'a3', orientation: 'portrait' }
  };

  // Temporariamente esconder botões durante a geração do PDF
  const botoes = form.querySelectorAll('.form-buttons');
  botoes.forEach(btn => btn.style.display = 'none');

  html2pdf().set(opt).from(form).save().then(() => {
    // Restaurar botões após gerar o PDF
    botoes.forEach(btn => btn.style.display = 'block');
  });
}

// Função para salvar formulário
function salvarFormulario(botao) {
  const formulario = botao.closest('details');
  if (!formulario) {
    alert('Erro: Formulário não encontrado!');
    return;
  }

  // Desabilitar campos para evitar edição após salvar
  const campos = formulario.querySelectorAll('input, textarea, select');
  campos.forEach(campo => {
    campo.setAttribute('data-valor-original', campo.value);
    campo.disabled = true;
  });

  // Marcar formulário como salvo
  formulario.classList.add('formulario-salvo');
  
  // Atualizar status do formulário
  const statusRadio = formulario.querySelector('input[type="radio"][value="realizado"]');
  if (statusRadio) {
    statusRadio.checked = true;
  }

  alert('Formulário salvo com sucesso!');
}

// Função para editar formulário
function editarFormulario(botao) {
  const formulario = botao.closest('details');
  if (!formulario) {
    alert('Erro: Formulário não encontrado!');
    return;
  }

  // Habilitar campos para edição
  const campos = formulario.querySelectorAll('input, textarea, select');
  campos.forEach(campo => {
    campo.disabled = false;
  });

  // Marcar formulário como em edição
  formulario.classList.remove('formulario-salvo');
  formulario.classList.add('formulario-editando');

  alert('Modo de edição ativado. Faça as alterações necessárias e clique em Salvar.');
}

function verificarEstrelasEExibirGrafico() {
  const modal = document.getElementById("modalTreino");
  const blocos = modal.querySelectorAll(".estrelas");

  let desempenho = [], desenvolvimento = [];

  for (let bloco of blocos) {
    const tipo = bloco.dataset.tipo;
    const nota = parseFloat(bloco.dataset.valor || 0);
    if (!nota) return; // ainda tem estrela não preenchida

    if (tipo === "desempenho") desempenho.push(nota);
    if (tipo === "desenvolvimento") desenvolvimento.push(nota);
  }

  const calcularMedia = arr => {
    // Verifica se todas as notas são 5.0
    const todasMaximas = arr.length > 0 && arr.every(nota => nota === 5);
    if (todasMaximas) return 5.0;
    
    // Caso contrário, calcula a média normal
    return arr.reduce((a, b) => a + b, 0) / arr.length;
  };

  const mediaDesempenho = calcularMedia(desempenho);
  const mediaDesenvolvimento = calcularMedia(desenvolvimento);

  desenharGraficoFinalSemana1(
    parseFloat(mediaDesempenho.toFixed(2)),
    parseFloat(mediaDesenvolvimento.toFixed(2))
  );
}




let graficoFinalInstancia1 = null;

function desenharGraficoFinalSemana1(mediaDesempenho, mediaDesenvolvimento) {
  const canvas = document.getElementById('graficoFinalSemana1');
  if (!canvas) return;
  const ctx = canvas.getContext('2d');

  if (graficoFinalInstancia) {
    graficoFinalInstancia.data.datasets[0].data = [mediaDesempenho, mediaDesenvolvimento];
    graficoFinalInstancia.update();
    return;
  }

  graficoFinalInstancia = new Chart(ctx, {
    type: 'bar',
    data: {
      labels: ['Desempenho', 'Desenvolvimento'],
      datasets: [{
        label: 'Média Final',
        data: [mediaDesempenho, mediaDesenvolvimento],
        backgroundColor: ['#3498db', '#e67e22']
      }]
    },
    options: {
      responsive: true,
      scales: {
        y: {
          beginAtZero: true,
          max: 5
        }
      }
    }
  });
}


// Funções para salvar formulários
function salvarChecklistIntegracao(funcionarioId) {
    const checklist = document.querySelector(`#conteudo-${funcionarioId}-treinamentos details:nth-child(1)`);
    const dados = {
        funcionarioId: funcionarioId,
        tipo: 'checklist_integracao',
        itens: []
    };

    checklist.querySelectorAll('tbody').forEach((item, index) => {
        dados.itens.push({
            atividade: index + 1,
            realizado: item.querySelector('.realizado').value,
            data: item.querySelector('.data').value,
            observacoes: item.querySelector('.observacoes').value
        });
    });

    // Aqui você implementará a chamada para seu backend
    console.log('Salvando checklist:', dados);
    alert('Checklist salvo com sucesso!');
}

function salvarAcompanhamentoDiario(funcionarioId) {
    const acompanhamento = document.querySelector(`#conteudo-${funcionarioId}-treinamentos details:nth-child(2)`);
    const dados = {
        funcionarioId: funcionarioId,
        tipo: 'acompanhamento_diario',
        semana: acompanhamento.querySelector('#dia-semana').value,
        colaborador: acompanhamento.querySelector('#colaborador-name').value,
        responsavel: acompanhamento.querySelector('#responsavel-acomp').value,
        avaliacoes: []
    };

    acompanhamento.querySelectorAll('tbody tr').forEach(tr => {
        dados.avaliacoes.push({
            data: tr.querySelector('input[type="date"]').value,
            aspecto: tr.querySelector('td:nth-child(2)').textContent,
            comentarios: tr.querySelector('textarea').value
        });
    });

    console.log('Salvando acompanhamento:', dados);
    alert('Acompanhamento diário salvo com sucesso!');
}

function salvarFeedback(funcionarioId) {
    const feedback = document.querySelector(`#conteudo-${funcionarioId}-treinamentos details:nth-child(3)`);
    const dados = {
        funcionarioId: funcionarioId,
        tipo: 'feedback',
        nome: feedback.querySelector('#nome-feedback').value,
        cargo: feedback.querySelector('#cargo-feedback').value,
        data: feedback.querySelector('#data-feedback').value,
        clareza: feedback.querySelector('input[name^="excelente"]:checked')?.value,
        suporteAdequado: feedback.querySelector('input[name^="sim-feedback"]:checked')?.value,
        sugestoes: feedback.querySelector('textarea[name="sugestao-feedback"]').value,
        assinatura: feedback.querySelector('#assinatura-feedback').toDataURL()
    };

    console.log('Salvando feedback:', dados);
    alert('Feedback salvo com sucesso!');
}

function salvarPDI(funcionarioId) {
    const pdi = document.querySelector(`#conteudo-${funcionarioId}-treinamentos details:nth-child(4)`);
    const dados = {
        funcionarioId: funcionarioId,
        tipo: 'pdi',
        colaborador: pdi.querySelector('#colaborador-9').value,
        dataInicio: pdi.querySelector('#data-inicio9').value,
        cargo: pdi.querySelector('#cargo-9').value,
        responsavel: pdi.querySelector('#responsavel-aval').value,
        competencia: pdi.querySelector('#competencia-a-des').value,
        acaoPlanejada: pdi.querySelector('#acao-planejada').value,
        prazo: pdi.querySelector('#data-prazo').value,
        responsavelAcao: pdi.querySelector('#responsavel-9').value,
        dataRevisao: pdi.querySelector('#data-revisao9').value,
        assinaturaGestor: pdi.querySelector('#assinatura-gestor9').toDataURL(),
        assinaturaColaborador: pdi.querySelector('#assinatura-colaborador9').toDataURL()
    };

    console.log('Salvando PDI:', dados);
    alert('PDI salvo com sucesso!');
}

function salvarTermos(funcionarioId) {
    const termos = document.querySelector(`#conteudo-${funcionarioId}-termos`);
    const dados = {
        funcionarioId: funcionarioId,
        tipo: 'termos',
        termoBPF: {
            treinamentos: Array.from(termos.querySelectorAll('ul input[type="checkbox"]')).map(cb => ({
                nome: cb.parentElement.textContent.trim(),
                realizado: cb.checked
            })),
            data: termos.querySelector('input[type="date"]').value,
            instrutor: termos.querySelector('input[type="text"]').value,
            assinatura: termos.querySelector('.assinatura-canvas').toDataURL()
        }
    };

    console.log('Salvando termos:', dados);
    alert('Termos salvos com sucesso!');
}

function salvarFormularioSeguranca() {
    const form = document.querySelector('details:contains("Segurança e EPIs")');
    const dados = {
        tipo: 'seguranca_epis',
        funcionario: form.querySelector('#nomefuncionario').value,
        matricula: form.querySelector('#matricula').value,
        setor: form.querySelector('#setorfun').value,
        data: form.querySelector('#datafun1mes').value,
        tutor: form.querySelector('#tutorsupervisor').value,
        itens: Array.from(form.querySelectorAll('tbody')).map(item => ({
            item: item.querySelector('h4')?.textContent || item.querySelector('td')?.textContent,
            resultado: item.querySelector('input[type="radio"]:checked')?.value,
            observacoes: item.querySelector('#observacoes')?.value
        })),
        assinaturas: {
            funcionario: form.querySelector('.assinatura-funmes1')?.toDataURL(),
            supervisor: form.querySelector('.assinatura-sup1')?.toDataURL()
        }
    };

    console.log('Salvando formulário de segurança:', dados);
    alert('Formulário de segurança salvo com sucesso!');
}

function salvarFormularioBPF() {
    const form = document.querySelector('details:contains("Boas práticas de Fabricação(BPF)")');
    const dados = {
        tipo: 'bpf',
        funcionario: form.querySelector('#nomefuncionario').value,
        matricula: form.querySelector('#matricula').value,
        setor: form.querySelector('#setorfun').value,
        data: form.querySelector('#datafun1mes').value,
        tutor: form.querySelector('#tutorsupervisor').value,
        itens: Array.from(form.querySelectorAll('tbody')).map(item => ({
            item: item.querySelector('td')?.textContent,
            resultado: item.querySelector('input[type="radio"]:checked')?.value,
            observacoes: item.querySelector('#observacoes')?.value
        })),
        assinaturas: {
            funcionario: form.querySelector('.assinatura-funmes2')?.toDataURL(),
            supervisor: form.querySelector('.assinatura-sup2')?.toDataURL()
        }
    };

    console.log('Salvando formulário BPF:', dados);
    alert('Formulário BPF salvo com sucesso!');
}

function salvarFormularioOperacao() {
    const form = document.querySelector('details:contains("Operação Técnica de Máquinas")');
    const dados = {
        tipo: 'operacao_tecnica',
        funcionario: form.querySelector('#nomefuncionario').value,
        matricula: form.querySelector('#matricula').value,
        setor: form.querySelector('#setorfun').value,
        data: form.querySelector('#datafun1mes').value,
        tutor: form.querySelector('#tutorsupervisor').value,
        itens: Array.from(form.querySelectorAll('tr')).slice(1).map(item => ({
            atividade: item.querySelector('td')?.textContent,
            resultado: item.querySelector('input[type="radio"]:checked')?.value,
            observacoes: item.querySelector('#observacoes')?.value
        })),
        assinaturas: {
            funcionario: form.querySelector('.assinatura-funmes3')?.toDataURL(),
            supervisor: form.querySelector('.assinatura-sup3')?.toDataURL()
        }
    };

    console.log('Salvando formulário de operação:', dados);
    alert('Formulário de operação salvo com sucesso!');
}

function salvarFormularioLimpeza() {
    const form = document.querySelector('details:contains("Limpeza e Manutenção Autônoma")');
    const dados = {
        tipo: 'limpeza_manutencao',
        funcionario: form.querySelector('#nomefuncionario').value,
        matricula: form.querySelector('#matricula').value,
        setor: form.querySelector('#setorfun').value,
        data: form.querySelector('#datafun1mes').value,
        tutor: form.querySelector('#tutorsupervisor').value,
        itens: Array.from(form.querySelectorAll('tr')).slice(1).map(item => ({
            criterio: item.querySelector('td')?.textContent,
            resultado: item.querySelector('input[type="radio"]:checked')?.value,
            observacoes: item.querySelector('#observacoes')?.value
        })),
        assinaturas: {
            funcionario: form.querySelector('.assinatura-funmes4')?.toDataURL(),
            supervisor: form.querySelector('.assinatura-sup4')?.toDataURL()
        }
    };

    console.log('Salvando formulário de limpeza:', dados);
    alert('Formulário de limpeza salvo com sucesso!');
}

function salvarFormularioOperacaoCompleta() {
    const form = document.querySelector('details:contains("Operação Completa com Acompanhamento")');
    const dados = {
        tipo: 'operacao_completa',
        funcionario: form.querySelector('#nomefuncionario').value,
        matricula: form.querySelector('#matricula').value,
        setor: form.querySelector('#setorfun').value,
        data: form.querySelector('#datafun1mes').value,
        tutor: form.querySelector('#tutorsupervisor').value,
        itens: Array.from(form.querySelectorAll('tr')).slice(1).map(item => ({
            tarefa: item.querySelector('td')?.textContent,
            resultado: item.querySelector('input[type="radio"]:checked')?.value,
            observacoes: item.querySelector('#observacoes')?.value
        })),
        assinaturas: {
            funcionario: form.querySelector('.assinatura-funmes7')?.toDataURL(),
            supervisor: form.querySelector('.assinatura-sup7')?.toDataURL()
        }
    };

    console.log('Salvando formulário de operação completa:', dados);
    alert('Formulário de operação completa salvo com sucesso!');
}



function fecharModal() {
  const modal = document.getElementById('modalTreino');
  if (!modal) return;
  
  modal.style.display = 'none';
  document.body.style.overflow = 'auto'; // Restaura rolagem do body
}

function abrirModalSuporte() {
  document.getElementById('modalSuporte').style.display = 'block';
}

function fecharModalSuporte() {
  document.getElementById('modalSuporte').style.display = 'none';
}

function submeterSuporte() {
  const funcionario = document.getElementById('funcionario').value.trim();
  const matricula = document.getElementById('matricula').value.trim();
  const email = document.getElementById('email').value.trim();
  const reclamacao = document.getElementById('reclamacao').value.trim();

  if (!funcionario || !matricula || !email || !reclamacao) {
    Swal.fire({
      icon: 'warning',
      title: 'Campos obrigatórios',
      text: 'Por favor, preencha todos os campos.'
    });
    return;
  }

  const templateParams = {
    funcionario: funcionario,
    matricula: matricula,
    email: email,
    reclamacao: reclamacao
  };

  emailjs.send('service_suporte', 'template_suporte', templateParams)
    .then(function(response) {
      Swal.fire({
        icon: 'success',
        title: 'Suporte contatado',
        text: 'O e-mail de suporte foi enviado com sucesso!',
        timer: 3000,
        showConfirmButton: false
      });

      // Limpa os campos e fecha o modal
      document.getElementById('funcionario').value = '';
      document.getElementById('matricula').value = '';
      document.getElementById('email').value = '';
      document.getElementById('reclamacao').value = '';
      fecharModalSuporte();
    })
    .catch(function(error) {
      Swal.fire({
        icon: 'error',
        title: 'Erro no envio',
        text: 'Ocorreu um erro ao enviar o e-mail: ' + JSON.stringify(error),
        confirmButtonText: 'Ok'
      });
    });
}



// Função removida para evitar duplicação
// Veja a implementação na linha ~445

function verificarEstrelasEExibirGrafico() {
  const modal = document.getElementById("modalTreino");
  const blocos = modal.querySelectorAll(".estrelas");

  let desempenho = [], desenvolvimento = [];

  for (let bloco of blocos) {
    const tipo = bloco.dataset.tipo;
    const nota = parseFloat(bloco.dataset.valor || 0);
    if (!nota) return; // ainda tem estrela não preenchida

    if (tipo === "desempenho") desempenho.push(nota);
    if (tipo === "desenvolvimento") desenvolvimento.push(nota);
  }

  const calcularMedia = arr => {
    // Verifica se todas as notas são 5.0
    const todasMaximas = arr.length > 0 && arr.every(nota => nota === 5);
    if (todasMaximas) return 5.0;
    
    // Caso contrário, calcula a média normal
    return arr.reduce((a, b) => a + b, 0) / arr.length;
  };

  const mediaDesempenho = calcularMedia(desempenho);
  const mediaDesenvolvimento = calcularMedia(desenvolvimento);

  desenharGraficoFinalSemana1(
    parseFloat(mediaDesempenho.toFixed(2)),
    parseFloat(mediaDesenvolvimento.toFixed(2))
  );
}




let graficoFinalInstancia = null;

function desenharGraficoFinalSemana1(mediaDesempenho, mediaDesenvolvimento) {
  const canvas = document.getElementById('graficoFinalSemana1');
  if (!canvas) return;
  const ctx = canvas.getContext('2d');

  if (graficoFinalInstancia) {
    graficoFinalInstancia.data.datasets[0].data = [mediaDesempenho, mediaDesenvolvimento];
    graficoFinalInstancia.update();
    return;
  }

  graficoFinalInstancia = new Chart(ctx, {
    type: 'bar',
    data: {
      labels: ['Desempenho', 'Desenvolvimento'],
      datasets: [{
        label: 'Média Final',
        data: [mediaDesempenho, mediaDesenvolvimento],
        backgroundColor: ['#3498db', '#e67e22']
      }]
    },
    options: {
      responsive: true,
      scales: {
        y: {
          beginAtZero: true,
          max: 5
        }
      }
    }
  });
}



let funcionarioAtual = "Funcionário 1"; // Variável global para armazenar o funcionário atualmente selecionado

function trocarFuncionario() {
  const selecao = document.getElementById("selecaoFuncionario").value;

  // Esconde os dois conteúdos
  document.getElementById("conteudo-func1").style.display = "none";
  document.getElementById("conteudo-func2").style.display = "none";

  // Mostra apenas o conteúdo do funcionário selecionado
  if (selecao === "func1") {
    document.getElementById("conteudo-func1").style.display = "block";
  } else if (selecao === "func2") {
    document.getElementById("conteudo-func2").style.display = "block";
  }
}


function abrirUpload(titulo) {
  alert(`Você selecionou enviar: ${titulo} para ${funcionarioAtual}`);
  // Pode abrir modal com input file ou salvar no localStorage
}

function abrirFormulario(formId) {
  document.querySelectorAll('.formulario-preenchivel').forEach(f => f.style.display = 'none');
  const form = document.getElementById(formId);
  if (form) form.style.display = 'block';
}

function abrirUpload(titulo, idVisualizacao) {
  const input = document.createElement("input");
  input.type = "file";
  input.accept = "image/*,application/pdf";

  input.onchange = () => {
    const file = input.files[0];
    if (!file) return;

    const reader = new FileReader();
    reader.onload = function(e) {
      const area = document.getElementById(idVisualizacao);
      if (!area) return;

      if (file.type.startsWith("image/")) {
        area.innerHTML = `<p><strong>${titulo}</strong></p><img src="${e.target.result}" alt="${titulo}" style="max-width: 100%; margin-top: 10px; border: 1px solid #ccc;">`;
      } else if (file.type === "application/pdf") {
        area.innerHTML = `<p><strong>${titulo}</strong></p><embed src="${e.target.result}" type="application/pdf" width="100%" height="400px" style="margin-top: 10px;">`;
      } else {
        area.innerHTML = `<p>📎 ${file.name} (formato não suportado para visualização)</p>`;
      }
    };

    reader.readAsDataURL(file);
  };

  input.click();
}






function abrirModalAdicionarFuncionario() {
  document.getElementById("cadastro-nomefuncionario").value = '';
  document.getElementById("cadastro-matricula").value = '';
  document.getElementById("cadastro-cargo").value = '';
  document.getElementById("modalFuncionario").style.display = "block";
}

function fecharModalFuncionario() {
  document.getElementById("modalFuncionario").style.display = "none";
}

function cadastrarFuncionario() {
  const nome = document.getElementById("cadastro-nomefuncionario").value;
  const matricula = document.getElementById("cadastro-matricula").value;
  const cargo = document.getElementById("cadastro-cargo").value;

  if (!nome || !matricula || !cargo) {
    alert("Preencha todos os campos!");
    return;
  }

  // Parâmetros para o email
const templateParams = {
  nome: nomeFuncionario,  // variável que você já usa no cadastro
  idade: idadeFuncionario,
  cargo: cargoFuncionario,
  setor: setorFuncionario
};

// Envia o e-mail
emailjs.send('service_xhcf6pq', 'template_yucamipa', templateParams)
  .then(function(response) {
    console.log('Email enviado com sucesso!', response.status, response.text);
  }, function(error) {
    console.error('Erro ao enviar o email:', error);
  });
}

// Função para habilitar todos os elementos de formulário
function habilitarElementosFormulario() {
  // Habilitar todos os inputs, textareas e selects
  document.querySelectorAll('input, textarea, select').forEach(el => {
    el.disabled = false;
  });
  
  // Habilitar todos os botões
  document.querySelectorAll('button').forEach(el => {
    el.disabled = false;
  });
  
  // Garantir que os eventos de clique funcionem nos botões de formulário
  document.querySelectorAll('.botao-form').forEach(botao => {
    // Remover eventos antigos para evitar duplicação
    const novoElemento = botao.cloneNode(true);
    botao.parentNode.replaceChild(novoElemento, botao);
    
    // Adicionar evento de clique baseado no texto do botão
    if (novoElemento.textContent.includes('Salvar')) {
      novoElemento.addEventListener('click', function() {
        alert('Formulário salvo com sucesso!');
      });
    } else if (novoElemento.textContent.includes('Editar')) {
      novoElemento.addEventListener('click', function() {
        alert('Modo de edição ativado!');
      });
    } else if (novoElemento.textContent.includes('Baixar')) {
      novoElemento.addEventListener('click', function() {
        const form = this.closest('details');
        if (form) {
          baixarPDF(form.id || 'formulario', 'formulario.pdf');
        }
      });
    }
  });
  
  // Garantir que os summaries sejam clicáveis
  document.querySelectorAll('summary').forEach(summary => {
    summary.style.pointerEvents = 'auto';
    summary.style.cursor = 'pointer';
  });
}

// Inicializar tudo quando o documento estiver carregado
document.addEventListener('DOMContentLoaded', function() {
  // Inicializar todas as assinaturas
  // As chamadas iniciarAssinatura já existem no código
  
  // Habilitar todos os elementos de formulário
  habilitarElementosFormulario();
  
  // Carregar dados salvos se existirem
  if (typeof preencherFormulariosSalvos === 'function') {
    preencherFormulariosSalvos();
  }
});

document.getElementById('botao-perfil')
    ?.addEventListener('click', togglePerfilDropdown);

    function togglePerfilDropdown() {
    const dropdown = document.querySelector('.perfil-dropdown');
    if (!dropdown) return;

    dropdown.classList.toggle('show');

    // Fecha se clicar fora
    document.addEventListener('click', function handleOutsideClick(e) {
        if (!dropdown.contains(e.target) && !e.target.closest('#botao-perfil')) {
            dropdown.classList.remove('show');
            document.removeEventListener('click', handleOutsideClick);
        }
    });
}

/* ===== PERFIL DROPDOWN: implementação única e defensiva ===== */
document.addEventListener('DOMContentLoaded', function () {
  const botao = document.getElementById('botao-perfil');
  const dropdown = document.getElementById('perfilDropdown');

  function handleOutsideClick(ev) {
    if (!dropdown || !botao) return;
    if (!ev || !ev.target) return;
    if (!dropdown.contains(ev.target) && !botao.contains(ev.target)) {
      closeDropdown();
    }
  }

  function openDropdown(){
    dropdown.classList.add('show');
    document.addEventListener('click', handleOutsideClick);
  }

  function closeDropdown(){
    dropdown.classList.remove('show');
    document.removeEventListener('click', handleOutsideClick);
  }

  function togglePerfilDropdown(e){
    if (e && typeof e.stopPropagation === 'function') e.stopPropagation();
    if (dropdown.classList.contains('show')) closeDropdown();
    else openDropdown();
  }

  // expõe para onclick inline
  window.togglePerfilDropdown = togglePerfilDropdown;

  // remove listeners antigos no botão (clonando) e adiciona o listener limpo
  if (botao && botao.parentNode) {
    const novo = botao.cloneNode(true);
    botao.parentNode.replaceChild(novo, botao);
    novo.addEventListener('click', togglePerfilDropdown);
  }
});

document.querySelectorAll('.status-treino').forEach(radio => {
  radio.addEventListener('change', async (e) => {
    const treinoId = e.target.closest('.treino').dataset.id;
    const realizado = e.target.value === "true";
    await db.collection("treinamentos").doc(treinoId).set({
      realizado: realizado
    });
    console.log(`Treino ${treinoId} → ${realizado ? "Realizado" : "Não realizado"}`);
  });
});

console.log('Registrando evento DOMContentLoaded');

// Função para inicializar todas as assinaturas
function inicializarTodasAssinaturas() {
  console.log('Inicializando todas as assinaturas');
  
  // Lista de todas as assinaturas
  const assinaturas = [
    ['assinaturaintegracao', 'limpar-assinaturaintegracao'],
    ['assinatura1', 'limpar-assinatura1'],
    ['assinaturabpf', 'limpar-assinaturabpf'],
    ['assinatura2', 'limpar-assinatura2'],
    ['assinaturaseguranca', 'limpar-assinaturaseguranca'],
    ['assinatura3', 'limpar-assinatura3'],
    ['assinaturaepis', 'limpar-assinaturaepis'],
    ['assinatura4', 'limpar-assinatura4'],
    ['assinaturafssc', 'limpar-assinaturafssc'],
    ['assinatura5', 'limpar-assinatura5'],
    ['assinaturaiso9001', 'limpar-assinaturaiso9001'],
    ['assinatura6', 'limpar-assinatura6'],
    ['assinaturaiso45001', 'limpar-assinaturaiso45001'],
    ['assinatura7', 'limpar-assinatura7'],
    ['assinaturarastreabilidade', 'limpar-assinaturarastreabilidade'],
    ['assinatura8', 'limpar-assinatura8'],
    ['assinatura9', 'limpar-assinatura9'],
    ['assinaturaintegracaowl', 'limpar-assinaturaintegracaowl'],
    ['assinatura10', 'limpar-assinatura10'],
    ['assinaturabpfwl', 'limpar-assinaturabpfwl'],
    ['assinatura11', 'limpar-assinatura11'],
    ['assinaturasegurancawl', 'limpar-assinaturasegurancawl'],
    ['assinatura12', 'limpar-assinatura12'],
    ['assinaturaepiswl', 'limpar-assinaturaepiswl'],
    ['assinatura13', 'limpar-assinatura13'],
    ['assinaturafsscwl', 'limpar-assinaturafsscwl'],
    ['assinatura14', 'limpar-assinatura14'],
    ['assinaturaiso9001wl', 'limpar-assinaturaiso9001wl'],
    ['assinatura15', 'limpar-assinatura15'],
    ['assinaturaiso45001wl', 'limpar-assinaturaiso45001wl'],
    ['assinatura16', 'limpar-assinatura16'],
    ['assinaturanr12wl', 'limpar-assinaturanr12wl'],
    ['assinatura17', 'limpar-assinatura17'],
    ['assinaturahaccpwl', 'limpar-assinaturahaccpwl'],
    ['assinatura18', 'limpar-assinatura18'],
    ['assinaturaprocessowl', 'limpar-assinaturaprocessowl'],
    ['assinatura19', 'limpar-assinatura19'],
    ['assinatura5swl', 'limpar-assinatura5swl'],
    ['assinatura20', 'limpar-assinatura20'],
    ['assinaturadescartewl', 'limpar-assinaturadescartewl'],
    ['assinatura21', 'limpar-assinatura21'],
    ['assinatura22', 'limpar-assinatura22']
  ];
  
  // Inicializar cada assinatura
  assinaturas.forEach(([canvasId, limparId]) => {
    if (document.getElementById(canvasId)) {
      iniciarAssinatura(canvasId, limparId);
    }
  });
}

// Evento DOMContentLoaded
document.addEventListener("DOMContentLoaded", () => {
  console.log('DOMContentLoaded disparado');
  setTimeout(inicializarTodasAssinaturas, 500);
});

// Inicialização alternativa caso o DOMContentLoaded já tenha ocorrido
console.log('Verificando se o DOM já está carregado');
if (document.readyState === 'complete' || document.readyState === 'interactive') {
  console.log('DOM já carregado, inicializando assinaturas diretamente');
  setTimeout(inicializarTodasAssinaturas, 500);
}











(function(){
  const key = "atestados_v2";
  const inputArquivo = document.getElementById("upload-arquivo");
  const inputFoto = document.getElementById("upload-foto");
  const btnArquivo = document.getElementById("btn-anexar-arquivo");
  const btnFoto = document.getElementById("btn-anexar-foto");
  const lista = document.getElementById("lista-arquivos");
  const btnRemover = document.getElementById("btn-remover-selecionados");
  const chkTudo = document.getElementById("chk-selecionar-tudo");

  let itens = JSON.parse(localStorage.getItem(key) || "[]");

  function salvar() {
    localStorage.setItem(key, JSON.stringify(itens));
  }

  function criarCard(item, index) {
    const wrapper = document.createElement("div");
    wrapper.className = "file-card";
    wrapper.dataset.idx = index;

    // preview
    const preview = document.createElement("div");
    preview.className = "preview";
    if (item.type && item.type.startsWith("image/")) {
      const img = document.createElement("img");
      img.src = item.url;
      img.alt = item.name;
      preview.appendChild(img);
    } else {
      // ícone simples com extensão
      const ext = (item.name.split(".").pop() || "").toUpperCase();
      preview.innerHTML = `<div style="font-weight:700;color:#444">${ext}</div>`;
    }

    // info
    const info = document.createElement("div");
    info.className = "file-info";
    const nome = document.createElement("div");
    nome.className = "nome";
    nome.textContent = item.name;
    const meta = document.createElement("div");
    meta.className = "meta";
    const date = new Date(item.date);
    meta.textContent = `${(item.size/1024).toFixed(1)} KB • ${date.toLocaleString()}`;

    info.appendChild(nome);
    info.appendChild(meta);

    // actions
    const actions = document.createElement("div");
    actions.className = "file-actions";
    // abrir (se suporta)
    const abrir = document.createElement("a");
    abrir.className = "abrir";
    abrir.href = item.url;
    abrir.target = "_blank";
    abrir.textContent = "Abrir";
    // botão download
    const baixar = document.createElement("a");
    baixar.className = "acao";
    baixar.href = item.url;
    baixar.download = item.name;
    baixar.textContent = "Download";
    // checkbox
    const checkbox = document.createElement("input");
    checkbox.type = "checkbox";
    checkbox.className = "sel";
    checkbox.dataset.idx = index;

    actions.appendChild(abrir);
    actions.appendChild(baixar);
    actions.appendChild(checkbox);

    wrapper.appendChild(preview);
    wrapper.appendChild(info);
    wrapper.appendChild(actions);

    return wrapper;
  }

  function render() {
    lista.innerHTML = "";
    if (itens.length === 0) {
      lista.innerHTML = '<div style="color:#666;padding:12px;border-radius:8px;background:#fbfbfb;border:1px dashed #e6e6e6">Nenhum arquivo enviado ainda.</div>';
      return;
    }
    itens.forEach((it, idx) => {
      const card = criarCard(it, idx);
      lista.appendChild(card);
    });
  }

  function adicionarArquivo(file) {
    const reader = new FileReader();
    reader.onload = function(e) {
      itens.push({
        id: Date.now() + Math.random(),
        name: file.name,
        type: file.type,
        size: file.size,
        date: Date.now(),
        url: e.target.result
      });
      salvar();
      render();
    };
    reader.readAsDataURL(file);
  }

  // eventos de UI
  btnArquivo.addEventListener("click", () => inputArquivo.click());
  btnFoto.addEventListener("click", () => inputFoto.click());

  inputArquivo.addEventListener("change", (ev) => {
    if (ev.target.files.length) adicionarArquivo(ev.target.files[0]);
    ev.target.value = "";
  });
  inputFoto.addEventListener("change", (ev) => {
    if (ev.target.files.length) adicionarArquivo(ev.target.files[0]);
    ev.target.value = "";
  });

  // remover selecionados
  btnRemover.addEventListener("click", () => {
    const checkboxes = lista.querySelectorAll("input.sel:checked");
    if (!checkboxes.length) return alert("Selecione ao menos um arquivo para remover.");
    const ids = Array.from(checkboxes).map(c => parseInt(c.dataset.idx));
    // remover pelos índices selecionados
    itens = itens.filter((_, i) => !ids.includes(i));
    salvar();
    render();
    chkTudo.checked = false;
  });

  // selecionar tudo
  chkTudo.addEventListener("change", () => {
    const all = lista.querySelectorAll("input.sel");
    all.forEach(chk => chk.checked = chkTudo.checked);
  })
});





// Função para carregar uma assinatura pelo ID
async function carregarAssinatura(imgId, assinaturaId) {
  const img = document.getElementById(imgId);
  if (!img) return;

  const { data, error } = await supabaseClient
    .from("assinaturas")
    .select("imagem")
    .eq("id", assinaturaId)
    .single();

  if (error) {
    console.error(`Erro ao buscar assinatura ${assinaturaId}:`, error);
    img.alt = "Erro ao carregar";
    return;
  }

  if (data && data.imagem) {
    img.src = data.imagem;
  } else {
    img.alt = "Assinatura não encontrada";
  }
}

// Lista de todas as assinaturas que o gestor precisa carregar
const assinaturasParaCarregar = [
  ["img-assinatura-integracao", "assinatura-integracao"],
  ["img-assinatura-bpf", "assinatura-bpf"],
  ["img-assinatura-seguranca", "assinatura-seguranca"],
  ["img-assinatura-epis", "assinatura-epis"],
  ["img-assinatura-fssc", "assinatura-fssc"],
  ["img-assinatura-iso9001", "assinatura-iso9001"],
  ["img-assinatura-iso45001", "assinatura-iso45001"],
  ["img-assinatura-rastreabilidade", "assinatura-rastreabilidade"]
];


async function carregarAssinatura(imgId, assinaturaId) {
  const img = document.getElementById(imgId);
  const { data, error } = await supabaseClient
    .from("assinaturas")
    .select("*")
    .eq("id", assinaturaId)
    .single();

  if (error) {
    console.error(`Erro ao buscar assinatura ${assinaturaId}:`, error);
    return;
  }

  // 📌 Assinatura (imagem)
  if (data.imagem && img) {
    img.src = data.imagem;
  }

  // 📌 Datas (tenta tanto dataassinaturaX quanto data_assinaturaX)
  for (let i = 1; i <= 8; i++) {
    const el = document.getElementById("dataassinatura" + i);
    const valor =
      data["dataassinatura" + i] || data["data_assinatura" + i] || "";

    if (el && valor) {
      if (el.tagName === "INPUT") {
        el.value = valor;
      } else {
        el.innerText = valor;
      }
    }
  }

  // 📌 Checkboxes confirmo/naoconfirmo
  for (let i = 1; i <= 3; i++) {
    const conf = document.getElementById("confirmo" + i);
    const naoConf = document.getElementById("naoconfirmo" + i);
    if (conf) conf.checked = !!data["confirmo" + i];
    if (naoConf) naoConf.checked = !!data["naoconfirmo" + i];
  }

  // 📌 Checkboxes realizado
  for (let i = 1; i <= 26; i++) {
    const r = document.getElementById("realizado" + i);
    if (r) r.checked = !!data["realizado" + i];
  }
}

async function carregarDados() {
  await carregarAssinatura("img-assinatura-fssc", "assinatura-fssc");
  await carregarAssinatura("img-assinatura-integracao", "assinatura-integracao");
  await carregarAssinatura("img-assinatura-bpf", "assinatura-bpf");
  await carregarAssinatura("img-assinatura-seguranca", "assinatura-seguranca");
  await carregarAssinatura("img-assinatura-epis", "assinatura-epis");
  await carregarAssinatura("img-assinatura-iso9001", "assinatura-iso9001");
}

document.addEventListener("DOMContentLoaded", carregarDados);




// Abrir modal
function abrirModalAdicionarFuncionario() {
  document.getElementById('modalAdicionarFuncionario').style.display = 'block';
}

// Fechar modal
function fecharModalAdicionarFuncionario() {
  document.getElementById('modalAdicionarFuncionario').style.display = 'none';
}

// Função para adicionar funcionário
function adicionarFuncionario() {
  const nome = document.getElementById('nomeFuncionario').value.trim();
  const idade = document.getElementById('idadeFuncionario').value.trim();
  const cargo = document.getElementById('cargoFuncionario').value.trim();
  const setor = document.getElementById('setorFuncionario').value.trim();
  const fotoInput = document.getElementById('fotoFuncionario');

  if (!nome || !idade || !cargo || !setor) {
    alert("Preencha todos os campos!");
    return;
  }

  let fotoURL = "imagens/fotopadrao.png"; // foto padrão se não enviar
  if (fotoInput.files && fotoInput.files[0]) {
    fotoURL = URL.createObjectURL(fotoInput.files[0]);
  }

  // Gerar ID único para o funcionário baseado no nome
  const funcionarioId = nome.toLowerCase().replace(/\s+/g, '-').replace(/[^a-z0-9-]/g, '');
  
  const containerPerfis = document.querySelector('#onthejob .linha-perfis');

  const novoPerfil = document.createElement('div');
  novoPerfil.classList.add('caixa-perfil');
  novoPerfil.innerHTML = `
    <h2>Perfil do Funcionário</h2>
    <img class="fotoyudd" src="${fotoURL}" style="width: 100px; height: 140px; border-radius: 50%;" />
    <p><strong>Nome:</strong> ${nome}</p>
    <p><strong>Idade:</strong> ${idade} anos</p>
    <p><strong>Cargo:</strong> ${cargo}</p>
    <p><strong>Setor:</strong> ${setor}</p>
    <p><strong>Tempo de empresa:</strong> Recém-admitido</p>
    <div class="botoes-perfil">
      <button onclick="mostrarSubAbaPerfil('conteudo-${funcionarioId}-onthejob')">ON THE JOB</button>
      <button type="button" onclick="abrirCriacaoFormulario('conteudo-${funcionarioId}-onthejob')">
        ➕ Adicionar Formulário
      </button>
    </div>
    
    <!-- Conteúdo ON THE JOB do novo funcionário -->
    <div class="subconteudo-perfil treino" data-id="onthejob" id="conteudo-${funcionarioId}-onthejob" style="display: none;">
      <p>Área de treinamentos ON THE JOB para ${nome}. Use o botão "Adicionar Formulário" para criar novos formulários de treinamento.</p>
    </div>
  `;
  containerPerfis.appendChild(novoPerfil);

  // --- Enviar e-mail usando EmailJS ---
  // Depois que salvar/criar o funcionário
const templateParams = {
  nome: nomeFuncionario,
  idade: idadeFuncionario,
  cargo: cargoFuncionario,
  setor: setorFuncionario
};

emailjs.send('service_xhcf6pq', 'template_yucamipa', templateParams)
  .then(function(response) {
    console.log('Email enviado com sucesso!', response.status, response.text);
    Swal.fire({
      icon: 'success',
      title: 'Funcionário cadastrado',
      text: 'E-mail enviado com sucesso!',
      timer: 3000,
      showConfirmButton: false
    });
  })
  .catch(function(error) {
    console.error('Erro ao enviar o email:', error);
    Swal.fire({
      icon: 'error',
      title: 'Erro no envio',
      text: 'Ocorreu um erro ao enviar o e-mail.',
      confirmButtonText: 'Ok'
    });
  });

  // Limpar campos e fechar modal
  document.getElementById('nomeFuncionario').value = '';
  document.getElementById('idadeFuncionario').value = '';
  document.getElementById('cargoFuncionario').value = '';
  document.getElementById('setorFuncionario').value = '';
  document.getElementById('fotoFuncionario').value = '';

  fecharModalAdicionarFuncionario();
}








/* ===========================
   DOCUMENTAÇÃO (Gestor) — DOM only (até dar F5)
   Lida com inputs duplicados por bloco usando seletores relativos
=========================== */
(function () {
  function initDocumentacaoGestor() {
    const docSection = document.querySelector('#documentos');
    if (!docSection) return;

    // Para cada "cards/aba" de documento
    docSection.querySelectorAll('.bloco-documento').forEach((bloco, idx) => {
      // Pega os elementos SEM depender de IDs globais (que se repetem)
      const inputArquivo =
        bloco.querySelector('input[type="file"]#anexarArquivo') ||
        bloco.querySelector('#upload-arquivo') ||
        bloco.querySelector('input[type="file"]');

      const inputFoto =
        bloco.querySelector('input[type="file"]#anexarFoto') ||
        bloco.querySelector('#upload-foto');

      const chkSelecionarTudo =
        bloco.querySelector('#selecionarTudo') ||
        bloco.querySelector('#chk-selecionar-tudo');

      const btnRemover =
        bloco.querySelector('#removerSelecionados') ||
        bloco.querySelector('#btn-remover-selecionados');

      const preview = bloco.querySelector('.visualizacao-arquivo');
      if (!preview) return;

      // cria itens visuais
      function addArquivosNaLista(fileList) {
        Array.from(fileList).forEach((file) => {
          const url = URL.createObjectURL(file);

          const item = document.createElement('div');
          item.className = 'doc-item';
          item.style.display = 'flex';
          item.style.alignItems = 'center';
          item.style.gap = '8px';
          item.style.margin = '6px 0';

          const chk = document.createElement('input');
          chk.type = 'checkbox';
          chk.className = 'doc-select';

          const link = document.createElement('a');
          link.href = url;
          link.target = '_blank';
          link.download = file.name;
          link.textContent = file.name;

          item.appendChild(chk);

          if (file.type && file.type.startsWith('image/')) {
            const img = document.createElement('img');
            img.src = url;
            img.alt = file.name;
            img.style.maxHeight = '60px';
            img.style.maxWidth = '80px';
            img.style.borderRadius = '4px';
            item.appendChild(img);
          } else {
            const icone = document.createElement('span');
            icone.textContent = '📄';
            item.appendChild(icone);
          }

          item.appendChild(link);
          preview.appendChild(item);
        });
      }

      // Eventos
      if (inputArquivo) {
        inputArquivo.addEventListener('change', (e) => {
          if (e.target.files && e.target.files.length) {
            addArquivosNaLista(e.target.files);
          }
          e.target.value = ''; // permite re-selecionar o mesmo arquivo
        });
      }

      if (inputFoto) {
        inputFoto.addEventListener('change', (e) => {
          if (e.target.files && e.target.files.length) {
            addArquivosNaLista(e.target.files);
          }
          e.target.value = '';
        });
      }

      if (chkSelecionarTudo) {
        chkSelecionarTudo.addEventListener('change', (e) => {
          preview
            .querySelectorAll('input.doc-select')
            .forEach((c) => (c.checked = e.target.checked));
        });
      }

      if (btnRemover) {
        btnRemover.addEventListener('click', () => {
          preview
            .querySelectorAll('input.doc-select:checked')
            .forEach((c) => {
              const item = c.closest('.doc-item');
              if (item) {
                const blobLink = item.querySelector('a[href^="blob:"]');
                if (blobLink) URL.revokeObjectURL(blobLink.href);
                item.remove();
              }
            });
          if (chkSelecionarTudo) chkSelecionarTudo.checked = false;
        });
      }
    });
  }

  document.addEventListener('DOMContentLoaded', initDocumentacaoGestor);
})();








function criarFormularioDoModal() {
  const nome = document.getElementById("formNome").value.trim();
  const objetivo = document.getElementById("formObjetivo").value.trim();

  // pega os pontos da UL (com botão +)
  const lista = document.getElementById("listaPontos");
  const pontos = Array.from(lista.querySelectorAll("li")).map(li =>
    li.firstChild.textContent.trim()
  );

  if (!nome) {
    alert("Digite um nome para o formulário!");
    return;
  }

  // ✅ CHAME A FUNÇÃO CORRETA AQUI:
  adicionarFormularioOnTheJob(funcionarioFormAtual, nome, objetivo, pontos);

  // limpa modal
  document.getElementById("formNome").value = "";
  document.getElementById("formObjetivo").value = "";
  lista.innerHTML = "";
  fecharModalForm();
}









function adicionarFormularioOnTheJob(funcionarioId) {
  let container = getOrCreateContainer(funcionarioId, "onjob");
  if (!container) {
    const alvo = document.getElementById('conteudo-' + funcionarioId + '-onjob');
    if (alvo) {
      container = document.createElement('div');
      container.id = 'onTheJobContainer_' + funcionarioId;
      alvo.insertBefore(container, alvo.firstChild);
    }
  }
  if (!container) return;

  // limpa msg inicial, se houver
  if (container.children.length === 0 || 
      (container.children.length === 1 && container.firstElementChild.tagName === 'P')) {
    container.innerHTML = '';
  }

  const uid = 'onjob-' + funcionarioId + '-' + Date.now();

  const bloco = document.createElement('details');
  bloco.className = 'bloco-formulario onjob-form';
  bloco.open = true;
  bloco.innerHTML = `
    <summary>📋 ON THE JOB — <span class="data-display">${new Date().toLocaleDateString()}</span></summary>

    <div class="onjob-cabecalho" 
         style="display:grid;gap:10px;margin:12px 0;grid-template-columns:repeat(6,minmax(0,1fr));">
      <label style="display:flex;flex-direction:column;font-size:12px;">
        Funcionário
        <input id="${uid}-func" type="text" placeholder="Nome do funcionário" style="padding:8px;border:1px solid #ccc;border-radius:8px;">
      </label>
      <label style="display:flex;flex-direction:column;font-size:12px;">
        Matrícula
        <input id="${uid}-mat" type="text" style="padding:8px;border:1px solid #ccc;border-radius:8px;">
      </label>
      <label style="display:flex;flex-direction:column;font-size:12px;">
        Setor
        <input id="${uid}-setor" type="text" style="padding:8px;border:1px solid #ccc;border-radius:8px;">
      </label>
      <label style="display:flex;flex-direction:column;font-size:12px;">
        Supervisor
        <input id="${uid}-sup" type="text" placeholder="Nome do responsável" style="padding:8px;border:1px solid #ccc;border-radius:8px;">
      </label>
      <label style="display:flex;flex-direction:column;font-size:12px;">
        Data
        <input id="${uid}-data" type="date" style="padding:8px;border:1px solid #ccc;border-radius:8px;">
      </label>
      <label style="display:flex;flex-direction:column;font-size:12px;">
        Duração (h)
        <input id="${uid}-dur" type="number" step="0.5" min="0" style="padding:8px;border:1px solid #ccc;border-radius:8px;">
      </label>
    </div>

    <div class="onjob-observacoes" style="margin-top:8px;">
      <label style="display:block;font-size:12px;margin-bottom:6px;">Observações</label>
      <textarea id="${uid}-obs" rows="4" style="width:100%;padding:10px;border:1px solid #ccc;border-radius:8px;resize:vertical;"></textarea>
    </div>

    <div class="onjob-acoes" style="display:flex;gap:10px;justify-content:flex-end;margin-top:12px;">
      <button type="button" class="btn-salvar-onjob" data-uid="${uid}" data-funcionario="${funcionarioId}"
              style="padding:8px 14px;border:none;border-radius:8px;cursor:pointer;background:#2563eb;color:#fff;">
        Salvar
      </button>
      <button type="button" class="btn-remover-onjob"
              style="padding:8px 14px;border:none;border-radius:8px;cursor:pointer;background:#e11d48;color:#fff;">
        Remover
      </button>
    </div>
  `;

  container.insertBefore(bloco, container.firstChild); // insere no topo da aba ON THE JOB
}






document.addEventListener('click', function (e) {
  const btnRem = e.target.closest('.btn-remover-onjob');
  if (btnRem) {
    const bloco = btnRem.closest('details');
    if (bloco) bloco.remove();
    return;
  }

  const btnSalvar = e.target.closest('.btn-salvar-onjob');
  if (btnSalvar) {
    const uid = btnSalvar.dataset.uid;
    const dados = {
      funcionarioId: btnSalvar.dataset.funcionario,
      funcionario: document.getElementById(uid + '-func')?.value || '',
      matricula:   document.getElementById(uid + '-mat')?.value || '',
      setor:       document.getElementById(uid + '-setor')?.value || '',
      supervisor:  document.getElementById(uid + '-sup')?.value || '',
      data:        document.getElementById(uid + '-data')?.value || '',
      duracao:     document.getElementById(uid + '-dur')?.value || '',
      observacoes: document.getElementById(uid + '-obs')?.value || ''
    };
    console.log('ON THE JOB salvo:', dados);
    Swal && Swal.fire ? Swal.fire({icon:'success',title:'Formulário salvo!',timer:1500,showConfirmButton:false})
                      : alert('Formulário salvo!');
  }
});













// Guardar qual funcionário está recebendo o formulário
let funcionarioFormAtual = null;

// Abre o modal de criação de formulário
// Abrir modal
function abrirCriacaoFormulario(funcionarioId) {
  funcionarioFormAtual = funcionarioId; // guarda o funcionário onde salvar
  document.getElementById("modalCriarFormulario").style.display = "flex";
  document.getElementById("listaPontos").innerHTML = "";
  document.getElementById("tituloFormulario").value = "";
  document.getElementById("objetivoFormulario").value = "";
  pontosTemp = [];
}

// Fechar modal
function fecharCriacaoFormulario() {
  document.getElementById("modalCriarFormulario").style.display = "none";
}

// Lista temporária dos pontos
let pontosTemp = [];

// Adicionar pontos no modal
function adicionarPonto() {
  const ponto = document.getElementById("novoPonto").value.trim();
  if (ponto !== "") {
    pontosTemp.push(ponto);
    document.getElementById("listaPontos").innerHTML =
      pontosTemp.map(p => `<div>• ${p}</div>`).join("");
    document.getElementById("novoPonto").value = "";
  }
}

// Função para salvar o formulário do modal
function salvarFormularioModal() {
  const titulo = document.getElementById("tituloFormulario").value.trim();
  const objetivo = document.getElementById("objetivoFormulario").value.trim();
  
  if (!titulo || !objetivo || pontosTemp.length === 0) {
    alert("Preencha o título, objetivo e adicione pelo menos um ponto observado!");
    return;
  }
  
  if (!funcionarioFormAtual) {
    alert("Erro: funcionário não identificado!");
    return;
  }
  
  // Buscar o container do funcionário
  const container = document.getElementById(funcionarioFormAtual);
  if (!container) {
    alert("Container do funcionário não encontrado!");
    return;
  }
  
  // Criar o formulário baseado na imagem enviada
  const hoje = new Date().toLocaleDateString("pt-BR");
  const uid = Date.now();
  
  const novoFormulario = document.createElement("details");
  novoFormulario.open = true;
  novoFormulario.innerHTML = `
    <summary><strong>${titulo}</strong></summary>
    
    <p><strong>Objetivo:</strong> ${objetivo}</p>
    
    <div style="display:flex;gap:12px;flex-wrap:wrap;align-items:center;margin-top:10px;">
      <label>Funcionário: <input type="text" placeholder="Nome do colaborador"></label>
      <label>Matrícula: <input type="text" placeholder="Matrícula do funcionário"></label>
    </div>
    
    <div style="margin-top:6px;">
      <label>Supervisor responsável: <input type="text" placeholder="Nome do supervisor"></label>
    </div>
    
    <div style="margin-top:6px;">
      <label>Data da realização: <input type="date"></label>
    </div>
    
    <div style="margin-top:6px;">
      <label>Duração Estimada: 
        <input type="number" min="0" max="23" style="width:60px"> Horas
        <input type="number" min="0" max="59" style="width:60px"> Minutos
      </label>
    </div>
    
    <div style="margin:8px 0">
      <strong>Status do Treinamento:</strong><br>
      <label><input type="radio" name="status_${uid}" value="realizado"> Realizado com sucesso</label><br>
      <label><input type="radio" name="status_${uid}" value="andamento"> Em andamento</label><br>
      <label><input type="radio" name="status_${uid}" value="nao"> Não realizado (Motivo: <input type="text" placeholder="Motivo"></label>
    </div>
    
    <p><strong>Observações do Supervisor:</strong></p>
    <textarea rows="3" style="width:100%;max-width:600px;"></textarea>
    
    <p><strong>Pontos observados:</strong></p>
    <ul>
      ${pontosTemp.map(p => `<li><label><input type="checkbox"> ${p}</label></li>`).join("")}
    </ul>
    
    <p><strong>Recomendações adicionais:</strong></p>
    <textarea rows="3" style="width:100%;max-width:600px;"></textarea>
    
    <p><strong>Assinatura do Funcionário:</strong></p>
    <canvas id="assin_${uid}_fun" width="400" height="120" style="border:1px solid #000;background:#fff;"></canvas>
    <button type="button" onclick="limparCanvas('assin_${uid}_fun')">Limpar</button>
    
    <p><strong>Assinatura do Supervisor:</strong></p>
    <canvas id="assin_${uid}_sup" width="400" height="120" style="border:1px solid #000;background:#fff;"></canvas>
    <button type="button" onclick="limparCanvas('assin_${uid}_sup')">Limpar</button>
    
    <div style="margin-top:12px;display:flex;gap:8px;">
      <button class="btn-cinza" onclick="salvarFormulario(this)">Salvar</button>
      <button class="btn-cinza" onclick="editarFormulario(this)">Editar</button>
      <button class="btn-cinza" onclick="baixarPDF(this.closest('details'), '${titulo}')">Baixar PDF</button>
    </div>
  `;
  
  container.appendChild(novoFormulario);
  
  // Inicializar assinaturas nos canvas
  setTimeout(() => {
    if (typeof iniciarAssinatura === "function") {
      iniciarAssinatura(`assin_${uid}_fun`);
      iniciarAssinatura(`assin_${uid}_sup`);
    }
  }, 100);
  
  // Limpar e fechar modal
  document.getElementById("tituloFormulario").value = "";
  document.getElementById("objetivoFormulario").value = "";
  document.getElementById("listaPontos").innerHTML = "";
  pontosTemp = [];
  fecharCriacaoFormulario();

  // Adicionar estilos CSS para o botão Adicionar Formulário
  const style = document.createElement('style');
  style.textContent = `
    .header-onthejob {
      display: flex;
      justify-content: space-between;
      align-items: center;
      margin-bottom: 20px;
      padding: 15px;
      background: linear-gradient(135deg, #f8f9fa 0%, #e9ecef 100%);
      border-radius: 10px;
      border: 1px solid #dee2e6;
    }
    
    .header-onthejob p {
      margin: 0;
      font-weight: 500;
      color: #495057;
      flex: 1;
    }
    

  `;
  document.head.appendChild(style);
  
  // Notificação bonita de sucesso
  Swal.fire({
    icon: 'success',
    title: '✅ Formulário Criado!',
    text: `O formulário "${titulo}" foi adicionado com sucesso!`,
    timer: 3000,
    showConfirmButton: false,
    toast: true,
    position: 'top-end'
  });
}


  adicionarFormularioOnTheJob(funcionarioFormAtual, nome, objetivo, pontos);

  // limpar modal
  document.getElementById("formNome").value = "";
  document.getElementById("formObjetivo").value = "";
  lista.innerHTML = "";
  fecharModalForm();


// Adiciona formulário ao container On the Job
function adicionarFormularioOnTheJob(funcionarioId, nomeFormulario, objetivo, pontosObservados) {
  const container = document.querySelector(`#conteudo-${funcionarioId}-treinamentos`);
  if (!container) {
    alert("Erro: não encontrei a aba On the Job do funcionário.");
    return;
  }

  const uid = Date.now();

  const novoForm = document.createElement("details");
  novoForm.innerHTML = `
    <summary><strong>${nomeFormulario}</strong></summary>
    <p><strong>Objetivo:</strong> ${objetivo}</p>
    <p><strong>Pontos observados:</strong></p>
    <ul>
      ${pontosObservados.map(p => `<li><input type="checkbox"> ${p}</li>`).join('')}
    </ul>
    <p><strong>Assinatura do Funcionário:</strong></p>
    <canvas id="assin_${uid}_fun" width="400" height="150" style="border:1px solid #000; background:#fff;"></canvas>
    <button type="button" onclick="limparCanvas('assin_${uid}_fun')">Limpar</button>
    <p><strong>Assinatura do Supervisor:</strong></p>
    <canvas id="assin_${uid}_sup" width="400" height="150" style="border:1px solid #000; background:#fff;"></canvas>
    <button type="button" onclick="limparCanvas('assin_${uid}_sup')">Limpar</button>
    <br>
    <button class="btn-cinza" onclick="baixarPDF(this.closest('details'))">⬇️ Baixar</button>
    <button class="btn-cinza" onclick="this.closest('details').remove()">🗑 Excluir</button>
  `;

  container.appendChild(novoForm);

  // Inicializar os canvas
  if (typeof iniciarAssinatura === "function") {
    iniciarAssinatura(`assin_${uid}_fun`, `limpar_${uid}_fun`);
    iniciarAssinatura(`assin_${uid}_sup`, `limpar_${uid}_sup`);
  }
}













// ====== CRIAÇÃO RÁPIDA DE FORMULÁRIO ON THE JOB ======
(function () {
  let alvoCriacao = null;

  function uid() {
    return 'otj_' + Date.now() + '_' + Math.floor(Math.random() * 10000);
  }

  // Abre o modal e guarda o container alvo (ex.: "conteudo-yudd-onthejob")
  window.abrirCriacaoFormulario = function (idContainerAlvo) {
    alvoCriacao = idContainerAlvo;
    const modal = document.getElementById('modalCriarForm');
    if (!modal) return alert('Modal não encontrado.');
    // limpa campos
    ['cf-titulo','cf-funcionario','cf-matricula','cf-supervisor','cf-data','cf-horas','cf-minutos','cf-observacoes']
      .forEach(id => { const el = document.getElementById(id); if (el) el.value = ''; });
    modal.style.display = 'block';
    document.body.style.overflow = 'hidden';
  };

  window.fecharCriacaoFormulario = function () {
    const modal = document.getElementById('modalCriarForm');
    if (modal) modal.style.display = 'none';
    document.body.style.overflow = 'auto';
  };
})

  // Monta o HTML do <details> com os campos pedidos
  // Gera o formulário completão dentro do On the Job
function gerarFormularioHTML(dados) {
  const uid = Date.now(); // id único para inputs/assinaturas

  return `
    <details open>
      <summary><strong>${dados.titulo}</strong></summary>
      
      <p><strong>Objetivo:</strong> ${dados.objetivo}</p>

      <div style="display:flex;gap:12px;flex-wrap:wrap;align-items:center;margin-top:10px;">
        <label>Funcionário: <input type="text" placeholder="Nome do colaborador"></label>
        <label>Matrícula: <input type="text" placeholder="Matrícula do funcionário"></label>
      </div>

      <div style="margin-top:6px;">
        <label>Supervisor responsável: <input type="text" placeholder="Nome do supervisor"></label>
      </div>

      <div style="margin-top:6px;">
        <label>Data da realização: <input type="date"></label>
      </div>

      <div style="margin-top:6px;">
        <label>Duração Estimada: 
          <input type="number" min="0" max="23" style="width:60px"> Horas
          <input type="number" min="0" max="59" style="width:60px"> Minutos
        </label>
      </div>

      <div style="margin:8px 0">
        <strong>Status do Treinamento:</strong><br>
        <label><input type="radio" name="status_${uid}" value="realizado"> Realizado com sucesso</label><br>
        <label><input type="radio" name="status_${uid}" value="andamento"> Em andamento</label><br>
        <label><input type="radio" name="status_${uid}" value="nao"> Não realizado (Motivo: <input type="text" placeholder="Motivo"></label>
      </div>

      <p><strong>Observações do Supervisor:</strong></p>
      <textarea rows="3" style="width:100%;max-width:600px;"></textarea>

      <p><strong>Pontos observados:</strong></p>
      <ul>
        ${dados.pontos.map(p => `<li><label><input type="checkbox"> ${p}</label></li>`).join("")}
      </ul>

      <p><strong>Recomendações adicionais:</strong></p>
      <textarea rows="3" style="width:100%;max-width:600px;"></textarea>

      <p><strong>Assinatura do Funcionário:</strong></p>
      <canvas id="assin_${uid}_fun" width="400" height="120" style="border:1px solid #000;background:#fff;"></canvas>
      <button type="button" onclick="limparCanvas('assin_${uid}_fun')">Limpar</button>

      <p><strong>Assinatura do Supervisor:</strong></p>
      <canvas id="assin_${uid}_sup" width="400" height="120" style="border:1px solid #000;background:#fff;"></canvas>
      <button type="button" onclick="limparCanvas('assin_${uid}_sup')">Limpar</button>

      <div style="margin-top:12px;display:flex;gap:8px;">
        <button id="botao_padrao" type="button">Salvar</button>
        <button id="botao_padrao" type="button">Editar</button>
        <button id="botao_padrao" type="button">Baixar PDF</button>
      </div>
    </details>
  `;
}








// Use uma única versão robusta:
window.salvarFormularioOnTheJob = function () {
  // 1) Ler os campos do modal (aceita vários IDs possíveis)
  const getVal = (sel) => (document.querySelector(sel)?.value || "").trim();

  const titulo   = getVal("#cf-titulo, #tituloFormulario, #nomeTreinoInput");
  const objetivo = getVal("#cf-objetivo, #objetivoFormulario, #objetivoTreinoInput");

  // Tentar coletar pontos de uma <ul> com <li>... ou, se não houver, de um textarea/input
  let pontos = Array.from(
    document.querySelectorAll(
      "#listaPontosModal li, #listaPontos li, #pontosObservadosList li"
    )
  )
    .map(li => li.textContent.trim())
    .filter(Boolean);

  if (pontos.length === 0) {
    const textoPontos = getVal("#pontosObservadosInput, #cf-pontos, #novoPonto");
    pontos = textoPontos
      .split("\n")
      .map(s => s.trim())
      .filter(Boolean);
  }

  if (!titulo || !objetivo || pontos.length === 0) {
    alert("Preencha Título, Objetivo e pelo menos 1 ponto observado.");
    return;
  }

  // 2) Descobrir o funcionário alvo (id salvo no modal quando ele é aberto)
  const modal =
    document.getElementById("onthejobModal") ||
    document.getElementById("modalOnTheJob") ||
    document.querySelector(".modal.is-visible");

  const funcionarioId =
    modal?.dataset?.funcionarioId ||
    window.funcionarioIdAtivo ||
    // fallback: tenta pegar o primeiro container ON THE JOB visível
    (document.querySelector('[id^="conteudo-"][id$="-onjob"]')?.id.match(/^conteudo-(.+)-onjob$/) || [])[1];

  if (!funcionarioId) {
    console.error("Não foi possível identificar o funcionário ativo.");
    alert("Erro: funcionário não identificado.");
    return;
  }

  // 3) Container de destino
  const container =
    document.getElementById(`conteudo-${funcionarioId}-onjob`) ||
    document.querySelector('[id^="conteudo-"][id$="-onjob"]');

  if (!container) {
    alert("Container da aba ON THE JOB não encontrado.");
    return;
  }

  // 4) Montar o bloco e inserir
  const hoje = new Date().toLocaleDateString("pt-BR");
  const detalhes = document.createElement("details");
  detalhes.open = true;
  detalhes.className = "onjob-item";
  detalhes.innerHTML = `
    <summary><strong>${titulo}</strong></summary>
    <p><strong>Objetivo:</strong> ${objetivo}</p>
    <p><strong>Pontos observados:</strong></p>
    <ul>${pontos.map(p => `<li>${p}</li>`).join("")}</ul>
    <p><strong>Data:</strong> ${hoje}</p>
    <div class="form-buttons">
      <button class="botao-form remover" onclick="this.closest('details').remove()">🗑️ Remover</button>
    </div>
  `;

  container.prepend(detalhes);

  // 5) Limpar modal e fechar
  ["#cf-titulo","#tituloFormulario","#nomeTreinoInput",
   "#cf-objetivo","#objetivoFormulario","#objetivoTreinoInput",
   "#pontosObservadosInput","#cf-pontos","#novoPonto"].forEach(sel => {
    const el = document.querySelector(sel);
    if (el) el.value = "";
  });
  document.querySelectorAll(
    "#listaPontosModal li, #listaPontos li, #pontosObservadosList li"
  ).forEach(li => li.remove());

  if (modal) {
    modal.classList.remove("is-visible");
    modal.style.display = "none";
  }
};

// Função para limpar canvas de assinatura
function limparCanvas(canvasId) {
  console.log(`Tentando limpar canvas: ${canvasId}`);
  const canvas = document.getElementById(canvasId);
  if (canvas) {
    const ctx = canvas.getContext('2d');
    ctx.clearRect(0, 0, canvas.width, canvas.height);
    console.log(`Canvas ${canvasId} limpo com sucesso`);
  } else {
    console.error(`Canvas ${canvasId} não encontrado`);
  }
}

// Tornar a função global
window.limparCanvas = limparCanvas;
