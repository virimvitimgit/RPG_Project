const API_URL =
  window.CHESSPLAY_API_URL ||
  (window.location.hostname === '127.0.0.1' ||
  window.location.protocol === 'file:' ||
  (window.location.hostname === 'localhost' && window.location.port !== '3000')
    ? 'http://localhost:3000'
    : '');

const CHAVES_STORAGE = {
  produtos: 'chessplay_produtos_v1',
  usuarios: 'chessplay_usuarios_v1',
  admins: 'chessplay_admins_v1',
  carrinho: 'chessplay_cart_v1',
  sessao: 'chessplay_session_v1'
};

const SEED_PRODUTOS = [
  {
    id: 1,
    nome: 'Jogo de Peças Artesanal',
    categoria: 'Exército',
    descricao: 'Peças artesanais feitas com uma madeira macia e resistente',
    marca: 'ChessPapoGeeks',
    preco: 99.99,
    quantidade: 10,
    img_url: 'https://example.com/produto1.jpg',
    data_lancamento: '2023-01-01',
    condicao: 'novo',
    destaque: true
  },
  {
    id: 2,
    nome: 'Jogo de Xadrez de Acrílico',
    categoria: 'Tabuleiro',
    descricao: 'Jogo de xadrez feito de acrílico, ideal para jogos em ambiente interno e alta decoração',
    marca: 'PapoisChessGamers',
    preco: 49.99,
    quantidade: 5,
    img_url: 'https://example.com/produto2.jpg',
    data_lancamento: '2023-02-15',
    condicao: 'usado',
    destaque: false
  },
  {
    id: 3,
    nome: 'Tabuleiro de Madeira Macia',
    categoria: 'Tabuleiro',
    descricao: 'Tabuleiro feito de madeira macia e resistente de uma árvore em extinção',
    marca: 'ZaratulstraGames',
    preco: 149.99,
    quantidade: 20,
    img_url: 'https://example.com/produto3.jpg',
    data_lancamento: '2023-03-10',
    condicao: 'novo',
    destaque: true
  },
  {
    id: 4,
    nome: 'Peças de Xadrez Neons',
    categoria: 'Exército',
    descricao: 'Peças de xadrez com efeitos neóns, juro que não é radioativo',
    marca: 'ZaratulstraGames',
    preco: 29.99,
    quantidade: 15,
    img_url: 'https://example.com/produto4.jpg',
    data_lancamento: '2023-04-05',
    condicao: 'usado',
    destaque: false
  },
  {
    id: 5,
    nome: 'Tabuleiro de Xadrez Espacial',
    categoria: 'Tabuleiro',
    descricao: 'Tabuleiro com tema espacial, ideal para jogos temáticos e imersão no espaço',
    marca: 'PapoisChessGamers',
    preco: 79.99,
    quantidade: 8,
    img_url: 'https://example.com/produto5.jpg',
    data_lancamento: '2023-05-20',
    condicao: 'novo',
    destaque: true
  },
  {
    id: 6,
    nome: 'Tabuleiro do Chile',
    categoria: 'Tabuleiro',
    descricao: 'Tabuleiro com tema do Chile, ideal para jogos temáticos e imersão cultural',
    marca: 'ChessPapoGeeks',
    preco: 59.99,
    quantidade: 12,
    img_url: 'https://example.com/produto6.jpg',
    data_lancamento: '2023-06-15',
    condicao: 'usado',
    destaque: false
  },
  {
    id: 7,
    nome: 'Tabuleiro do Paint',
    categoria: 'Tabuleiro',
    descricao: 'Tabuleiro com tema do Paint, ideal para jogos temáticos e imersão artística',
    marca: 'PapoisChessGamers',
    preco: 39.99,
    quantidade: 7,
    img_url: 'https://example.com/produto7.jpg',
    data_lancamento: '2023-07-10',
    condicao: 'novo',
    destaque: true
  },
  {
    id: 8,
    nome: '???????',
    categoria: 'Exército',
    descricao: 'Peças de xadrez misteriosas, não sabemos o que são mas são legais',
    marca: 'ZaratulstraGames',
    preco: 19.99,
    quantidade: 25,
    img_url: 'https://example.com/produto8.jpg',
    data_lancamento: '2023-08-05',
    condicao: 'usado',
    destaque: false
  },
  {
    id: 9,
    nome: 'Bispo Sniper de Elite',
    categoria: 'Exército',
    descricao: 'Peça de bispo com habilidades de sniper, ideal para estratégias avançadas no jogo de xadrez',
    marca: 'ChessPapoGeeks',
    preco: 89.99,
    quantidade: 3,
    img_url: 'https://example.com/produto9.jpg',
    data_lancamento: '2023-09-01',
    condicao: 'novo',
    destaque: true
  },
  {
    id: 10,
    nome: 'Rainha Loba (aura)',
    categoria: 'Exército',
    descricao: 'Peça de rainha com aura especial de loba, ideal para estratégias avançadas no jogo de xadrez',
    marca: 'PapoisChessGamers',
    preco: 129.99,
    quantidade: 4,
    img_url: 'https://example.com/produto10.jpg',
    data_lancamento: '2023-10-15',
    condicao: 'usado',
    destaque: false
  },
  {
    id: 11,
    nome: 'Kit Revolução',
    categoria: 'Exército',
    descricao: 'Kit completo de peças revolucionárias para o jogo de xadrez, ideal para estratégias avançadas e imersão histórica no jogo de xadrez',
    marca: 'ZaratulstraGames',
    preco: 199.99,
    quantidade: 2,
    img_url: 'https://example.com/produto11.jpg',
    data_lancamento: '2023-11-20',
    condicao: 'novo',
    destaque: true
  },
  {
    id: 12,
    nome: 'Relógio do Gothamchess',
    categoria: 'Relógio',
    descricao: 'Relógio temático do Gothamchess, ideal para jogadores que gostam do youtuber Gothamchess',
    marca: 'ChessPapoGeeks',
    preco: 59.99,
    quantidade: 6,
    img_url: 'https://example.com/produto12.jpg',
    data_lancamento: '2023-12-05',
    condicao: 'usado',
    destaque: false
  },
  {
    id: 13,
    nome: 'Relógio comum',
    categoria: 'Relógio',
    descricao: 'Relógio simples e funcional, ideal para jogadores que buscam praticidade e eficiência no jogo de xadrez.',
    marca: 'PapoisChessGamers',
    preco: 29.99,
    quantidade: 10,
    img_url: 'https://example.com/produto13.jpg',
    data_lancamento: '2024-01-10',
    condicao: 'novo',
    destaque: true
  },
  {
    id: 14,
    nome: 'Ampulheta Legal',
    categoria: 'Relógio',
    descricao: 'Ampulheta com design moderno, ideal para jogadores que buscam praticidade e eficiência na hora de virar a vez no jogo de xadrez',
    marca: 'ZaratulstraGames',
    preco: 19.99,
    quantidade: 25,
    img_url: 'https://example.com/produto14.jpg',
    data_lancamento: '2024-02-15',
    condicao: 'usado',
    destaque: false
  }
];

const SEED_USUARIOS = [
  { id: 1, nome: 'Leonardo Canina', email: 'leonardo.canina@gmail.com', senha: 'senha123', cep: '123456789' },
  { id: 2, nome: 'Pignata Miguel', email: 'pignata.miguel@gmail.com', senha: 'senha456', cep: '987654321' },
  { id: 3, nome: 'Gabriel Pereira', email: 'gabriel.pereira@gmail.com', senha: 'senha789', cep: '908767654' },
  { id: 4, nome: 'Matheus Paiato', email: 'matheus.paiato@gmail.com', senha: 'senha101', cep: '567890123' },
  { id: 5, nome: 'Buno Vascon', email: 'buno.vascon@gmail.com', senha: 'senha112', cep: '345678901' }
];

const SEED_ADMINS = [
  { id: 1, nome: 'Vitor Parisato', email: 'vitor.parisato@gmail.com', senha: 'senha123' },
  { id: 2, nome: 'Trieteo Bonese', email: 'trieteo.bonese@gmail.com', senha: 'senha456' },
  { id: 3, nome: 'Felipe Spleff', email: 'felipe.spleff@gmail.com', senha: 'senha789' },
  { id: 4, nome: 'Guilherme Barigas', email: 'guilherme.barigas@gmail.com', senha: 'senha101' },
  { id: 5, nome: 'Robson Souza', email: 'robson.souza@gmail.com', senha: 'senha112' }
];

