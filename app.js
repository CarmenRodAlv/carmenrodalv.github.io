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

  // Iniciais do nome e do primeiro apelido para o círculo do topo (ex.: "Carmen Rodríguez Álvarez" → "CR")
  const partes = c.nome.trim().split(/\s+/);
  document.getElementById('monograma').textContent =
    (partes[0][0] + (partes.length > 1 ? partes[1][0] : '')).toUpperCase();
  document.getElementById('foto').alt = 'Fotografia de ' + c.nome;

  const lista = document.getElementById('lista-videos');
  c.videos.forEach(function (v, i) {
    const art = document.createElement('article');
    art.className = 'video';

    let media;
    if (v.youtube) {
      media = document.createElement('iframe');
      media.src = 'https://www.youtube-nocookie.com/embed/' + v.youtube;
      media.title = v.titulo;
      media.allow = 'accelerometer; encrypted-media; gyroscope; picture-in-picture; fullscreen';
      media.allowFullscreen = true;
      media.loading = 'lazy';
    } else if (v.ficheiro) {
      media = document.createElement('video');
      media.src = v.ficheiro;
      media.controls = true;
      media.preload = 'metadata';
    } else {
      media = document.createElement('div');
      media.className = 'reservado';
      media.innerHTML =
        '<span class="play" aria-hidden="true"><svg width="24" height="24" viewBox="0 0 24 24" fill="currentColor"><path d="M8 5v14l11-7z"/></svg></span>' +
        '<span>Vídeo ' + (i + 1) + ' — brevemente</span>';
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
