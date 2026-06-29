const selectProduto = document.getElementById('produto');
const inputQtd = document.getElementById('quantidade');
const btnCalcular = document.getElementById('btn-calcular');
const btnLimpar = document.getElementById('btn-limpar');
const msgErro = document.getElementById('mensagem-erro');
const resultado = document.getElementById('resultado');

const nomes = {
  'hamburguer': 'Hambúrguer',
  'cachorro-quente': 'Cachorro-quente',
  'batata-frita': 'Batata frita',
  'refrigerante': 'Refrigerante',
};

function moedaBR(valor) {
  return valor.toLocaleString('pt-BR', {
    style: 'currency',
    currency: 'BRL',
  });
}

function mostrarErro(msg) {
  msgErro.textContent = msg;
  msgErro.classList.add('visivel');
  resultado.classList.remove('visivel');
}

function limparErro() {
  msgErro.textContent = '';
  msgErro.classList.remove('visivel');
}

btnCalcular.addEventListener('click', () => {
  limparErro();

  const opcao = selectProduto.options[selectProduto.selectedIndex];
  const valor = selectProduto.value;
  const qtd = parseInt(inputQtd.value, 10);

  if (!valor) {
    mostrarErro('Selecione um produto antes de calcular.');
    return;
  }

  if (!inputQtd.value.trim()) {
    mostrarErro('Informe a quantidade desejada.');
    return;
  }

  if (isNaN(qtd) || qtd < 1) {
    mostrarErro('A quantidade deve ser pelo menos 1.');
    return;
  }

  const preco = parseFloat(opcao.dataset.preco);
  const total = preco * qtd;

  document.getElementById('res-produto').textContent = nomes[valor];
  document.getElementById('res-quantidade').textContent = qtd;
  document.getElementById('res-preco').textContent = moedaBR(preco);
  document.getElementById('res-total').textContent = moedaBR(total);

  resultado.classList.add('visivel');
  resultado.scrollIntoView({ behavior: 'smooth', block: 'nearest' });
});

btnLimpar.addEventListener('click', () => {
  selectProduto.selectedIndex = 0;
  inputQtd.value = '';
  limparErro();
  resultado.classList.remove('visivel');
});