function lerArmazenamento(chave, padrao) {
  try {
    const bruto = localStorage.getItem(chave);
    if (!bruto) return padrao;
    const convertido = JSON.parse(bruto);
    return convertido ?? padrao;
  } catch {
    return padrao;
  }
}

function gravarArmazenamento(chave, valor) {
  try {
    if (valor === null) {
      localStorage.removeItem(chave);
    } else {
      localStorage.setItem(chave, JSON.stringify(valor));
    }
  } catch {
  }
}

function formatarPreco(valor) {
  return Number(valor || 0).toLocaleString('pt-BR', {
    style: 'currency',
    currency: 'BRL'
  });
}

function ehImagemPlaceholder(url) {
  if (!url) return true;
  const texto = String(url).trim();
  if (!texto) return true;
  return texto.includes('example.com');
}

function extrairReferenciaImagem(url) {
  if (!url || !String(url).trim()) return 'sem-imagem.jpg';
  const partes = String(url).trim().split('/');
  return partes[partes.length - 1] || String(url).trim();
}

function normalizarProduto(bruto) {
  return {
    id: Number(bruto.id),
    nome: String(bruto.nome ?? ''),
    categoria: bruto.categoria || 'Tabuleiro',
    descricao: String(bruto.descricao ?? ''),
    marca: String(bruto.marca ?? ''),
    preco: Number(bruto.preco ?? 0),
    quantidade: Number(bruto.quantidade ?? 0),
    img_url: String(bruto.img_url ?? ''),
    data_lancamento: bruto.data_lancamento ? String(bruto.data_lancamento).slice(0, 10) : null,
    condicao: bruto.condicao || 'novo',
    destaque: Boolean(bruto.destaque),
    data_cadastro: bruto.data_cadastro ? String(bruto.data_cadastro) : undefined
  };
}

async function requisitarBackend(caminho, opcoes = {}) {
  if (!API_URL) return null;

  const controlador = new AbortController();
  const limite = window.setTimeout(() => controlador.abort(), 1800);

  try {
    const resposta = await fetch(`${API_URL}${caminho}`, {
      ...opcoes,
      signal: controlador.signal,
      headers: {
        'Content-Type': 'application/json',
        ...(opcoes.headers || {})
      }
    });

    const tipoConteudo = resposta.headers.get('content-type') || '';
    if (!tipoConteudo.includes('application/json')) {
      return null;
    }

    const corpo = await resposta.json();
    if (!resposta.ok) {
      throw new Error(corpo?.error || 'Erro na comunicação com o servidor');
    }

    return corpo;
  } catch (erro) {
    if (
      erro instanceof Error &&
      erro.message &&
      !erro.name.includes('Abort') &&
      !erro.message.includes('Failed to fetch')
    ) {
      throw erro;
    }
    return null;
  } finally {
    window.clearTimeout(limite);
  }
}

const produtosApi = {
  async listar() {
    const remoto = await requisitarBackend('/produtos/listar');
    if (remoto) {
      return remoto.map(normalizarProduto);
    }
    return lerArmazenamento(CHAVES_STORAGE.produtos, SEED_PRODUTOS);
  },

  async buscar(nome) {
    const limpo = nome.trim();
    if (!limpo) return this.listar();

    const remoto = await requisitarBackend(`/produtos/buscar/${encodeURIComponent(limpo)}`);
    if (remoto) {
      return remoto.map(normalizarProduto);
    }

    const todos = lerArmazenamento(CHAVES_STORAGE.produtos, SEED_PRODUTOS);
    const termo = limpo.toLowerCase();
    return todos.filter((item) => item.nome.toLowerCase().includes(termo));
  },

  async adicionar(dados) {
    const remoto = await requisitarBackend('/produtos/adicionar', {
      method: 'POST',
      body: JSON.stringify(dados)
    });
    if (remoto) {
      return normalizarProduto(remoto);
    }

    const atuais = lerArmazenamento(CHAVES_STORAGE.produtos, SEED_PRODUTOS);
    const proximoId = atuais.reduce((maior, item) => Math.max(maior, item.id), 0) + 1;
    const novo = {
      ...dados,
      id: proximoId,
      data_cadastro: new Date().toISOString()
    };
    gravarArmazenamento(CHAVES_STORAGE.produtos, [novo, ...atuais]);
    return novo;
  },

  async editar(id, dados) {
    const remoto = await requisitarBackend(`/produtos/editar/${id}`, {
      method: 'PUT',
      body: JSON.stringify(dados)
    });
    if (remoto) {
      return normalizarProduto(remoto);
    }

    const atuais = lerArmazenamento(CHAVES_STORAGE.produtos, SEED_PRODUTOS);
    let atualizado = null;
    const proximos = atuais.map((item) => {
      if (item.id !== id) return item;
      atualizado = { ...item, ...dados, id };
      return atualizado;
    });

    if (!atualizado) {
      throw new Error('Produto não encontrado');
    }

    gravarArmazenamento(CHAVES_STORAGE.produtos, proximos);
    return atualizado;
  },

  async excluir(id) {
    const remoto = await requisitarBackend(`/produtos/excluir/${id}`, {
      method: 'DELETE'
    });
    if (remoto !== null) return;

    const atuais = lerArmazenamento(CHAVES_STORAGE.produtos, SEED_PRODUTOS);
    gravarArmazenamento(
      CHAVES_STORAGE.produtos,
      atuais.filter((item) => item.id !== id)
    );
  }
};

const usuarioApi = {
  async cadastrar(dados) {
    const remoto = await requisitarBackend('/usuario/adicionar', {
      method: 'POST',
      body: JSON.stringify(dados)
    });
    if (remoto) return remoto;

    const atuais = lerArmazenamento(CHAVES_STORAGE.usuarios, SEED_USUARIOS);
    if (atuais.some((u) => u.email.toLowerCase() === dados.email.toLowerCase())) {
      throw new Error('Já existe um usuário cadastrado com este e-mail');
    }

    const proximoId = atuais.reduce((maior, item) => Math.max(maior, item.id), 0) + 1;
    const novo = { id: proximoId, ...dados };
    gravarArmazenamento(CHAVES_STORAGE.usuarios, [...atuais, novo]);

    return {
      id: novo.id,
      nome: novo.nome,
      email: novo.email,
      cep: novo.cep
    };
  }
};

const authApi = {
  async login(email, senha, comoAdmin) {
    const emailLimpo = email.trim().toLowerCase();

    if (comoAdmin) {
      const adminsRemotos = await requisitarBackend('/admins/listar');
      if (adminsRemotos) {
        const encontrado = adminsRemotos.find((a) => a.email.toLowerCase() === emailLimpo);
        if (!encontrado) throw new Error('Administrador não encontrado');
        return { tipo: 'admin', dados: encontrado };
      }

      const adminsLocais = lerArmazenamento(CHAVES_STORAGE.admins, SEED_ADMINS);
      const encontrado = adminsLocais.find(
        (a) => a.email.toLowerCase() === emailLimpo && a.senha === senha
      );
      if (!encontrado) throw new Error('E-mail ou senha de administrador inválidos');
      return {
        tipo: 'admin',
        dados: { id: encontrado.id, nome: encontrado.nome, email: encontrado.email }
      };
    }

    const usuariosRemotos = await requisitarBackend('/usuario/listar');
    if (usuariosRemotos) {
      const encontrado = usuariosRemotos.find((u) => u.email.toLowerCase() === emailLimpo);
      if (!encontrado) throw new Error('Usuário não encontrado');
      return { tipo: 'usuario', dados: encontrado };
    }

    const usuariosLocais = lerArmazenamento(CHAVES_STORAGE.usuarios, SEED_USUARIOS);
    const encontrado = usuariosLocais.find(
      (u) => u.email.toLowerCase() === emailLimpo && u.senha === senha
    );
    if (!encontrado) throw new Error('E-mail ou senha inválidos');

    return {
      tipo: 'usuario',
      dados: {
        id: encontrado.id,
        nome: encontrado.nome,
        email: encontrado.email,
        cep: encontrado.cep
      }
    };
  }
};

const estado = {
  produtos: [],
  resultadosBusca: [],
  termoBusca: '',
  categoriaAtiva: 'Tabuleiro',
  produtoDestacadoId: null,
  menuAdminAbertoId: null,
  confirmarExclusaoId: null,
  adicionadoFeedbackId: null,
  carrinho: lerArmazenamento(CHAVES_STORAGE.carrinho, []),
  sessao: lerArmazenamento(CHAVES_STORAGE.sessao, null),
  modoAuth: null,
  loginComoAdmin: false,
  editandoProdutoId: null,
  pedidoConfirmado: null,
  erroCompra: '',
  cepEntrega: ''
};

