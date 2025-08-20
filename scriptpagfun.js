
  // Verificar se o elemento existe
  const section = document.getElementById(id);
  if (!section) {
    console.error('Seção não encontrada:', id);
    return;
  }
  
  // Atualizar classes das seções
  document.querySelectorAll('.section').forEach(sec => {
    sec.classList.remove('active');
    sec.style.display = 'none';
  });
  
  section.classList.add('active');
  section.style.display = 'block';
  
  // Salvar a seção atual no localStorage
  localStorage.setItem('lastSection', id);
  
  // Atualizar botões da sidebar
  document.querySelectorAll('.sidebar-nav button').forEach(btn => {
    btn.classList.remove('active');
    let sectionId;
    const onclickAttr = btn.getAttribute('onclick');
    if (onclickAttr) {
      const match = onclickAttr.match(/showSection\('(.*?)'\)/);
      if (match && match[1]) {
        sectionId = match[1];
      }
    }
    
    if (sectionId === id) {
      btn.classList.add('active');
      btn.style.backgroundColor = '#0066cc';
      btn.style.fontWeight = 'bold';
    } else {
      btn.style.backgroundColor = '';
      btn.style.fontWeight = '';
    }
  });
  
  // Se a seção for treinamento, mostrar a subaba padrão
  if (id === 'treinamento') {
    mostrarSubAbaPerfil('onthejob-yudd', document.querySelector('.btn-subtreinamento'));
  }


    function showDetails(monthId) {
      document.querySelectorAll('.payroll-details').forEach(detail => detail.style.display = 'none');
      document.getElementById('details-' + monthId).style.display = 'block';
    }

  function mostrarSubAbaPerfil(id, botaoClicado) {
    // Esconder todas as subabas
    document.querySelectorAll('.subconteudo-treino').forEach(div => div.style.display = 'none');
    document.getElementById(id).style.display = 'block';

    // Atualizar botões ativos
    document.querySelectorAll('.btn-subtreinamento').forEach(btn => btn.classList.remove('ativo'));
    if (botaoClicado) {
      botaoClicado.classList.add('ativo');
    }
  }

  // Inicializar a página ao carregar
document.addEventListener('DOMContentLoaded', () => {
  console.log('DOM carregado, inicializando página...');
  // Mostrar a seção de exames por padrão (ou a última seção visitada)
  const lastSection = localStorage.getItem('lastSection') || 'exames';
  showSection(lastSection);
  
  // Destacar o botão da sidebar correspondente
  const buttons = document.querySelectorAll('.sidebar-nav button');
  buttons.forEach(button => {
    const sectionId = button.getAttribute('onclick').match(/showSection\('(.*?)'\)/)[1];
    if (sectionId === lastSection) {
      button.classList.add('active');
    }
  });
  
  // Mostrar subaba de treinamento por padrão
  mostrarSubAbaPerfil('onthejob-yudd', document.querySelector('.btn-subtreinamento'));
  
  // Inicializar as assinaturas
  inicializarTodasAssinaturas();
});

// Fallback para garantir que a página seja inicializada mesmo se o DOMContentLoaded já tiver ocorrido
if (document.readyState === 'complete' || document.readyState === 'interactive') {
  console.log('DOM já carregado, inicializando página com fallback...');
  setTimeout(() => {
    const lastSection = localStorage.getItem('lastSection') || 'exames';
    showSection(lastSection);
    
    // Destacar o botão da sidebar correspondente
    const buttons = document.querySelectorAll('.sidebar-nav button');
    buttons.forEach(button => {
      const sectionId = button.getAttribute('onclick').match(/showSection\('(.*?)'\)/)[1];
      if (sectionId === lastSection) {
        button.classList.add('active');
      }
    });
    
    // Mostrar subaba de treinamento por padrão
    mostrarSubAbaPerfil('onthejob-yudd', document.querySelector('.btn-subtreinamento'));
    
    // Inicializar as assinaturas
    inicializarTodasAssinaturas();
  }, 500);
}

  function toggleDetalhes(botao) {
  const detalhes = botao.nextElementSibling;

  // Alternar visibilidade
  if (detalhes.style.display === "block") {
    detalhes.style.display = "none";
  } else {
    detalhes.style.display = "block";
  }
}

