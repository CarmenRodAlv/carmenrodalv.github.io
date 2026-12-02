// Rasto de pegadas que segue o rato (computador) ou o dedo (telemóvel/tablet).
// Para desligar: apague a linha <script src="rastro.js"></script> do index.html.
(function () {
  const DISTANCIA = 46;   // píxeis entre cada pegada
  const DURACAO = 600;    // milissegundos até a pegada desaparecer
  const MAXIMO = 4;       // número máximo de pegadas visíveis ao mesmo tempo
  const TAMANHO = 20;     // tamanho de cada pegada, em píxeis
  const LADO = 8;         // afastamento esquerda/direita (para parecer andar)

  // Respeita quem prefere menos animações (opção de acessibilidade do sistema)
  if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;

  const estilo = document.createElement('style');
  estilo.textContent =
    '.pegada{position:fixed;left:0;top:0;width:' + TAMANHO + 'px;height:' + TAMANHO + 'px;' +
    'pointer-events:none;z-index:9999;opacity:.55;' +
    'background:url("assets/huella.svg") center/contain no-repeat;' +
    'animation:pegada-some ' + DURACAO + 'ms ease-out forwards}' +
    '@keyframes pegada-some{to{opacity:0}}';
  document.head.appendChild(estilo);

  let ultimoX = null, ultimoY = null, esquerda = true;

  function pisar(px, py) {
    if (ultimoX === null) { ultimoX = px; ultimoY = py; return; }
    const dx = px - ultimoX, dy = py - ultimoY;
    if (Math.hypot(dx, dy) < DISTANCIA) return;

    const angulo = Math.atan2(dy, dx);
    // Afasta cada pegada um pouco para o lado, alternando esquerda e direita
    const lado = (esquerda ? -1 : 1) * LADO;
    const x = px + Math.cos(angulo + Math.PI / 2) * lado;
    const y = py + Math.sin(angulo + Math.PI / 2) * lado;
    esquerda = !esquerda;

    // A imagem da pegada está inclinada -20°; os dedos apontam para onde o movimento vai
    const rotacao = angulo * 180 / Math.PI + 90 + 20;

    const p = document.createElement('span');
    p.className = 'pegada';
    p.style.transform = 'translate(' + (x - TAMANHO / 2) + 'px,' + (y - TAMANHO / 2) + 'px) rotate(' + rotacao + 'deg)';
    p.addEventListener('animationend', function () { p.remove(); });
    document.body.appendChild(p);

    // Rasto curto: se houver pegadas a mais, apaga as mais antigas
    const todas = document.querySelectorAll('.pegada');
    for (let i = 0; i < todas.length - MAXIMO; i++) todas[i].remove();

    ultimoX = px; ultimoY = py;
  }

  // Computador: segue o rato
  document.addEventListener('mousemove', function (e) { pisar(e.clientX, e.clientY); });

  // Telemóvel/tablet: segue o dedo enquanto desliza pelo ecrã (também ao fazer scroll)
  function recomecar() { ultimoX = null; ultimoY = null; }
  document.addEventListener('touchstart', function (e) {
    recomecar();
    pisar(e.touches[0].clientX, e.touches[0].clientY);
  }, { passive: true });
  document.addEventListener('touchmove', function (e) {
    pisar(e.touches[0].clientX, e.touches[0].clientY);
  }, { passive: true });
  document.addEventListener('touchend', recomecar, { passive: true });
})();