const el = {
  campoBusca: document.getElementById('campoBusca'),
  btnLimparBusca: document.getElementById('btnLimparBusca'),
  buscaContainer: document.getElementById('buscaContainer'),
  buscaDropdown: document.getElementById('buscaDropdown'),
  buscaResumo: document.getElementById('buscaResumo'),
  buscaContagem: document.getElementById('buscaContagem'),
  buscaLista: document.getElementById('buscaLista'),
  areaConta: document.getElementById('areaConta'),
  btnAbrirCarrinho: document.getElementById('btnAbrirCarrinho'),
  contadorCarrinho: document.getElementById('contadorCarrinho'),
  btnExplorar: document.getElementById('btnExplorar'),
  btnVerTabuleiros: document.getElementById('btnVerTabuleiros'),
  abasCategoria: document.getElementById('abasCategoria'),
  statusAdmin: document.getElementById('statusAdmin'),
  gradeProdutos: document.getElementById('gradeProdutos'),
  modalCarrinho: document.getElementById('modalCarrinho'),
  btnAbaFecharCarrinho: document.getElementById('btnAbaFecharCarrinho'),
  btnFecharCarrinho: document.getElementById('btnFecharCarrinho'),
  carrinhoQtdItens: document.getElementById('carrinhoQtdItens'),
  conteudoCarrinho: document.getElementById('conteudoCarrinho'),
  modalAuth: document.getElementById('modalAuth'),
  btnFecharAuth: document.getElementById('btnFecharAuth'),
  tituloAuth: document.getElementById('tituloAuth'),
  subtituloAuth: document.getElementById('subtituloAuth'),
  formLogin: document.getElementById('formLogin'),
  btnPerfilCliente: document.getElementById('btnPerfilCliente'),
  btnPerfilAdmin: document.getElementById('btnPerfilAdmin'),
  loginEmail: document.getElementById('loginEmail'),
  loginSenha: document.getElementById('loginSenha'),
  erroLogin: document.getElementById('erroLogin'),
  btnSubmitLogin: document.getElementById('btnSubmitLogin'),
  btnContaTeste: document.getElementById('btnContaTeste'),
  btnIrCadastro: document.getElementById('btnIrCadastro'),
  formCadastro: document.getElementById('formCadastro'),
  cadNome: document.getElementById('cadNome'),
  cadEmail: document.getElementById('cadEmail'),
  cadSenha: document.getElementById('cadSenha'),
  cadCep: document.getElementById('cadCep'),
  erroCadastro: document.getElementById('erroCadastro'),
  btnSubmitCadastro: document.getElementById('btnSubmitCadastro'),
  btnIrLogin: document.getElementById('btnIrLogin'),
  modalProduto: document.getElementById('modalProduto'),
  btnFecharFormProduto: document.getElementById('btnFecharFormProduto'),
  btnCancelarFormProduto: document.getElementById('btnCancelarFormProduto'),
  tituloFormProduto: document.getElementById('tituloFormProduto'),
  formProduto: document.getElementById('formProduto'),
  prodCategoria: document.getElementById('prodCategoria'),
  prodPreco: document.getElementById('prodPreco'),
  prodNome: document.getElementById('prodNome'),
  prodMarca: document.getElementById('prodMarca'),
  prodQuantidade: document.getElementById('prodQuantidade'),
  prodCondicao: document.getElementById('prodCondicao'),
  prodImgUrl: document.getElementById('prodImgUrl'),
  prodDescricao: document.getElementById('prodDescricao'),
  prodDataLancamento: document.getElementById('prodDataLancamento'),
  prodDestaque: document.getElementById('prodDestaque'),
  erroFormProduto: document.getElementById('erroFormProduto'),
  btnSalvarProduto: document.getElementById('btnSalvarProduto'),
  modalDetalhe: document.getElementById('modalDetalhe'),
  btnFecharDetalhe: document.getElementById('btnFecharDetalhe'),
  detalheConteudo: document.getElementById('detalheConteudo')
};

function criarSvg(caminhos, tamanho = 16) {
  const ns = 'http://www.w3.org/2000/svg';
  const svg = document.createElementNS(ns, 'svg');
  svg.setAttribute('viewBox', '0 0 24 24');
  svg.setAttribute('width', String(tamanho));
  svg.setAttribute('height', String(tamanho));
  svg.setAttribute('aria-hidden', 'true');

  caminhos.forEach((item) => {
    const no = document.createElementNS(ns, item.tag);
    Object.entries(item.attrs).forEach(([chave, valor]) => {
      no.setAttribute(chave, String(valor));
    });
    svg.appendChild(no);
  });

  return svg;
}

const ICONES = {
  escudo: () =>
    criarSvg([
      {
        tag: 'path',
        attrs: {
          d: 'M20 13c0 5-3.5 7.5-7.66 8.95a1 1 0 0 1-.67-.01C7.5 20.5 4 18 4 13V6a1 1 0 0 1 1-1c2 0 4.5-1.2 6.24-2.72a1.17 1.17 0 0 1 1.52 0C14.51 3.81 17 5 19 5a1 1 0 0 1 1 1z'
        }
      }
    ]),
  usuario: () =>
    criarSvg([
      { tag: 'path', attrs: { d: 'M19 21v-2a4 4 0 0 0-4-4H9a4 4 0 0 0-4 4v2' } },
      { tag: 'circle', attrs: { cx: 12, cy: 7, r: 4 } }
    ]),
  sair: () =>
    criarSvg([
      { tag: 'path', attrs: { d: 'M9 21H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h4' } },
      { tag: 'polyline', attrs: { points: '16 17 21 12 16 7' } },
      { tag: 'line', attrs: { x1: 21, x2: 9, y1: 12, y2: 12 } }
    ]),
  mais: () =>
    criarSvg([
      { tag: 'path', attrs: { d: 'M5 12h14' } },
      { tag: 'path', attrs: { d: 'M12 5v14' } }
    ]),
  menos: () => criarSvg([{ tag: 'path', attrs: { d: 'M5 12h14' } }]),
  reticencias: () =>
    criarSvg([
      { tag: 'circle', attrs: { cx: 12, cy: 12, r: 1 } },
      { tag: 'circle', attrs: { cx: 19, cy: 12, r: 1 } },
      { tag: 'circle', attrs: { cx: 5, cy: 12, r: 1 } }
    ]),
  lapis: () =>
    criarSvg([
      {
        tag: 'path',
        attrs: {
          d: 'M21.174 6.812a1 1 0 0 0-3.986-3.987L3.842 16.174a2 2 0 0 0-.5.83l-1.321 4.352a.5.5 0 0 0 .623.622l4.353-1.32a2 2 0 0 0 .83-.497z'
        }
      }
    ]),
  lixeira: () =>
    criarSvg([
      { tag: 'path', attrs: { d: 'M3 6h18' } },
      { tag: 'path', attrs: { d: 'M19 6v14c0 1-1 2-2 2H7c-1 0-2-1-2-2V6' } },
      { tag: 'path', attrs: { d: 'M8 6V4c0-1 1-2 2-2h4c1 0 2 1 2 2v2' } }
    ]),
  check: () => criarSvg([{ tag: 'path', attrs: { d: 'M20 6 9 17l-5-5' } }]),
  sucesso: () =>
    criarSvg(
      [
        { tag: 'circle', attrs: { cx: 12, cy: 12, r: 10 } },
        { tag: 'path', attrs: { d: 'm9 12 2 2 4-4' } }
      ],
      40
    )
};

function criarSlotImagem(src, alt, tamanho = 'padrao') {
  const caixa = document.createElement('div');
  caixa.className = 'slot-imagem';
  if (tamanho === 'compacto') caixa.classList.add('compacto');
  if (tamanho === 'medio') caixa.classList.add('medio');

  const mostrarPlaceholder = () => {
    caixa.innerHTML = '';
    caixa.setAttribute('aria-label', `Espaço reservado para foto: ${alt}`);

    if (tamanho !== 'padrao') {
      const span = document.createElement('span');
      span.className = 'slot-ref-compacto';
      span.textContent = 'IMG';
      caixa.appendChild(span);
      return;
    }

    ['canto-tl', 'canto-tr', 'canto-bl', 'canto-br'].forEach((classe) => {
      const marca = document.createElement('span');
      marca.className = `canto-marca ${classe}`;
      marca.setAttribute('aria-hidden', 'true');
      caixa.appendChild(marca);
    });

    const ref = document.createElement('span');
    ref.className = 'slot-ref';
    ref.textContent = extrairReferenciaImagem(src);
    caixa.appendChild(ref);
  };

  if (ehImagemPlaceholder(src)) {
    mostrarPlaceholder();
    return caixa;
  }

  const img = document.createElement('img');
  img.src = src;
  img.alt = alt;
  img.referrerPolicy = 'no-referrer';
  img.addEventListener('error', mostrarPlaceholder);
  caixa.appendChild(img);
  return caixa;
}

