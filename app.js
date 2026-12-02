// Preenche a página com o conteúdo de conteudo.js — não é preciso editar este ficheiro.
(function () {
  const c = CONTEUDO;

  document.querySelectorAll('[data-campo]').forEach(function (el) {
    el.textContent = c[el.dataset.campo] || '';
  });

  document.title = c.titulo + ' · ' + c.nome;
  document.getElementById('foto').src = c.foto;
  if (!c.curso) document.getElementById('linha-curso').remove();

  const email = document.getElementById('email');
  email.textContent = c.email;
  email.href = 'mailto:' + c.email;

  document.getElementById('foto').alt = 'Fotografia de ' + c.nome;

  // Mede a altura real da barra do topo, para cada bloco ocupar exatamente a janela
  const topo = document.querySelector('.topo');
  function medirTopo() {
    document.documentElement.style.setProperty('--altura-topo', topo.offsetHeight + 'px');
  }
  medirTopo();
  window.addEventListener('resize', medirTopo);
  if (document.fonts) document.fonts.ready.then(medirTopo);

  const ICONE_PLAY =
    '<span class="play" aria-hidden="true"><svg width="24" height="24" viewBox="0 0 24 24" fill="currentColor"><path d="M8 5v14l11-7z"/></svg></span>';

  // Aceita o código do vídeo ou qualquer link do YouTube e devolve só o código
  // (youtu.be/CODIGO, youtube.com/watch?v=CODIGO, youtube.com/shorts/CODIGO, ...)
  function codigoYoutube(texto) {
    texto = (texto || '').trim();
    const m = texto.match(/(?:youtu\.be\/|[?&]v=|\/shorts\/|\/embed\/|\/live\/)([\w-]{11})/);
    return m ? m[1] : texto;
  }
  c.videos.forEach(function (v) { v.youtube = codigoYoutube(v.youtube); });

  // Cria o leitor do vídeo (YouTube ou ficheiro). Depois de clicar na capa, começa logo a tocar.
  function criarLeitor(v, tocarJa) {
    tocarJa = tocarJa !== false;
    let el;
    if (v.youtube) {
      el = document.createElement('iframe');
      el.src = 'https://www.youtube-nocookie.com/embed/' + v.youtube + (tocarJa ? '?autoplay=1' : '');
      el.title = v.titulo;
      el.allow = 'accelerometer; autoplay; encrypted-media; gyroscope; picture-in-picture; fullscreen';
      el.allowFullscreen = true;
    } else {
      el = document.createElement('video');
      el.src = v.ficheiro;
      el.controls = true;
      el.preload = 'metadata';
      el.playsInline = true;
      if (tocarJa) el.autoplay = true;
    }
    el.classList.add('media');
    return el;
  }

  const lista = document.getElementById('lista-videos');
  if (c.videosVerticais !== false) lista.classList.add('vertical');
  c.videos.forEach(function (v, i) {
    const art = document.createElement('article');
    art.className = 'video';

    const temVideo = !!(v.youtube || v.ficheiro);
    // Capa: a imagem indicada em conteudo.js; se não houver, a miniatura do YouTube
    const capa = v.capa || (v.youtube ? 'https://i.ytimg.com/vi/' + v.youtube + '/hqdefault.jpg' : '');

    let media;
    if (capa) {
      // Mostra a capa com o botão de play; o vídeo só carrega quando se clica
      media = document.createElement(temVideo ? 'button' : 'div');
      media.className = 'capa';
      const img = document.createElement('img');
      img.src = capa;
      img.alt = '';
      media.appendChild(img);
      media.insertAdjacentHTML('beforeend', ICONE_PLAY);
      if (temVideo) {
        media.type = 'button';
        media.setAttribute('aria-label', 'Reproduzir vídeo: ' + v.titulo);
        media.addEventListener('click', function () {
          media.replaceWith(criarLeitor(v));
        });
      } else {
        media.insertAdjacentHTML('beforeend', '<span class="em-breve">Vídeo em breve</span>');
      }
    } else if (temVideo) {
      media = criarLeitor(v, false);
    } else {
      media = document.createElement('div');
      media.className = 'reservado';
      media.innerHTML = ICONE_PLAY + '<span>Vídeo ' + (i + 1) + ' — brevemente</span>';
    }
    media.classList.add('media');

    const n = document.createElement('span');
    n.className = 'numero';
    n.textContent = String(i + 1).padStart(2, '0');

    const h = document.createElement('h3');
    h.textContent = v.titulo;
    const p = document.createElement('p');
    p.textContent = v.descricao;

    art.append(media, n, h, p);
    lista.appendChild(art);
  });
})();