function iniciarAssinatura(idCanvas, idBotaoLimpar) {
    const canvas = document.getElementById(idCanvas);
    const ctx = canvas.getContext("2d");
    let desenhando = false;

    canvas.addEventListener("mousedown", () => desenhando = true);
    canvas.addEventListener("mouseup", () => {
        desenhando = false;
        ctx.beginPath();
    });
    canvas.addEventListener("mousemove", (e) => {
        if (!desenhando) return;
        ctx.lineWidth = 2;
        ctx.lineCap = "round";
        ctx.strokeStyle = "black";
        ctx.lineTo(e.offsetX, e.offsetY);
        ctx.stroke();
        ctx.beginPath();
        ctx.moveTo(e.offsetX, e.offsetY);
    });

    document.getElementById(idBotaoLimpar).addEventListener("click", () => {
        ctx.clearRect(0, 0, canvas.width, canvas.height);
    });

    return () => canvas.toDataURL();
}

// Função para inicializar todas as assinaturas
function inicializarTodasAssinaturas() {
  console.log('Inicializando todas as assinaturas');
  
  // Lista de todas as assinaturas
  const assinaturas = [
    ['assinatura-integracao', 'limpar-assinaturaintegracao'],
    ['assinatura-bpf', 'limpar-assinaturabpf'],
    ['assinatura-seguranca', 'limpar-assinaturaseguranca'],
    ['assinatura-epis', 'limpar-assinaturaepis'],
    ['assinatura-fssc', 'limpar-assinaturafssc'],
    ['assinatura-iso9001', 'limpar-assinaturaiso9001'],
    ['assinatura-iso45001', 'limpar-assinaturaiso45001'],
    ['assinatura-rastreabilidade', 'limpar-assinaturarastreabilidade']
  ];
  
  // Inicializar cada assinatura
  assinaturas.forEach(([canvasId, limparId]) => {
    if (document.getElementById(canvasId)) {
      console.log(`Inicializando assinatura: ${canvasId}`);
      iniciarAssinatura(canvasId, limparId);
    } else {
      console.log(`Canvas não encontrado: ${canvasId}`);
    }
  });
}

// Adicionar inicialização de assinaturas ao carregamento da página
document.addEventListener('DOMContentLoaded', function() {
  setTimeout(inicializarTodasAssinaturas, 500);
});

// Inicialização alternativa caso o DOMContentLoaded já tenha ocorrido
if (document.readyState === 'complete' || document.readyState === 'interactive') {
  setTimeout(inicializarTodasAssinaturas, 500);
}












// ======= Sistema de anexos para Entrega de Atestado (localStorage: atestados_v2) =======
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
  });

  // click em abrir/download delegados são links — nada adicional necessário

  // inicialização
  document.addEventListener("DOMContentLoaded", render);
  // se quiser renderizar já sem relogar, chama agora:
  render();

})();


// ====== Baixar PDF do contracheque ======
document.querySelectorAll(".btn-download").forEach(btn => {
  btn.addEventListener("click", (e) => {
    e.stopPropagation();
    const id = btn.dataset.id;

    // Mapeamento dos arquivos por ID
    const arquivos = {
      ago2025: 'imagens/contracheque-agosto2025.pdf',
      jul2025: 'imagens/contrachequejulho.png'
    };

    if (arquivos[id]) {
      const link = document.createElement('a');
      link.href = arquivos[id];
      link.download = arquivos[id].split('/').pop(); // nome do arquivo
      document.body.appendChild(link);
      link.click();
      document.body.removeChild(link);
    } else {
      alert('Arquivo não encontrado para este mês.');
    }
  });
});