function calcularPrevisaoEntrega() {
  const data = new Date();
  data.setDate(data.getDate() + 5);
  return `${data.getDate()}/${data.getMonth() + 1}`;
}

function ehAdmin() {
  return estado.sessao && estado.sessao.tipo === 'admin';
}

function renderizarConta() {
  el.areaConta.innerHTML = '';

  if (estado.sessao) {
    const primeiroNome = estado.sessao.dados.nome.split(' ')[0];
    const cracha = document.createElement('div');
    cracha.className = `usuario-logado${ehAdmin() ? ' admin' : ''}`;
    cracha.appendChild(ehAdmin() ? ICONES.escudo() : ICONES.usuario());

    const spanNome = document.createElement('span');
    spanNome.className = 'usuario-nome';
    spanNome.textContent = primeiroNome;
    cracha.appendChild(spanNome);

    if (ehAdmin()) {
      const spanPapel = document.createElement('span');
      spanPapel.className = 'usuario-papel';
      spanPapel.textContent = '· Admin';
      cracha.appendChild(spanPapel);
    }

    const btnSair = document.createElement('button');
    btnSair.type = 'button';
    btnSair.className = 'btn-sair';
    btnSair.title = 'Sair da conta';
    btnSair.setAttribute('aria-label', 'Sair da conta');
    btnSair.appendChild(ICONES.sair());
    btnSair.addEventListener('click', () => {
      estado.sessao = null;
      gravarArmazenamento(CHAVES_STORAGE.sessao, null);
      renderizarConta();
      renderizarCatalogo();
    });

    el.areaConta.append(cracha, btnSair);
    return;
  }

  const btnEntrar = document.createElement('button');
  btnEntrar.type = 'button';
  btnEntrar.className = 'btn-topo-texto';
  btnEntrar.textContent = 'Entrar';
  btnEntrar.addEventListener('click', () => abrirModalAuth('login', false));

  const btnCriar = document.createElement('button');
  btnCriar.type = 'button';
  btnCriar.className = 'btn-topo-contorno';
  btnCriar.textContent = 'Criar conta';
  btnCriar.addEventListener('click', () => abrirModalAuth('signup', false));

  const btnAdmin = document.createElement('button');
  btnAdmin.type = 'button';
  btnAdmin.className = 'btn-topo-admin';
  btnAdmin.title = 'Acesso administrativo';
  btnAdmin.append(ICONES.escudo(), document.createTextNode('Admin'));
  btnAdmin.addEventListener('click', () => abrirModalAuth('login', true));

  el.areaConta.append(btnEntrar, btnCriar, btnAdmin);
}

function atualizarContadorCarrinho() {
  const total = estado.carrinho.reduce((soma, item) => soma + item.quantidade, 0);
  el.contadorCarrinho.textContent = String(total);
  el.btnAbrirCarrinho.setAttribute('aria-label', `Abrir carrinho (${total} itens)`);
}

function renderizarBuscaDropdown() {
  const termo = estado.termoBusca.trim();
  el.buscaResumo.textContent = termo ? `Resultados para "${termo}"` : 'Sugestões do catálogo';
  el.buscaContagem.textContent = String(estado.resultadosBusca.length);
  el.buscaLista.innerHTML = '';

  if (estado.resultadosBusca.length === 0) {
    const vazio = document.createElement('div');
    vazio.className = 'busca-vazia';
    vazio.textContent = 'Nenhum produto encontrado';
    el.buscaLista.appendChild(vazio);
    return;
  }

  estado.resultadosBusca.slice(0, 8).forEach((item) => {
    const botao = document.createElement('button');
    botao.type = 'button';
    botao.className = 'busca-item';
    botao.appendChild(criarSlotImagem(item.img_url, item.nome, 'compacto'));

    const info = document.createElement('div');
    info.className = 'busca-item-info';

    const nome = document.createElement('p');
    nome.className = 'busca-item-nome';
    nome.textContent = item.nome;

    const meta = document.createElement('p');
    meta.className = 'busca-item-meta';
    meta.textContent = `${item.categoria} · ${item.marca}`;

    info.append(nome, meta);

    const preco = document.createElement('span');
    preco.className = 'busca-item-preco mono tabular';
    preco.textContent = formatarPreco(item.preco);

    botao.append(info, preco);
    botao.addEventListener('click', () => {
      el.buscaDropdown.hidden = true;
      estado.categoriaAtiva = item.categoria;
      estado.produtoDestacadoId = item.id;
      renderizarCatalogo();
      window.setTimeout(() => {
        const alvo = document.getElementById(`produto-${item.id}`);
        if (alvo) alvo.scrollIntoView({ behavior: 'smooth', block: 'center' });
      }, 80);
      window.setTimeout(() => {
        if (estado.produtoDestacadoId === item.id) {
          estado.produtoDestacadoId = null;
          renderizarCatalogo();
        }
      }, 2400);
    });

    el.buscaLista.appendChild(botao);
  });
}

function renderizarAbas() {
  const botoes = el.abasCategoria.querySelectorAll('.aba');
  botoes.forEach((botao) => {
    const cat = botao.getAttribute('data-categoria');
    const ativa = cat === estado.categoriaAtiva;
    botao.classList.toggle('ativa', ativa);
    botao.setAttribute('aria-selected', ativa ? 'true' : 'false');

    const contagem = estado.produtos.filter((p) => p.categoria === cat).length;
    const badge = botao.querySelector('.aba-contagem');
    if (badge) badge.textContent = String(contagem);
  });

  el.statusAdmin.innerHTML = '';
  if (ehAdmin()) {
    const tag = document.createElement('div');
    tag.className = 'admin-ativo-tag';
    tag.append(ICONES.escudo(), document.createTextNode('Edição de catálogo ativa'));
    el.statusAdmin.appendChild(tag);
  } else {
    const btn = document.createElement('button');
    btn.type = 'button';
    btn.className = 'btn-gerenciar';
    btn.append(ICONES.escudo(), document.createTextNode('Gerenciar produtos'));
    btn.addEventListener('click', () => abrirModalAuth('login', true));
    el.statusAdmin.appendChild(btn);
  }
}

