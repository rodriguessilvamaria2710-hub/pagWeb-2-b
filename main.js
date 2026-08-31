/* 
==================================================
1. VARIÁVEIS DE ESTADO
Controlam o tamanho base do layout, espelhando 
o que foi configurado inicialmente no CSS.
================================================== 
*/
let escalaAtual = 1;

/* 
==================================================
2. FUNÇÃO: alterarTamanho
Acionada pelos botões A+ (direcao = 1) e A- (direcao = -1).
Aumenta/diminui a fonte e o cartão de forma proporcional.
================================================== 
*/
function alterarTamanho(direcao) {
  
  escalaAtual += direcao * 0.1;
  escalaAtual = Math.min(1.5, Math.max(0.8, escalaAtual));
  document.documentElement.style.setProperty('--escala-cartao', escalaAtual);
}

/* 
==================================================
3. FUNÇÃO: mudarTema
Acionada pelos botões do painel de cores. Substitui as 
cores padrão pelas paletas acessíveis configuradas no CSS.
================================================== 
*/
function mudarTema(nomeDoTema) {
  const temasMapeados = {
    padrao: '',
    protanopia: 'protanopia',
    deuteranopia: 'deuteranopia',
    tritanopia: 'tritanopia',
    monocromacia: 'monocromatico',
    monocromatico: 'monocromatico'
  };

  // Reseta a classe do body para evitar conflitos (ex: não sobrepor dois filtros ao mesmo tempo)
  document.body.className = '';

  const temaAplicado = temasMapeados[nomeDoTema] || '';

  // Se o usuário clicou em algo diferente de "Padrão", aplica a classe correspondente
  if (temaAplicado) {
    document.body.classList.add(temaAplicado);
  }
}