document.querySelectorAll('.treino').forEach(div => {
  const treinoId = div.dataset.id;
  const label = div.querySelector('.status-label');
  const btn = div.querySelector('.btn-assinar');

  db.collection("treinamentos").doc(treinoId)
    .onSnapshot(doc => {
      if (doc.exists) {
        const realizado = doc.data().realizado;
        label.textContent = realizado ? "Realizado" : "Não realizado";
        btn.disabled = !realizado;
        if (!realizado) {
          div.classList.add('bloqueado');
        } else {
          div.classList.remove('bloqueado');
        }
      } else {
        label.textContent = "Não definido";
        btn.disabled = true;
        div.classList.add('bloqueado');
      }
    });
});

document.querySelectorAll('.treino').forEach(div => {
  div.addEventListener('click', (e) => {
    if (div.classList.contains('bloqueado')) {
      e.stopPropagation();
      e.preventDefault();
      alert("Este treinamento só pode ser acessado após ser marcado como 'Realizado' pelo gestor.");
    }
  }, true);
});





<script>
// Desativa qualquer inicialização Firebase que esteja quebrando
try {
  // se houver algo como firebase.initializeApp(...), comente por enquanto
} catch (e) {
  console.debug('Firebase desativado temporariamente:', e)
}
</script>
