function renderizarCatalogo() {
  renderizarAbas();
  el.gradeProdutos.innerHTML = '';

  const filtrados = estado.produtos.filter((p) => p.categoria === estado.categoriaAtiva);

  if (filtrados.length === 0 && !ehAdmin()) {
    const vazio = document.createElement('div');
    vazio.className = 'estado-vazio-catalogo';
    const titulo = document.createElement('h3');
    titulo.textContent = 'Nenhum item nesta categoria';
    const desc = document.createElement('p');
    desc.textContent = 'Selecione outra categoria acima para explorar o catálogo.';
    vazio.append(titulo, desc);
    el.gradeProdutos.appendChild(vazio);
    return;
  }

  if (ehAdmin()) {
    const cardNovo = document.createElement('div');
    cardNovo.className = 'card-produto';

    const blocoMais = document.createElement('button');
    blocoMais.type = 'button';
    blocoMais.className = 'card-adicionar-bloco';
    blocoMais.setAttribute('aria-label', 'Adicionar produto');
    blocoMais.appendChild(ICONES.mais());
    blocoMais.addEventListener('click', () => abrirModalProduto(null));

    const tituloNovo = document.createElement('h3');
    tituloNovo.className = 'card-titulo-fixo';
    tituloNovo.textContent = 'Adicionar produto';

    const nomesAba = {
      Tabuleiro: 'tabuleiros',
      Exército: 'exércitos',
      Relógio: 'relógios'
    };
    const subNovo = document.createElement('p');
    subNovo.className = 'card-sub-fixo';
    subNovo.textContent = `Novo cadastro em ${nomesAba[estado.categoriaAtiva] || 'catálogo'}`;

    const acaoNovo = document.createElement('div');
    acaoNovo.className = 'card-acao';

    const btnNovo = document.createElement('button');
    btnNovo.type = 'button';
    btnNovo.className = 'btn-adicionar-pill';
    btnNovo.textContent = 'Novo cadastro';
    btnNovo.addEventListener('click', () => abrirModalProduto(null));
    acaoNovo.appendChild(btnNovo);

    cardNovo.append(blocoMais, tituloNovo, subNovo, acaoNovo);
    el.gradeProdutos.appendChild(cardNovo);
  }

  filtrados.forEach((produto) => {
    const semEstoque = produto.quantidade <= 0;
    const adicionado = estado.adicionadoFeedbackId === produto.id;
    const destacado = estado.produtoDestacadoId === produto.id;
    const menuAberto = estado.menuAdminAbertoId === produto.id;

    const card = document.createElement('article');
    card.id = `produto-${produto.id}`;
    card.className = `card-produto${destacado ? ' destacado' : ''}`;

    const btnImagem = document.createElement('button');
    btnImagem.type = 'button';
    btnImagem.className = 'card-imagem-btn';
    btnImagem.appendChild(criarSlotImagem(produto.img_url, produto.nome));
    btnImagem.addEventListener('click', () => abrirDetalheProduto(produto));

    const cabecalho = document.createElement('div');
    cabecalho.className = 'card-cabecalho';

    const btnTitulo = document.createElement('button');
    btnTitulo.type = 'button';
    btnTitulo.className = 'card-titulo-btn';
    const h3 = document.createElement('h3');
    h3.textContent = produto.nome;
    btnTitulo.appendChild(h3);
    btnTitulo.addEventListener('click', () => abrirDetalheProduto(produto));
    cabecalho.appendChild(btnTitulo);

    if (ehAdmin()) {
      const wrap = document.createElement('div');
      wrap.className = 'menu-admin-wrap';

      const btnMenu = document.createElement('button');
      btnMenu.type = 'button';
      btnMenu.className = 'btn-reticencias';
      btnMenu.setAttribute('aria-label', `Ações para ${produto.nome}`);
      btnMenu.setAttribute('aria-expanded', menuAberto ? 'true' : 'false');
      btnMenu.appendChild(ICONES.reticencias());
      btnMenu.addEventListener('click', (evento) => {
        evento.stopPropagation();
        estado.menuAdminAbertoId = menuAberto ? null : produto.id;
        estado.confirmarExclusaoId = null;
        renderizarCatalogo();
      });
      wrap.appendChild(btnMenu);

      if (menuAberto) {
        const dropdown = document.createElement('div');
        dropdown.className = 'menu-admin-dropdown';
        dropdown.addEventListener('click', (evento) => evento.stopPropagation());

        if (estado.confirmarExclusaoId === produto.id) {
          const boxConf = document.createElement('div');
          boxConf.className = 'confirmar-exclusao';

          const pConf = document.createElement('p');
          pConf.textContent = 'Excluir item?';

          const botoesConf = document.createElement('div');
          botoesConf.className = 'confirmar-botoes';

          const btnSim = document.createElement('button');
          btnSim.type = 'button';
          btnSim.className = 'btn-confirma-sim';
          btnSim.textContent = 'Sim';
          btnSim.addEventListener('click', () => excluirProduto(produto.id));

          const btnNao = document.createElement('button');
          btnNao.type = 'button';
          btnNao.className = 'btn-confirma-nao';
          btnNao.textContent = 'Não';
          btnNao.addEventListener('click', () => {
            estado.confirmarExclusaoId = null;
            renderizarCatalogo();
          });

          botoesConf.append(btnSim, btnNao);
          boxConf.append(pConf, botoesConf);
          dropdown.appendChild(boxConf);
        } else {
          const btnExcluir = document.createElement('button');
          btnExcluir.type = 'button';
          btnExcluir.className = 'menu-admin-btn perigo';
          btnExcluir.append(ICONES.lixeira(), document.createTextNode('Excluir'));
          btnExcluir.addEventListener('click', () => {
            estado.confirmarExclusaoId = produto.id;
            renderizarCatalogo();
          });

          const btnEditar = document.createElement('button');
          btnEditar.type = 'button';
          btnEditar.className = 'menu-admin-btn';
          btnEditar.append(ICONES.lapis(), document.createTextNode('Editar'));
          btnEditar.addEventListener('click', () => {
            estado.menuAdminAbertoId = null;
            abrirModalProduto(produto);
          });

          dropdown.append(btnExcluir, btnEditar);
        }

        wrap.appendChild(dropdown);
      }

      cabecalho.appendChild(wrap);
    }

    const linhaPreco = document.createElement('div');
    linhaPreco.className = 'card-preco-linha';

    const spanPreco = document.createElement('span');
    spanPreco.className = 'card-preco mono tabular';
    spanPreco.textContent = formatarPreco(produto.preco);
    linhaPreco.appendChild(spanPreco);

    if (produto.destaque) {
      const spanDestaque = document.createElement('span');
      spanDestaque.className = 'tag-destaque';
      spanDestaque.textContent = 'Destaque';
      linhaPreco.appendChild(spanDestaque);
    }

    const meta = document.createElement('p');
    meta.className = 'card-meta';
    const qtdSpan = document.createElement('span');
    qtdSpan.className = 'tabular';
    qtdSpan.textContent = String(produto.quantidade);
    meta.append(
      document.createTextNode(`${produto.marca} · ${produto.condicao} · `),
      qtdSpan,
      document.createTextNode(' un.')
    );

    const acao = document.createElement('div');
    acao.className = 'card-acao';

    const btnAdd = document.createElement('button');
    btnAdd.type = 'button';
    btnAdd.className = `btn-adicionar-pill${adicionado ? ' adicionado' : ''}`;
    btnAdd.disabled = semEstoque;

    if (semEstoque) {
      btnAdd.textContent = 'Sem estoque';
    } else if (adicionado) {
      btnAdd.append(ICONES.check(), document.createTextNode('Adicionado'));
    } else {
      btnAdd.textContent = 'Adicionar ao carrinho';
    }

    btnAdd.addEventListener('click', () => adicionarAoCarrinho(produto));
    acao.appendChild(btnAdd);

    card.append(btnImagem, cabecalho, linhaPreco, meta, acao);
    el.gradeProdutos.appendChild(card);
  });
}

function adicionarAoCarrinho(produto) {
  const existente = estado.carrinho.find((item) => item.produto.id === produto.id);
  if (existente) {
    if (existente.quantidade >= produto.quantidade) return;
    estado.carrinho = estado.carrinho.map((item) =>
      item.produto.id === produto.id
        ? { ...item, quantidade: item.quantidade + 1 }
        : item
    );
  } else {
    estado.carrinho = [...estado.carrinho, { produto, quantidade: 1 }];
  }

  gravarArmazenamento(CHAVES_STORAGE.carrinho, estado.carrinho);
  atualizarContadorCarrinho();

  estado.adicionadoFeedbackId = produto.id;
  renderizarCatalogo();
  window.setTimeout(() => {
    if (estado.adicionadoFeedbackId === produto.id) {
      estado.adicionadoFeedbackId = null;
      renderizarCatalogo();
    }
  }, 1100);
}

function alterarQuantidadeCarrinho(produtoId, delta) {
  estado.carrinho = estado.carrinho
    .map((item) => {
      if (item.produto.id !== produtoId) return item;
      const novaQtd = item.quantidade + delta;
      if (novaQtd <= 0) return null;
      if (novaQtd > item.produto.quantidade) return item;
      return { ...item, quantidade: novaQtd };
    })
    .filter(Boolean);

  gravarArmazenamento(CHAVES_STORAGE.carrinho, estado.carrinho);
  atualizarContadorCarrinho();
  renderizarCarrinho();
}

function removerDoCarrinho(produtoId) {
  estado.carrinho = estado.carrinho.filter((item) => item.produto.id !== produtoId);
  gravarArmazenamento(CHAVES_STORAGE.carrinho, estado.carrinho);
  atualizarContadorCarrinho();
  renderizarCarrinho();
}

function abrirCarrinho() {
  estado.erroCompra = '';
  estado.pedidoConfirmado = null;
  if (estado.sessao && estado.sessao.tipo === 'usuario' && estado.sessao.dados.cep) {
    estado.cepEntrega = estado.sessao.dados.cep;
  }
  el.modalCarrinho.hidden = false;
  el.btnAbrirCarrinho.classList.add('aberto');
  el.btnAbrirCarrinho.setAttribute('aria-expanded', 'true');
  renderizarCarrinho();
}

function fecharCarrinho() {
  el.modalCarrinho.hidden = true;
  el.btnAbrirCarrinho.classList.remove('aberto');
  el.btnAbrirCarrinho.setAttribute('aria-expanded', 'false');
}

