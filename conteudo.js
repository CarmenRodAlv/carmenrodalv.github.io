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
    'Escreva aqui algumas linhas sobre si: o que estuda, o que mais gosta ' +
    'na profissão e em que área gostaria de trabalhar no futuro.',

  // ---------- Vídeos ----------
  // Para cada vídeo, preencha UMA destas opções:
  //   youtube:  o código do vídeo no YouTube (ex.: 'dQw4w9WgXcQ'
  //             de https://www.youtube.com/watch?v=dQw4w9WgXcQ)
  //   ficheiro: caminho de um vídeo .mp4 na pasta "videos" (ex.: 'videos/contencao.mp4')
  // Se deixar as duas vazias, aparece um espaço reservado.
  videos: [
    {
      titulo: 'Contenção segura',
      descricao:
        'Explicação da técnica: em que consiste, quando se utiliza e quais ' +
        'os passos a seguir para garantir a segurança do animal e da equipa.',
      youtube: '',
      ficheiro: '',
    },
    {
      titulo: 'Administração de fármacos',
      descricao:
        'Explicação da técnica: vias de administração, precauções a ter e ' +
        'passos a seguir.',
      youtube: '',
      ficheiro: '',
    },
    {
      titulo: 'Preparação de amostras biológicas',
      descricao:
        'Explicação da técnica: tipo de amostra, material necessário e ' +
        'passos a seguir até ao envio para o laboratório.',
      youtube: '',
      ficheiro: '',
    },
  ],
};
