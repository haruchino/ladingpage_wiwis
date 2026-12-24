const SVG = 'http://www.w3.org/2000/svg';
const MORDISCOS = [[282, 178], [276, 258], [214, 304], [138, 292], [106, 222], [138, 150], [198, 214]] as const;

const boton = document.querySelector<HTMLButtonElement>('#morder')!;
const rotulo = boton.querySelector('span')!;
const marcas = document.querySelector('#marcas')!;
const migas = document.querySelector('#migas')!;
let dados = 0;

function circulo(x: number, y: number, r: number): SVGCircleElement {
  const c = document.createElementNS(SVG, 'circle');
  c.setAttribute('cx', String(x));
  c.setAttribute('cy', String(y));
  c.setAttribute('r', String(r));
  return c;
}

function morder(x: number, y: number): void {
  marcas.append(circulo(x, y, 46));
  // Borde con marcas de dientes.
  for (let i = 0; i < 10; i++) {
    const angulo = (i / 10) * 2 * Math.PI;
    marcas.append(circulo(x + Math.cos(angulo) * 42, y + Math.sin(angulo) * 42, 14));
  }
  for (const [dx, alto, r] of [[-14, 328, 3.5], [2, 331, 5], [17, 327, 3]] as const) {
    const miga = circulo(x + dx, alto, r);
    miga.classList.add('miga');
    migas.append(miga);
  }
}

boton.addEventListener('click', () => {
  const siguiente = MORDISCOS[dados];
  if (siguiente) {
    morder(siguiente[0], siguiente[1]);
    dados++;
    // El último mordisco se lleva los restos.
    if (dados === MORDISCOS.length) marcas.append(circulo(200, 222, 104));
  } else {
    dados = 0;
    marcas.replaceChildren();
    migas.replaceChildren();
  }
  rotulo.textContent = dados === 0 ? 'Dale un mordisco' : dados === MORDISCOS.length ? 'Quiero otra' : 'Otro mordisco';
});