function renderizarCarrinho() {
  const totalUnidades = estado.carrinho.reduce((s, item) => s + item.quantidade, 0);
  const totalGeral = estado.carrinho.reduce(
    (s, item) => s + item.produto.preco * item.quantidade,
    0
  );
  const dataPrevista = calcularPrevisaoEntrega();

  el.carrinhoQtdItens.textContent = `${totalUnidades} ${totalUnidades === 1 ? 'item' : 'itens'}`;
  el.conteudoCarrinho.innerHTML = '';

  if (estado.pedidoConfirmado) {
    const conf = estado.pedidoConfirmado;
    const box = document.createElement('div');
    box.className = 'pedido-confirmado';

    const icone = ICONES.sucesso();
    icone.classList.add('icone-sucesso');

    const h3 = document.createElement('h3');
    h3.textContent = 'Pedido registrado';

    const p = document.createElement('p');
    p.append(
      document.createTextNode(
        `Resumo confirmado de ${conf.itens} ${conf.itens === 1 ? 'item' : 'itens'} para o CEP `
      )
    );
    const cepSpan = document.createElement('span');
    cepSpan.className = 'mono';
    cepSpan.textContent = conf.cep;
    p.append(cepSpan, document.createTextNode(', com entrega prevista para '));
    const prevSpan = document.createElement('span');
    prevSpan.className = 'mono';
    prevSpan.textContent = conf.previsao;
    p.append(prevSpan, document.createTextNode('.'));

    const pTotal = document.createElement('p');
    pTotal.className = 'pedido-total mono tabular';
    pTotal.textContent = formatarPreco(conf.total);

    const btnVoltar = document.createElement('button');
    btnVoltar.type = 'button';
    btnVoltar.className = 'btn-primario-escuro-pill mt-18';
    btnVoltar.textContent = 'Voltar à loja';
    btnVoltar.addEventListener('click', fecharCarrinho);

    box.append(icone, h3, p, pTotal, btnVoltar);
    el.conteudoCarrinho.appendChild(box);
    return;
  }

  if (estado.carrinho.length === 0) {
    const box = document.createElement('div');
    box.className = 'carrinho-vazio';

    const h3 = document.createElement('h3');
    h3.textContent = 'Seu carrinho está vazio';

    const p = document.createElement('p');
    p.textContent = 'Escolha tabuleiros, exércitos ou relógios na vitrine para adicionar aqui.';

    const btnExplorar = document.createElement('button');
    btnExplorar.type = 'button';
    btnExplorar.className = 'btn-primario-escuro-pill mt-18';
    btnExplorar.textContent = 'Explorar vitrine';
    btnExplorar.addEventListener('click', fecharCarrinho);

    box.append(h3, p, btnExplorar);
    el.conteudoCarrinho.appendChild(box);
    return;
  }

  const grade = document.createElement('div');
  grade.className = 'carrinho-grade';

  const caixaItens = document.createElement('div');
  caixaItens.className = 'carrinho-itens-caixa';

  estado.carrinho.forEach(({ produto, quantidade }) => {
    const linha = document.createElement('div');
    linha.className = 'carrinho-linha';
    linha.appendChild(criarSlotImagem(produto.img_url, produto.nome, 'medio'));

    const info = document.createElement('div');
    info.className = 'carrinho-linha-info';

    const nome = document.createElement('p');
    nome.className = 'carrinho-linha-nome';
    nome.textContent = produto.nome;

    const preco = document.createElement('p');
    preco.className = 'carrinho-linha-preco mono tabular';
    preco.textContent = formatarPreco(produto.preco);
    info.append(nome, preco);

    const controles = document.createElement('div');
    controles.className = 'carrinho-controles';

    const btnMenos = document.createElement('button');
    btnMenos.type = 'button';
    btnMenos.className = 'btn-qtd';
    btnMenos.setAttribute('aria-label', `Diminuir quantidade de ${produto.nome}`);
    btnMenos.appendChild(ICONES.menos());
    btnMenos.addEventListener('click', () => alterarQuantidadeCarrinho(produto.id, -1));

    const spanQtd = document.createElement('span');
    spanQtd.className = 'qtd-numero mono tabular';
    spanQtd.textContent = String(quantidade);

    const btnMais = document.createElement('button');
    btnMais.type = 'button';
    btnMais.className = 'btn-qtd';
    btnMais.disabled = quantidade >= produto.quantidade;
    btnMais.setAttribute('aria-label', `Aumentar quantidade de ${produto.nome}`);
    btnMais.appendChild(ICONES.mais());
    btnMais.addEventListener('click', () => alterarQuantidadeCarrinho(produto.id, 1));

    const btnRem = document.createElement('button');
    btnRem.type = 'button';
    btnRem.className = 'btn-remover-item';
    btnRem.setAttribute('aria-label', `Remover ${produto.nome}`);
    btnRem.appendChild(ICONES.lixeira());
    btnRem.addEventListener('click', () => removerDoCarrinho(produto.id));

    controles.append(btnMenos, spanQtd, btnMais, btnRem);
    linha.append(info, controles);
    caixaItens.appendChild(linha);
  });

  const colResumo = document.createElement('div');
  colResumo.className = 'carrinho-resumo-coluna';

  const caixaResumo = document.createElement('div');
  caixaResumo.className = 'carrinho-resumo-caixa';

  const topoResumo = document.createElement('div');
  const listaResumo = document.createElement('div');
  listaResumo.className = 'resumo-lista';

  estado.carrinho.forEach(({ produto, quantidade }) => {
    const item = document.createElement('div');
    item.className = 'resumo-item';

    const esq = document.createElement('span');
    esq.className = 'resumo-item-nome';
    esq.textContent = `${produto.nome} `;

    const qtd = document.createElement('span');
    qtd.className = 'resumo-item-qtd mono';
    qtd.textContent = `${quantidade}x`;
    esq.appendChild(qtd);

    const sub = document.createElement('span');
    sub.className = 'resumo-item-subtotal mono tabular';
    sub.textContent = formatarPreco(produto.preco * quantidade);

    item.append(esq, sub);
    listaResumo.appendChild(item);
  });

  const entrega = document.createElement('div');
  entrega.className = 'entrega-bloco';

  const labelCep = document.createElement('label');
  labelCep.setAttribute('for', 'inputCepEntrega');
  labelCep.textContent = 'Entrega para (CEP)';

  const inputCep = document.createElement('input');
  inputCep.id = 'inputCepEntrega';
  inputCep.type = 'text';
  inputCep.maxLength = 9;
  inputCep.className = 'mono tabular';
  inputCep.placeholder = '00000-000';
  inputCep.value = estado.cepEntrega;
  inputCep.addEventListener('input', (evento) => {
    estado.cepEntrega = evento.target.value;
  });

  const prev = document.createElement('p');
  prev.className = 'entrega-previsao';
  prev.append(document.createTextNode('Prevista para '));
  const dataSpan = document.createElement('span');
  dataSpan.className = 'mono cor-tinta';
  dataSpan.textContent = dataPrevista;
  prev.appendChild(dataSpan);

  entrega.append(labelCep, inputCep, prev);

  if (!estado.sessao) {
    const linkLogin = document.createElement('button');
    linkLogin.type = 'button';
    linkLogin.className = 'link-cep-login';
    linkLogin.textContent = 'Entrar na conta para preencher CEP salvo';
    linkLogin.addEventListener('click', () => {
      fecharCarrinho();
      abrirModalAuth('login', false);
    });
    entrega.appendChild(linkLogin);
  }

  topoResumo.append(listaResumo, entrega);

  const totalBloco = document.createElement('div');
  totalBloco.className = 'total-bloco';

  const rotuloTotal = document.createElement('span');
  rotuloTotal.className = 'total-rotulo';
  rotuloTotal.textContent = 'Total';

  const valorTotal = document.createElement('span');
  valorTotal.className = 'total-valor mono tabular';
  valorTotal.textContent = formatarPreco(totalGeral);
  totalBloco.append(rotuloTotal, valorTotal);

  caixaResumo.append(topoResumo, totalBloco);
  colResumo.appendChild(caixaResumo);

  if (estado.erroCompra) {
    const pErro = document.createElement('p');
    pErro.className = 'mensagem-erro';
    pErro.textContent = estado.erroCompra;
    colResumo.appendChild(pErro);
  }

  const btnComprar = document.createElement('button');
  btnComprar.type = 'button';
  btnComprar.className = 'btn-primario-escuro';
  btnComprar.textContent = 'Comprar';
  btnComprar.addEventListener('click', () => {
    if (!estado.cepEntrega.trim()) {
      estado.erroCompra = 'Informe o CEP de entrega ou entre na sua conta para continuar.';
      renderizarCarrinho();
      return;
    }

    estado.erroCompra = '';
    estado.pedidoConfirmado = {
      total: totalGeral,
      cep: estado.cepEntrega.trim(),
      itens: totalUnidades,
      previsao: dataPrevista
    };
    estado.carrinho = [];
    gravarArmazenamento(CHAVES_STORAGE.carrinho, []);
    atualizarContadorCarrinho();
    renderizarCarrinho();
  });

  colResumo.appendChild(btnComprar);
  grade.append(caixaItens, colResumo);
  el.conteudoCarrinho.appendChild(grade);
}

