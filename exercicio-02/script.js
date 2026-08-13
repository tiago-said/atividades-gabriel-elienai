// Arquivo de apoio. O envio real dos dados será estudado em exercícios posteriores.
const formulario = document.querySelector('form');
formulario?.addEventListener('submit', (event) => {
  event.preventDefault();
  console.info('Formulário válido e pronto para integração futura.');
});
console.info('Exercício 02 carregado.');
