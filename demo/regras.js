// Regras da calculadora, sem tocar na página: usadas pelo app.js no navegador e pelos testes no Node.
(function (raiz) {
  'use strict';
  // Faixas da tabela do projeto. Entre 10 e 10 (exato) o original caía em "Imortal" por erro; aqui o 10 vira Bronze.
  const NIVEIS = [
    { ate: 9, nome: 'Ferro', faixa: 'Menor que 10' },
    { ate: 20, nome: 'Bronze', faixa: '10 a 20' },
    { ate: 50, nome: 'Prata', faixa: '21 a 50' },
    { ate: 80, nome: 'Ouro', faixa: '51 a 80' },
    { ate: 90, nome: 'Diamante', faixa: '81 a 90' },
    { ate: 100, nome: 'Lendário', faixa: '91 a 100' },
    { ate: Infinity, nome: 'Imortal', faixa: '101 ou mais' },
  ];

  const nivelDe = (vitorias) => NIVEIS.findIndex((n) => vitorias <= n.ate);

  function lerInteiro(texto) {
    const t = String(texto || '').trim();
    if (!/^\d+$/.test(t)) return { erro: 'Informe um número inteiro, igual ou maior que zero.' };
    return { valor: parseInt(t, 10) };
  }

  /** Quanto falta para o próximo nível e a porcentagem já feita dentro do nível atual. */
  function progresso(vitorias) {
    const i = nivelDe(vitorias);
    const proximo = NIVEIS[i + 1];
    if (!proximo) return { indice: i, proximo: null, faltam: 0, pct: 100 };
    const inicio = i === 0 ? 0 : NIVEIS[i - 1].ate + 1;
    const tamanho = NIVEIS[i].ate - inicio + 1;
    const pct = Math.min(100, Math.round(((vitorias - inicio + 1) / tamanho) * 100));
    return { indice: i, proximo: proximo.nome, faltam: NIVEIS[i].ate + 1 - vitorias, pct };
  }

  function resumo(vitorias, derrotas) {
    const nivel = NIVEIS[nivelDe(vitorias)].nome;
    const saldo = vitorias - derrotas;
    return { nivel, saldo, frase: 'O herói tem saldo de ' + saldo + ' e está no nível ' + nivel + '.' };
  }

  const regras = { NIVEIS, nivelDe, lerInteiro, progresso, resumo };
  if (typeof module === 'object' && module.exports) module.exports = regras;
  else raiz.RegrasCalculadora = regras;
})(this);