function atualizarSeletorPerfil() {
  el.btnPerfilCliente.className = `perfil-btn${!estado.loginComoAdmin ? ' ativo' : ''}`;
  el.btnPerfilAdmin.className = `perfil-btn${estado.loginComoAdmin ? ' ativo-escuro' : ''}`;
  el.btnContaTeste.textContent = `Usar conta de teste (${estado.loginComoAdmin ? 'Admin' : 'Cliente'})`;
}

function abrirModalAuth(modo, comoAdmin = false) {
  estado.modoAuth = modo;
  estado.loginComoAdmin = comoAdmin;
  el.erroLogin.hidden = true;
  el.erroCadastro.hidden = true;
  el.formLogin.reset();
  el.formCadastro.reset();

  if (modo === 'login') {
    el.tituloAuth.textContent = 'Log-in';
    el.subtituloAuth.textContent = 'Já tem uma conta?';
    el.formLogin.hidden = false;
    el.formCadastro.hidden = true;
    atualizarSeletorPerfil();
  } else {
    el.tituloAuth.textContent = 'Sign In';
    el.subtituloAuth.textContent = 'Ainda não tem uma conta?';
    el.formLogin.hidden = true;
    el.formCadastro.hidden = false;
  }

  el.modalAuth.hidden = false;
}

function fecharModalAuth() {
  estado.modoAuth = null;
  el.modalAuth.hidden = true;
}

function abrirModalProduto(produto) {
  el.erroFormProduto.hidden = true;
  el.formProduto.reset();

  if (produto) {
    estado.editandoProdutoId = produto.id;
    el.tituloFormProduto.textContent = 'Editar produto';
    el.btnSalvarProduto.textContent = 'Salvar alterações';
    el.prodCategoria.value = produto.categoria;
    el.prodPreco.value = String(produto.preco);
    el.prodNome.value = produto.nome;
    el.prodMarca.value = produto.marca;
    el.prodQuantidade.value = String(produto.quantidade);
    el.prodCondicao.value = produto.condicao;
    el.prodImgUrl.value = produto.img_url;
    el.prodDescricao.value = produto.descricao;
    el.prodDataLancamento.value = produto.data_lancamento || '';
    el.prodDestaque.checked = Boolean(produto.destaque);
  } else {
    estado.editandoProdutoId = null;
    el.tituloFormProduto.textContent = 'Adicionar produto';
    el.btnSalvarProduto.textContent = 'Adicionar produto';
    el.prodCategoria.value = estado.categoriaAtiva;
    el.prodQuantidade.value = '1';
    el.prodCondicao.value = 'novo';
    el.prodDestaque.checked = false;
  }

  el.modalProduto.hidden = false;
}

function fecharModalProduto() {
  estado.editandoProdutoId = null;
  el.modalProduto.hidden = true;
}

function abrirDetalheProduto(produto) {
  el.detalheConteudo.innerHTML = '';

  const colImagem = document.createElement('div');
  colImagem.appendChild(criarSlotImagem(produto.img_url, produto.nome));

  const colInfo = document.createElement('div');
  colInfo.className = 'detalhe-info';

  const cabecalho = document.createElement('div');
  const meta = document.createElement('p');
  meta.className = 'detalhe-meta';
  meta.textContent = `${produto.categoria} · ${produto.marca}`;

  const titulo = document.createElement('h2');
  titulo.id = 'detalheTitulo';
  titulo.className = 'detalhe-titulo';
  titulo.textContent = produto.nome;

  const desc = document.createElement('p');
  desc.className = 'detalhe-descricao';
  desc.textContent = produto.descricao;
  cabecalho.append(meta, titulo, desc);

  const ficha = document.createElement('dl');
  ficha.className = 'detalhe-ficha';

  const campoCond = document.createElement('div');
  const dtCond = document.createElement('dt');
  dtCond.textContent = 'Condição';
  const ddCond = document.createElement('dd');
  ddCond.className = 'capitalizado';
  ddCond.textContent = produto.condicao;
  campoCond.append(dtCond, ddCond);

  const campoDisp = document.createElement('div');
  const dtDisp = document.createElement('dt');
  dtDisp.textContent = 'Disponibilidade';
  const ddDisp = document.createElement('dd');
  ddDisp.className = 'mono tabular';
  ddDisp.textContent = `${produto.quantidade} un.`;
  campoDisp.append(dtDisp, ddDisp);

  ficha.append(campoCond, campoDisp);

  if (produto.data_lancamento) {
    const campoLanc = document.createElement('div');
    const dtLanc = document.createElement('dt');
    dtLanc.textContent = 'Lançamento';
    const ddLanc = document.createElement('dd');
    ddLanc.className = 'mono tabular';
    ddLanc.textContent = produto.data_lancamento;
    campoLanc.append(dtLanc, ddLanc);
    ficha.appendChild(campoLanc);
  }

  const rodape = document.createElement('div');
  rodape.className = 'detalhe-rodape';

  const preco = document.createElement('span');
  preco.className = 'detalhe-preco mono tabular';
  preco.textContent = formatarPreco(produto.preco);

  const btnAdd = document.createElement('button');
  btnAdd.type = 'button';
  btnAdd.className = 'btn-primario-escuro-pill';
  btnAdd.disabled = produto.quantidade <= 0;
  btnAdd.textContent = produto.quantidade <= 0 ? 'Sem estoque' : 'Adicionar ao carrinho';
  btnAdd.addEventListener('click', () => {
    adicionarAoCarrinho(produto);
    fecharDetalheProduto();
  });

  rodape.append(preco, btnAdd);
  colInfo.append(cabecalho, ficha, rodape);
  el.detalheConteudo.append(colImagem, colInfo);
  el.modalDetalhe.hidden = false;
}

function fecharDetalheProduto() {
  el.modalDetalhe.hidden = true;
}

async function excluirProduto(id) {
  await produtosApi.excluir(id);
  estado.produtos = estado.produtos.filter((p) => p.id !== id);
  estado.resultadosBusca = estado.resultadosBusca.filter((p) => p.id !== id);
  estado.carrinho = estado.carrinho.filter((item) => item.produto.id !== id);
  estado.menuAdminAbertoId = null;
  estado.confirmarExclusaoId = null;
  gravarArmazenamento(CHAVES_STORAGE.carrinho, estado.carrinho);
  atualizarContadorCarrinho();
  renderizarCatalogo();
}

async function carregarProdutos() {
  estado.produtos = await produtosApi.listar();
  estado.resultadosBusca = estado.produtos;
  renderizarCatalogo();
  renderizarBuscaDropdown();
}

