const inputWrappers = document.querySelectorAll('.input-wrapper');

inputWrappers.forEach(wrapper => {
  const input = wrapper.querySelector('input');
  const caret = wrapper.querySelector('.caret');

  input.addEventListener("input", () => {
    input.value = input.value.replace(/[^0-9]/g, "").slice(0, 3);
  
    atualizarCaret(input, caret);
  });

  input.addEventListener('focus', () => {
    atualizarCaret(input, caret);
  });

  input.addEventListener('click', () => {
    atualizarCaret(input, caret);
  });

  // mover caret ao usar setas ← →
  input.addEventListener("keydown", (e) => {
    setTimeout(() => atualizarCaret(input, caret), 0);
  });

  // quando soltar tecla, atualiza caret
  input.addEventListener("keyup", () => atualizarCaret(input, caret));

  atualizarCaret(input, caret);
});

window.addEventListener('resize', () => {
  inputWrappers.forEach(wrapper => {
    const input = wrapper.querySelector('input');
    const caret = wrapper.querySelector('.caret');
    
    atualizarCaret(input, caret);
  });
  
});

function atualizarCaret(input, caret) {
  const valor = input.value;
  
  const canvas = document.createElement("canvas");
  const ctx = canvas.getContext("2d");
  
  const inputStyles = window.getComputedStyle(input);
  ctx.font = inputStyles.font;

  const textWidth = ctx.measureText(valor).width;
  
  const inputWidth = input.offsetWidth;

  const textStartPosition = (inputWidth - textWidth) / 2;

  const pos = input.selectionStart;

  const textoAteCaret = valor.substring(0, pos);

  const larguraTextoAteCaret = ctx.measureText(textoAteCaret).width;

  let caretPosition = textStartPosition + larguraTextoAteCaret;

  if (valor === "") {
    caretPosition = inputWidth / 2;
  }

  caret.style.left = caretPosition + "px";
}

function iniciarSorteio() {
  const quantity = document.getElementById('quantity').value;
  const from = document.getElementById('from').value;
  const to = document.getElementById('to').value;
  const noRepeat = document.getElementById('noRepeat').checked;
            
  if (!quantity || !from || !to) {
    alert('Por favor, preencha todos os campos!');
    return;
  }
            
  const qtd = parseInt(quantity);
  const min = parseInt(from);
  const max = parseInt(to);
            
  if (min >= max) {
    alert('O valor "De" deve ser menor que "Até"!');
    return;
  }
            
  if (noRepeat && qtd > (max - min + 1)) {
    alert('Quantidade maior que o intervalo disponível!');
    return;
  }

  const result = document.getElementById('result');
  if (qtd >= 13) {
    result.classList.add('margin');
  } else {
    result.classList.remove('margin');
  }

  const numeros = [];
  const disponiveis = [];
            
  for (let i = min; i <= max; i++) {
    disponiveis.push(i);
  }
            
  for (let i = 0; i < qtd; i++) {
    if (noRepeat) {
        const index = Math.floor(Math.random() * disponiveis.length);
        numeros.push(disponiveis[index]);
        disponiveis.splice(index, 1);
    } else {
        const num = Math.floor(Math.random() * (max - min + 1)) + min;
        numeros.push(num);
    }
  }

  document.getElementById('form-section').style.display = 'none';
  document.getElementById('result').classList.add('show');

  const subtitle = getOrdinal(qtd) + (qtd === 1 ? ' RESULTADO' : ' RESULTADOS');
  document.getElementById('result-subtitle').textContent = subtitle;

  animarNumeros(numeros);
}

window.iniciarSorteio = iniciarSorteio;

function getOrdinal(num) {
  if (num === 1) return '1°';
  if (num === 2) return '2°';
  if (num === 3) return '3°';
  return num + '°';
}

function animarNumeros(numeros) {
  const container = document.getElementById('numbers-container');
  const botaoNovamente = document.querySelector('.sortear-novamente');
  container.innerHTML = '';

  botaoNovamente.style.display = 'none';
            
  numeros.forEach((numero, index) => {
    setTimeout(() => {
      const wrapper = document.createElement('div');
      wrapper.className = 'number-wrapper';
                    
      const square = document.createElement('div');
      square.className = 'number-square';
                    
      const value = document.createElement('div');
      value.className = 'number-value';
      value.textContent = numero;
                    
      wrapper.appendChild(square);
      wrapper.appendChild(value);
      container.appendChild(wrapper);

      if (index === numeros.length - 1) {
          setTimeout(() => {
            botaoNovamente.style.display = 'flex';
          }, 2800);
      }
    }, index * 3000); 
  });
}

function sortearNovamente() {
  document.getElementById('form-section').style.display = 'block';
  document.getElementById('result').classList.remove('show');
  document.getElementById('numbers-container').innerHTML = '';
}