const SIZE = 25; 

let isDrawing = false;

const grid = document.getElementById("grid");
let cells = [];

document.body.addEventListener("mousedown", () => isDrawing = true);
document.body.addEventListener("mouseup", () => isDrawing = false);

document.body.addEventListener("touchstart", () => isDrawing = true);
document.body.addEventListener("touchend", () => isDrawing = false);

for (let i = 0; i < 25; i++) {
  const cell = document.createElement("div");
  cell.classList.add("cell");

  
  cell.addEventListener("click", () => {
    cell.classList.toggle("active");
  });

  
  cell.addEventListener("mouseover", () => {
    if (isDrawing) {
      cell.classList.add("active");
    }
  });


  cell.addEventListener("touchmove", (e) => {
    const touch = e.touches[0];
    const el = document.elementFromPoint(touch.clientX, touch.clientY);
    
    if (el && el.classList.contains("cell")) {
      el.classList.add("active");
    }
  });

  grid.appendChild(cell);
  cells.push(cell);
}
function getInput() {
  return cells.map(c => c.classList.contains("active") ? 1 : 0);
}

class Perceptron {
  constructor(size) {
    this.weights = Array(size).fill(0).map(() => Math.random() * 2 - 1);
    this.bias = Math.random() * 2 - 1;
    this.lr = 0.1;
  }

  predict(inputs) {
    let sum = this.bias;

    for (let i = 0; i < inputs.length; i++) {
      sum += inputs[i] * this.weights[i];
    }

    return sum >= 0 ? 1 : 0;
  }

  train(inputs, target) {
    const output = this.predict(inputs);
    const error = target - output;

  
    for (let i = 0; i < this.weights.length; i++) {
      this.weights[i] += this.lr * error * inputs[i];
    }

    this.bias += this.lr * error;
  }
}


const dataset = [
  { label: 0, input: [1,1,1,1,1,1,0,0,0,1,1,0,0,0,1,1,0,0,0,1,1,1,1,1,1] },
  { label: 1, input: [0,0,1,0,0,0,1,1,0,0,0,0,1,0,0,0,0,1,0,0,0,1,1,1,0] },
  { label: 2, input: [1,1,1,1,1,0,0,0,0,1,1,1,1,1,1,1,0,0,0,0,1,1,1,1,1] },
  { label: 3, input: [1,1,1,1,1,0,0,0,0,1,1,1,1,1,1,0,0,0,0,1,1,1,1,1,1] },
  { label: 4, input: [1,0,0,1,0,1,0,0,1,0,1,1,1,1,1,0,0,0,1,0,0,0,0,1,0] },
  { label: 5, input: [1,1,1,1,1,1,0,0,0,0,1,1,1,1,1,0,0,0,0,1,1,1,1,1,1] },
  { label: 6, input: [1,1,1,1,1,1,0,0,0,0,1,1,1,1,1,1,0,0,0,1,1,1,1,1,1] },
  { label: 7, input: [1,1,1,1,1,0,0,0,0,1,0,0,0,1,0,0,0,1,0,0,0,1,0,0,0] },
  { label: 8, input: [1,1,1,1,1,1,0,0,0,1,1,1,1,1,1,1,0,0,0,1,1,1,1,1,1] },
  { label: 9, input: [1,1,1,1,1,1,0,0,0,1,1,1,1,1,1,0,0,0,0,1,1,1,1,1,1] }
];

const perceptrons = Array(10).fill(0).map(() => new Perceptron(SIZE));

function treinar() {
  for (let epoch = 0; epoch < 1000; epoch++) {
    dataset.forEach(data => {
      perceptrons.forEach((p, i) => {
        const target = (data.label === i) ? 1 : 0;
        p.train(data.input, target);
      });
    });
  }

  console.log("Treinamento concluído!");
}

treinar();

function reconhecer() {
  const input = getInput();

  let melhor = -1;
  let maiorScore = -Infinity;

  perceptrons.forEach((p, i) => {
    let sum = p.bias;

    for (let j = 0; j < input.length; j++) {
      sum += input[j] * p.weights[j];
    }

    if (sum > maiorScore) {
      maiorScore = sum;
      melhor = i;
    }
  });

  document.getElementById("resultado").innerText =
   resultado.innerText = `🤖 Número identificado: ${melhor}`;
}


function limpar() {
  cells.forEach(c => c.classList.remove("active"));
  document.getElementById("resultado").innerText = "";
}