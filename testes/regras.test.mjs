// Testes das regras da calculadora (node --test testes/).
import assert from "node:assert/strict";
import { createRequire } from "node:module";
import { test } from "node:test";

const { NIVEIS, nivelDe, lerInteiro, progresso, resumo } = createRequire(import.meta.url)("../demo/regras.js");

test("cada faixa da tabela cai no nível certo, inclusive as bordas", () => {
  const casos = [[0, "Ferro"], [9, "Ferro"], [10, "Bronze"], [20, "Bronze"], [21, "Prata"], [50, "Prata"], [51, "Ouro"],
    [80, "Ouro"], [81, "Diamante"], [90, "Diamante"], [91, "Lendário"], [100, "Lendário"], [101, "Imortal"], [5000, "Imortal"]];
  for (const [vitorias, nome] of casos) assert.equal(NIVEIS[nivelDe(vitorias)].nome, nome, `${vitorias} vitórias`);
});

test("saldo é vitórias menos derrotas e pode ser negativo", () => {
  assert.deepEqual(resumo(30, 12), { nivel: "Prata", saldo: 18, frase: "O herói tem saldo de 18 e está no nível Prata." });
  assert.equal(resumo(3, 10).saldo, -7);
});

test("barra mostra o progresso dentro do nível atual e quanto falta para o próximo", () => {
  assert.deepEqual(progresso(15), { indice: 1, proximo: "Prata", faltam: 6, pct: 55 });
  assert.deepEqual(progresso(0), { indice: 0, proximo: "Bronze", faltam: 10, pct: 10 });
  assert.equal(progresso(20).pct, 100);
  assert.deepEqual(progresso(150), { indice: 6, proximo: null, faltam: 0, pct: 100 });
});

test("só aceita inteiro maior ou igual a zero", () => {
  assert.deepEqual(lerInteiro(" 12 "), { valor: 12 });
  for (const ruim of ["", "-1", "2.5", "abc", "1e3", null]) assert.ok(lerInteiro(ruim).erro, String(ruim));
});
