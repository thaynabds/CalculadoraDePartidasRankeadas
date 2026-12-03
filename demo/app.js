(() => {
  'use strict';
  const CHAVE = 'calculadora-partidas-v1';
  const { NIVEIS, nivelDe, lerInteiro, progresso, resumo } = window.RegrasCalculadora;

  function carregar() {
    try { return JSON.parse(localStorage.getItem(CHAVE)) || []; } catch (e) { return []; }
  }
  function salvar(lista) {
    try { localStorage.setItem(CHAVE, JSON.stringify(lista.slice(0, 20))); } catch (e) { /* sem persistência */ }
  }

  function desenharTabela(indiceAtual) {
    const corpo = document.querySelector('#tabela tbody');
    corpo.replaceChildren();
    NIVEIS.forEach((n, i) => {
      const tr = document.createElement('tr');
      if (i === indiceAtual) tr.className = 'atual';
      const a = document.createElement('td'); a.textContent = n.faixa;
      const b = document.createElement('td'); b.textContent = n.nome;
      tr.append(a, b); corpo.append(tr);
    });
  }

  function mostrarResultado(v, d) {
    const r = resumo(v, d);
    const p = progresso(v);
    document.getElementById('resultado').hidden = false;
    document.getElementById('nivel').textContent = 'Nível: ' + r.nivel;
    document.getElementById('frase').textContent = r.frase;
    document.getElementById('proximo').textContent = p.proximo
      ? 'Faltam ' + p.faltam + ' vitórias para ' + p.proximo + '.'
      : 'Nível máximo da tabela.';
    document.getElementById('barra-preenchida').style.width = p.pct + '%';
    desenharTabela(p.indice);
  }

  function desenharHistorico() {
    const lista = document.getElementById('historico');
    const itens = carregar();
    lista.replaceChildren();
    document.getElementById('sem-historico').hidden = itens.length > 0;
    for (const h of itens) {
      const li = document.createElement('li');
      const forte = document.createElement('strong'); forte.textContent = h.nivel;
      li.append(h.vitorias + ' vitórias · ' + h.derrotas + ' derrotas · saldo ' + h.saldo + ' · ', forte);
      lista.append(li);
    }
  }

  document.getElementById('form-calc').addEventListener('submit', (e) => {
    e.preventDefault();
    const f = new FormData(e.target);
    const v = lerInteiro(f.get('vitorias'));
    const d = lerInteiro(f.get('derrotas'));
    const msg = document.getElementById('msg');
    if (v.erro || d.erro) { msg.textContent = (v.erro ? 'Vitórias: ' + v.erro : '') + (d.erro ? ' Derrotas: ' + d.erro : ''); msg.className = 'demo-msg erro'; return; }
    msg.textContent = ''; msg.className = 'demo-msg';
    mostrarResultado(v.valor, d.valor);
    const r = resumo(v.valor, d.valor);
    salvar([{ vitorias: v.valor, derrotas: d.valor, saldo: r.saldo, nivel: r.nivel }, ...carregar()]);
    desenharHistorico();
  });

  document.getElementById('limpar').addEventListener('click', () => { salvar([]); desenharHistorico(); });

  desenharTabela(-1);
  desenharHistorico();
})();
