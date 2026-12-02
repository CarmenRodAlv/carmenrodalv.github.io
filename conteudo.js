 /* ============================================================
   CONTEÚDO DO PORTEFÓLIO
   ------------------------------------------------------------
   Edite APENAS o texto entre aspas '...'.
   Guarde o ficheiro e atualize a página no browser para ver.
   ============================================================ */

const CONTEUDO = {

  // ---------- Dados do(a) aluno(a) ----------
  nome: 'Carmen Rodríguez Álvarez',
  email: 'crodriguezalvarez@ipvc.pt',
  escola: 'Escola Superior Agrária - UNIPVC',
  curso: 'CTeSP em Cuidados Veterinários',  // pode deixar vazio: ''
  ano: '2026',

  // Fotografia da página inicial (coloque o ficheiro na pasta "assets")
  foto: 'assets/foto.png',

  // ---------- Texto de apresentação (página inicial) ----------
  titulo: 'Portefólio',
  apresentacao:
    'Bem-vindo(a) ao meu portefólio. Aqui apresento, em vídeo, algumas das ' +
    'técnicas que aprendi durante o CTeSP em Cuidados Veterinários: contenção ' +
    'segura de animais, administração de fármacos e preparação de amostras ' +
    'biológicas. Cada vídeo é acompanhado de uma breve explicação.',

  // ---------- Texto "Sobre mim" ----------
  sobreMim:
    'Atualmente estudo cuidados veterinários com o objetivo de ingressar ' + 
    'na licenciatura em enfermagem veterinária. Tenho interesse por ' + 
    'diversas áreas da saúde e do bem-estar animal, e neste portefólio ' + 
    'apresento algumas das técnicas em animais de companhia que tenho vindo a aprender. ',

  // ---------- Vídeos ----------
  // true = vídeos gravados na vertical (telemóvel); false = vídeos na horizontal
  videosVerticais: true,

  // Para cada vídeo, preencha UMA destas opções (pode colar o link completo do YouTube):
  //   youtube:  o código do vídeo no YouTube (ex.: 'dQw4w9WgXcQ'
  //             de https://www.youtube.com/watch?v=dQw4w9WgXcQ)
  //   ficheiro: caminho de um vídeo .mp4 na pasta "videos" (ex.: 'videos/contencao.mp4')
  // Se deixar as duas vazias, aparece um espaço reservado.
  //
  //   capa: imagem que aparece antes de carregar no play (vertical, na pasta "assets").
  //         Se ficar vazia, usa a miniatura do YouTube.
  videos: [
    {
      titulo: 'Contenção segura',
      descricao:
        'Explicação da técnica: em que consiste, quando se utiliza e quais ' +
        'os passos a seguir para garantir a segurança do animal e da equipa.',
      youtube: 'https://youtu.be/OB1SsZ_l-PM?is=GenTaNkUCfnLwlxL',
      ficheiro: '',
      capa: 'assets/capa-contencao.svg',
    },
    {
      titulo: 'Administração de fármacos',
      descricao:
        'Explicação da técnica: vias de administração, materiais, ' +
        'precauções e passos a seguir.',
      youtube: 'https://youtu.be/Xq8M63Y76wM?is=Sr4LeJQuX_fHZ28v',
      ficheiro: '',
      capa: 'assets/capa-farmacos.svg',
    },
    {
      titulo: 'Preparação de amostras biológicas',
      descricao:
        'Explicação da técnica: tipo de amostra, material necessário, ' +
        'tratamento da amostra e análise de resultados.',
      youtube: 'https://youtu.be/neTtMuOU-PU?is=sPzDhBn2Ohq8-aDf',
      ficheiro: '',
      capa: 'assets/capa-amostras.svg',
    },
  ],
};