function configurarEventos() {
  let temporizadorBusca = null;

  el.campoBusca.addEventListener('focus', () => {
    el.buscaDropdown.hidden = false;
    renderizarBuscaDropdown();
  });

  el.campoBusca.addEventListener('input', (evento) => {
    estado.termoBusca = evento.target.value;
    el.btnLimparBusca.hidden = !estado.termoBusca;
    el.buscaDropdown.hidden = false;

    window.clearTimeout(temporizadorBusca);
    temporizadorBusca = window.setTimeout(async () => {
      estado.resultadosBusca = await produtosApi.buscar(estado.termoBusca);
      renderizarBuscaDropdown();
    }, 150);
  });

  el.btnLimparBusca.addEventListener('click', async () => {
    estado.termoBusca = '';
    el.campoBusca.value = '';
    el.btnLimparBusca.hidden = true;
    estado.resultadosBusca = await produtosApi.buscar('');
    renderizarBuscaDropdown();
  });

  el.abasCategoria.addEventListener('click', (evento) => {
    const botao = evento.target.closest('.aba');
    if (!botao) return;
    estado.categoriaAtiva = botao.getAttribute('data-categoria');
    renderizarCatalogo();
  });

  el.btnExplorar.addEventListener('click', () => {
    document.getElementById('catalogo')?.scrollIntoView({ behavior: 'smooth' });
  });

  el.btnVerTabuleiros.addEventListener('click', () => {
    estado.categoriaAtiva = 'Tabuleiro';
    renderizarCatalogo();
    document.getElementById('catalogo')?.scrollIntoView({ behavior: 'smooth' });
  });

  el.btnAbrirCarrinho.addEventListener('click', () => {
    if (el.modalCarrinho.hidden) {
      abrirCarrinho();
    } else {
      fecharCarrinho();
    }
  });

  el.btnAbaFecharCarrinho.addEventListener('click', fecharCarrinho);
  el.btnFecharCarrinho.addEventListener('click', fecharCarrinho);
  el.modalCarrinho.addEventListener('mousedown', (evento) => {
    if (evento.target === el.modalCarrinho || evento.target.classList.contains('carrinho-envelope')) {
      fecharCarrinho();
    }
  });

  el.btnFecharAuth.addEventListener('click', fecharModalAuth);
  el.modalAuth.addEventListener('mousedown', (evento) => {
    if (evento.target === el.modalAuth) fecharModalAuth();
  });

  el.btnPerfilCliente.addEventListener('click', () => {
    estado.loginComoAdmin = false;
    atualizarSeletorPerfil();
  });

  el.btnPerfilAdmin.addEventListener('click', () => {
    estado.loginComoAdmin = true;
    atualizarSeletorPerfil();
  });

  el.btnContaTeste.addEventListener('click', () => {
    el.loginEmail.value = estado.loginComoAdmin
      ? 'vitor.parisato@gmail.com'
      : 'leonardo.canina@gmail.com';
    el.loginSenha.value = 'senha123';
    el.erroLogin.hidden = true;
  });

  el.btnIrCadastro.addEventListener('click', () => abrirModalAuth('signup', false));
  el.btnIrLogin.addEventListener('click', () => abrirModalAuth('login', false));

  el.formLogin.addEventListener('submit', async (evento) => {
    evento.preventDefault();
    el.erroLogin.hidden = true;

    const email = el.loginEmail.value.trim();
    const senha = el.loginSenha.value.trim();
    if (!email || !senha) {
      el.erroLogin.textContent = 'Informe e-mail e senha.';
      el.erroLogin.hidden = false;
      return;
    }

    el.btnSubmitLogin.disabled = true;
    el.btnSubmitLogin.textContent = 'Entrando...';

    try {
      const sessao = await authApi.login(email, senha, estado.loginComoAdmin);
      estado.sessao = sessao;
      gravarArmazenamento(CHAVES_STORAGE.sessao, sessao);
      fecharModalAuth();
      renderizarConta();
      renderizarCatalogo();
    } catch (erro) {
      el.erroLogin.textContent = erro instanceof Error ? erro.message : 'Não foi possível entrar.';
      el.erroLogin.hidden = false;
    } finally {
      el.btnSubmitLogin.disabled = false;
      el.btnSubmitLogin.textContent = 'Log-in';
    }
  });

  el.formCadastro.addEventListener('submit', async (evento) => {
    evento.preventDefault();
    el.erroCadastro.hidden = true;

    const nome = el.cadNome.value.trim();
    const email = el.cadEmail.value.trim();
    const senha = el.cadSenha.value.trim();
    const cep = el.cadCep.value.trim();

    if (!nome || !email || !senha || !cep) {
      el.erroCadastro.textContent = 'Preencha nome, e-mail, senha e CEP.';
      el.erroCadastro.hidden = false;
      return;
    }

    if (cep.length > 9) {
      el.erroCadastro.textContent = 'O CEP deve ter no máximo 9 caracteres.';
      el.erroCadastro.hidden = false;
      return;
    }

    el.btnSubmitCadastro.disabled = true;
    el.btnSubmitCadastro.textContent = 'Cadastrando...';

    try {
      const novoUsuario = await usuarioApi.cadastrar({ nome, email, senha, cep });
      estado.sessao = { tipo: 'usuario', dados: novoUsuario };
      gravarArmazenamento(CHAVES_STORAGE.sessao, estado.sessao);
      fecharModalAuth();
      renderizarConta();
      renderizarCatalogo();
    } catch (erro) {
      el.erroCadastro.textContent = erro instanceof Error ? erro.message : 'Erro ao criar conta.';
      el.erroCadastro.hidden = false;
    } finally {
      el.btnSubmitCadastro.disabled = false;
      el.btnSubmitCadastro.textContent = 'Sign-In';
    }
  });

  el.btnFecharFormProduto.addEventListener('click', fecharModalProduto);
  el.btnCancelarFormProduto.addEventListener('click', fecharModalProduto);
  el.modalProduto.addEventListener('mousedown', (evento) => {
    if (evento.target === el.modalProduto) fecharModalProduto();
  });

  el.formProduto.addEventListener('submit', async (evento) => {
    evento.preventDefault();
    el.erroFormProduto.hidden = true;

    const nome = el.prodNome.value.trim();
    const marca = el.prodMarca.value.trim();
    const descricao = el.prodDescricao.value.trim();
    const preco = Number(el.prodPreco.value.replace(',', '.'));
    const quantidade = Number.parseInt(el.prodQuantidade.value, 10);

    if (!nome || !marca || !descricao) {
      el.erroFormProduto.textContent = 'Preencha nome, marca e descrição do produto.';
      el.erroFormProduto.hidden = false;
      return;
    }

    if (!Number.isFinite(preco) || preco <= 0) {
      el.erroFormProduto.textContent = 'Informe um preço válido maior que zero.';
      el.erroFormProduto.hidden = false;
      return;
    }

    if (!Number.isFinite(quantidade) || quantidade < 0) {
      el.erroFormProduto.textContent = 'Informe uma quantidade válida em estoque.';
      el.erroFormProduto.hidden = false;
      return;
    }

    const dados = {
      nome,
      categoria: el.prodCategoria.value,
      descricao,
      marca,
      preco,
      quantidade,
      img_url: el.prodImgUrl.value.trim() || 'https://example.com/novo-produto.jpg',
      data_lancamento: el.prodDataLancamento.value || null,
      condicao: el.prodCondicao.value,
      destaque: el.prodDestaque.checked
    };

    el.btnSalvarProduto.disabled = true;
    el.btnSalvarProduto.textContent = 'Salvando...';

    try {
      if (estado.editandoProdutoId !== null) {
        const atualizado = await produtosApi.editar(estado.editandoProdutoId, dados);
        estado.produtos = estado.produtos.map((item) =>
          item.id === estado.editandoProdutoId ? atualizado : item
        );
        estado.carrinho = estado.carrinho.map((item) =>
          item.produto.id === estado.editandoProdutoId ? { ...item, produto: atualizado } : item
        );
        gravarArmazenamento(CHAVES_STORAGE.carrinho, estado.carrinho);
      } else {
        const criado = await produtosApi.adicionar(dados);
        estado.produtos = [criado, ...estado.produtos];
        estado.categoriaAtiva = criado.categoria;
      }

      estado.resultadosBusca = estado.produtos;
      fecharModalProduto();
      renderizarCatalogo();
      renderizarBuscaDropdown();
    } catch (erro) {
      el.erroFormProduto.textContent =
        erro instanceof Error ? erro.message : 'Erro ao salvar o produto.';
      el.erroFormProduto.hidden = false;
    } finally {
      el.btnSalvarProduto.disabled = false;
      el.btnSalvarProduto.textContent =
        estado.editandoProdutoId !== null ? 'Salvar alterações' : 'Adicionar produto';
    }
  });

  el.btnFecharDetalhe.addEventListener('click', fecharDetalheProduto);
  el.modalDetalhe.addEventListener('mousedown', (evento) => {
    if (evento.target === el.modalDetalhe) fecharDetalheProduto();
  });

  document.addEventListener('mousedown', (evento) => {
    if (!el.buscaContainer.contains(evento.target)) {
      el.buscaDropdown.hidden = true;
    }
    if (estado.menuAdminAbertoId !== null && !evento.target.closest('.menu-admin-wrap')) {
      estado.menuAdminAbertoId = null;
      estado.confirmarExclusaoId = null;
      renderizarCatalogo();
    }
  });

  window.addEventListener('keydown', (evento) => {
    if (evento.key === 'Escape') {
      fecharCarrinho();
      fecharModalAuth();
      fecharModalProduto();
      fecharDetalheProduto();
    }
  });
}

renderizarConta();
atualizarContadorCarrinho();
configurarEventos();
carregarProdutos();