// Substitua a função salvarAssinatura existente por esta versão
// ---------- Cole esta função após a criação do window.supabaseClient ----------
async function salvarAssinatura(canvasId) {
  const sup = window.supabaseClient;
  if (!sup) { alert('Supabase client não encontrado (window.supabaseClient).'); return; }

  // Mapeamento lógico: ajuste apenas se quiser que um canvas use outra "data" lógica
  const signatureMap = {
    "assinatura-integracao": { data: "dataassinatura1", confirms: [], realizados: [] },
    "assinatura-bpf":        { data: "dataassinatura2", confirms: [], realizados: [] },
    "assinatura-seguranca": { data: "dataassinatura3", confirms: [], realizados: [] },
    "assinatura-epis":      { data: "dataassinatura4", confirms: [], realizados: [] },
    "assinatura-fssc":      { data: "dataassinatura5", confirms: ["confirmo1","naoconfirmo1"], realizados: ["realizado7","realizado8","realizado9","realizado10","realizado11","realizado12"] },
    "assinatura-iso9001":   { data: "dataassinatura6", confirms: ["confirmo2","naoconfirmo2"], realizados: ["realizado13","realizado14","realizado15","realizado16","realizado17","realizado18"] },
    "assinatura-iso45001":  { data: "dataassinatura7", confirms: ["confirmo3","naoconfirmo3"], realizados: ["realizado19","realizado20","realizado21","realizado22","realizado23","realizado24","realizado25","realizado26"] },
    "assinatura-rastreabilidade": { data: "dataassinatura8", confirms: [], realizados: [] }
  };

  const map = signatureMap[canvasId] || {};
  const canvas = document.getElementById(canvasId);
  if (!canvas) { alert('Canvas não encontrado: ' + canvasId); return; }

  // detecta canvas em branco
  const blank = document.createElement('canvas'); blank.width = canvas.width; blank.height = canvas.height;
  const isBlank = canvas.toDataURL() === blank.toDataURL();

  // helpers de DOM
  const hojeIso = () => { const d = new Date(); return `${d.getFullYear()}-${String(d.getMonth()+1).padStart(2,'0')}-${String(d.getDate()).padStart(2,'0')}`; };
  const readDate = id => { const el = document.getElementById(id); return el ? (el.value || null) : undefined; };
  const readBool = id => { const el = document.getElementById(id); return el ? !!el.checked : undefined; };

  // coleta lógica do DOM (apenas valores lógicos)
  const logical = {};
  if (map.data) {
    const el = document.getElementById(map.data);
    if (el) { if (!el.value) el.value = hojeIso(); logical[map.data] = el.value || null; }
  }
  (map.confirms || []).forEach(id => { const v = readBool(id); if (typeof v !== 'undefined') logical[id] = v; });
  (map.realizados || []).forEach(id => { const v = readBool(id); if (typeof v !== 'undefined') logical[id] = v; });

  console.log('[salvarAssinatura] valores lógicos extraídos:', logical);

  try {
    // 1) Se temos imagem (canvas não branco) -> upsert base (id+imagem)
    if (!isBlank) {
      const imagem = canvas.toDataURL('image/png');
      const { error: eUp } = await sup.from('assinaturas').upsert({ id: canvasId, imagem }, { onConflict: 'id' });
      if (eUp) throw eUp;
    } else {
      // canvas em branco: ver se já existe linha (não queremos upsert com imagem=null se imagem é NOT NULL)
      const { data: rowCheck, error: eChk } = await sup.from('assinaturas').select('id').eq('id', canvasId).maybeSingle();
      if (eChk) throw eChk;
      if (!rowCheck) {
        alert('Você precisa assinar (desenhar) antes de salvar estes campos pela primeira vez.');
        return;
      }
    }

    // 2) buscar a linha atual para saber quais colunas o PostgREST retorna (keys reais)
    const { data: currentRow, error: selErr } = await sup.from('assinaturas').select('*').eq('id', canvasId).maybeSingle();
    if (selErr) throw selErr;
    if (!currentRow) {
      console.warn('[salvarAssinatura] linha não encontrada após upsert; abortando.');
      return;
    }
    const dbCols = Object.keys(currentRow); // nomes reais de colunas retornados pelo PostgREST
    console.log('[salvarAssinatura] colunas atuais no row:', dbCols);

    // 3) função que tenta mapear um nome lógico para a coluna real (por heurísticas)
    function findColumnCandidate(logicalName) {
      if (!logicalName) return null;
      const tries = [];

      // tentativas diretas
      tries.push(logicalName); // ex: dataassinatura5

      // underscore before trailing number: dataassinatura_5
      tries.push(logicalName.replace(/([a-zA-Z]+?)(\d+)$/,'$1_$2'));

      // separate data_assinatura + number variants (if logicalName starts with 'dataassinatura')
      if (logicalName.startsWith('dataassinatura')) {
        const num = logicalName.match(/(\d+)$/);
        if (num) {
          tries.push('data_assinatura' + num[0]);      // data_assinatura5
          tries.push('data_assinatura_' + num[0]);     // data_assinatura_5
          tries.push('data_assinatura');               // data_assinatura (without number)
        } else {
          tries.push('data_assinatura');
        }
      }

      // try insert underscore before number e.g. confirmo1 -> confirmo_1
      tries.push(logicalName.replace(/(\D)(\d+)$/,'$1_$2'));

      // try without number (useful if DB has single column like 'confirmo' or 'data_assinatura')
      tries.push(logicalName.replace(/\d+$/, ''));

      // try lowercase/unchanged: probably already lower
      tries.push(logicalName.toLowerCase());

      // uniq and return first that exists in dbCols
      const uniq = [...new Set(tries)];
      for (const cand of uniq) {
        if (dbCols.includes(cand)) return cand;
      }
      return null;
    }

    // 4) construir objeto de update usando mapeamento detectado
    const updateObj = {};
    for (const [logicalName, value] of Object.entries(logical)) {
      const realCol = findColumnCandidate(logicalName);
      if (realCol) {
        updateObj[realCol] = value;
        console.log(`[salvarAssinatura] mapeado ${logicalName} -> ${realCol}`, value);
      } else {
        console.warn(`[salvarAssinatura] sem coluna correspondente no DB para: ${logicalName} (ignorando)`);
      }
    }

    // se temos updates, enviar um único update
    if (Object.keys(updateObj).length > 0) {
      const { error: upErr } = await sup.from('assinaturas').update(updateObj).eq('id', canvasId);
      if (upErr) throw upErr;
      console.log('[salvarAssinatura] update enviado:', updateObj);
    } else {
      console.log('[salvarAssinatura] nenhum campo a atualizar (colunas não encontradas no DB).');
    }

    alert('Assinatura e campos (se aplicáveis) salvos com sucesso!');
  } catch (err) {
    console.error('[salvarAssinatura] erro:', err);
    alert('Erro ao salvar — ver console para detalhes.');
  }
}
window.salvarAssinatura = salvarAssinatura;

