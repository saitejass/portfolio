const controls = document.querySelector('.work-controls');
const projects = document.querySelectorAll('.project');
const filters = controls.querySelectorAll('button');
const status = document.querySelector('#filter-status');

controls.hidden = false;
filters.forEach((filter) => {
  filter.addEventListener('click', () => {
    const category = filter.dataset.filter;
    let visible = 0;

    filters.forEach((button) => {
      button.setAttribute('aria-pressed', String(button === filter));
    });

    projects.forEach((project) => {
      const matches = category === 'all' || project.dataset.category === category;
      project.hidden = !matches;
      if (matches) visible += 1;
    });

    status.textContent = visible === 1 ? '1 project shown.' : visible + ' projects shown.';
  });
});

const colors = {
  lime: '#d2fa77',
  soft: '#aabc9b',
  edge: '#6d8268',
  blue: '#b6ddff',
  peach: '#edbf98',
  body: '#364633',
  dark: '#202a21',
};

function drawArtwork(canvas) {
  const ctx = canvas.getContext('2d');
  if (!ctx) return;

  const width = canvas.width;
  const height = canvas.height;
  const diagram = canvas.dataset.drawing;
  const accent = { drone: colors.lime, print: colors.peach, arm: colors.blue, grip: colors.lime }[diagram];
  const gradient = ctx.createRadialGradient(width * .48, height * .46, 20, width * .5, height * .5, width * .64);
  gradient.addColorStop(0, '#394738');
  gradient.addColorStop(1, '#171e18');
  ctx.fillStyle = gradient;
  ctx.fillRect(0, 0, width, height);
  ctx.lineWidth = 1;
  ctx.strokeStyle = '#829c7c29';
  ctx.beginPath();
  for (let x = 0; x <= width; x += 32) {
    ctx.moveTo(x + .5, 0);
    ctx.lineTo(x + .5, height);
  }
  for (let y = 0; y <= height; y += 32) {
    ctx.moveTo(0, y + .5);
    ctx.lineTo(width, y + .5);
  }
  ctx.stroke();

  const scale = Math.min(width / 660, height / 455);
  ctx.translate(width / 2, height / 2);
  ctx.scale(scale, scale);
  ctx.lineJoin = 'round';
  ctx.lineCap = 'round';

  function shape(points, fill, stroke = colors.edge, lineWidth = 2) {
    ctx.beginPath();
    points.forEach(([x, y], index) => index === 0 ? ctx.moveTo(x, y) : ctx.lineTo(x, y));
    if (fill) {
      ctx.closePath();
      ctx.fillStyle = fill;
      ctx.fill();
    }
    ctx.lineWidth = lineWidth;
    ctx.strokeStyle = stroke;
    ctx.stroke();
  }

  function ellipse(x, y, rx, ry, color, fill = null, lineWidth = 2) {
    ctx.beginPath();
    ctx.ellipse(x, y, rx, ry, 0, 0, 2 * Math.PI);
    if (fill) {
      ctx.fillStyle = fill;
      ctx.fill();
    }
    ctx.lineWidth = lineWidth;
    ctx.strokeStyle = color;
    ctx.stroke();
  }

  function platform(y, span, depth) {
    const top = [[-span, y], [0, y - depth], [span, y], [0, y + depth]];
    shape([top[0], top[3], [0, y + depth + 21], [-span, y + 21]], '#253026');
    shape([top[3], top[2], [span, y + 21], [0, y + depth + 21]], '#314033');
    shape(top, '#283629');
  }

  function drone() {
    platform(111, 231, 82);
    shape([[-176, 111], [0, 49], [176, 111], [0, 173]], '#334231', '#718466');
    ellipse(0, 110, 88, 33, '#a3bd77');
    ellipse(0, 110, 62, 23, '#a3bd77');
    shape([[-12, 105], [-12, 115]], null, accent);
    shape([[12, 105], [12, 115]], null, accent);
    shape([[-12, 110], [12, 110]], null, accent);

    ctx.setLineDash([6, 8]);
    shape([[0, -24], [0, 75]], null, accent);
    ctx.setLineDash([]);

    const rotors = [[-140, -119], [115, -131], [-198, -42], [174, -42]];
    rotors.forEach(([x, y]) => {
      shape([[0, -79], [x, y]], null, '#171c18', 16);
      shape([[0, -84], [x, y - 5]], null, colors.soft, 8);
      ellipse(x, y, 51, 16, '#afc387', '#526044');
      ellipse(x, y - 6, 51, 16, accent, '#252f23');
      ctx.save();
      ctx.translate(x, y - 6);
      ctx.rotate(x < 0 ? -.15 : .15);
      ellipse(0, 0, 38, 3, colors.soft, colors.soft);
      ctx.restore();
      ellipse(x, y - 7, 8, 6, accent, '#3c4e34');
    });

    shape([[-53, -82], [0, -105], [55, -84], [44, -45], [2, -32], [-42, -48]], '#253126', colors.soft);
    shape([[-53, -82], [0, -105], [55, -84], [2, -65]], '#63785b', colors.soft);
    shape([[-25, -54], [2, -45], [27, -54]], null, accent, 3);
    shape([[-68, -44], [-79, -18], [-53, -11]], null, colors.soft, 5);
    shape([[65, -46], [74, -20], [49, -13]], null, colors.soft, 5);
  }

  function printer() {
    platform(111, 215, 71);
    [[-157, 94], [122, 94], [42, 126]].forEach(([x, y]) => {
      shape([[x, y], [x, -118]], null, colors.soft, 9);
    });
    shape([[-157, -118], [-54, -155], [224, -155], [122, -118], [-157, -118]], null, colors.soft, 7);
    shape([[122, -118], [42, -87], [42, 126]], null, colors.soft, 9);
    shape([[-154, -81], [112, -81]], null, accent, 11);
    shape([[5, -93], [41, -93], [41, -54], [5, -54]], colors.body, accent, 3);
    shape([[18, -54], [29, -54], [25, -16], [21, -16]], accent, accent);
    for (let layer = 0; layer < 7; layer += 1) {
      const y = 102 - layer * 10;
      shape([[-105, y], [-40, y - 23], [61, y + 11], [132, y - 14]], null, layer === 6 ? accent : '#a68e74', 6);
    }
  }

  function arm() {
    platform(131, 199, 64);
    ellipse(-65, 119, 62, 20, colors.soft, colors.dark);
    shape([[-112, 117], [-112, 89], [-19, 89], [-19, 117]], colors.body, colors.soft, 3);
    ellipse(-65, 89, 46, 17, colors.soft, colors.body);
    shape([[-63, 83], [-101, -37], [-35, -120], [112, -89]], null, '#1c2520', 41);
    shape([[-63, 83], [-101, -37], [-35, -120], [112, -89]], null, '#7a9ba8', 26);
    [[-63, 83], [-101, -37], [-35, -120], [112, -89]].forEach(([x, y]) => {
      ellipse(x, y, 22, 22, accent, '#2d3c37', 3);
      ellipse(x, y, 7, 7, accent);
    });
    shape([[112, -72], [139, -28], [139, 10]], null, accent, 7);
    shape([[121, 27], [121, 10], [156, 10], [156, 27]], null, accent, 4);
    shape([[86, 111], [117, 97], [167, 111], [135, 126]], '#50676a', accent, 2);
  }

  function gripper() {
    ellipse(0, 121, 181, 51, '#758966', '#29382b');
    shape([[-78, -118], [-78, -67], [0, -34], [78, -67], [78, -118]], colors.body, colors.soft, 3);
    ellipse(0, -118, 78, 28, accent, '#526447', 3);
    ellipse(0, -118, 28, 11, colors.soft, '#2b382c');
    shape([[0, -43], [0, 30]], null, colors.soft, 11);
    ellipse(0, 34, 24, 9, accent, colors.body);
    const fingers = [[[-70, -76], [-125, -27], [-143, 25], [-125, 69], [-93, 89]], [[70, -76], [125, -27], [143, 25], [125, 69], [93, 89]]];
    fingers.forEach((points) => {
      shape(points, null, '#202b21', 28);
      shape(points, null, accent, 15);
      points.slice(1, -1).forEach(([x, y]) => ellipse(x, y, 6, 6, '#435735', '#435735'));
    });
    ellipse(0, 94, 54, 43, '#c69173', '#8b5746');
    shape([[-12, 51], [0, 56], [14, 46]], null, '#b6ca87', 3);
  }

  ({ drone, print: printer, arm, grip: gripper })[diagram]();
}

document.querySelectorAll('canvas[data-drawing]').forEach(drawArtwork);
