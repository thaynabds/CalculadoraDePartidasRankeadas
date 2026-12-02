(() => {
  'use strict';
  const CHAVE = 'calculadora-partidas-v1';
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

  const nivelDe = (v) => NIVEIS.findIndex((n) => v <= n.ate);

  function lerInteiro(texto) {
    const t = String(texto || '').trim();
    if (!/^\d+$/.test(t)) return { erro: 'Informe um número inteiro, igual ou maior que zero.' };
    return { valor: parseInt(t, 10) };
  }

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
    const saldo = v - d;
    const i = nivelDe(v);
    const nivel = NIVEIS[i];
    document.getElementById('resultado').hidden = false;
    document.getElementById('nivel').textContent = 'Nível: ' + nivel.nome;
    document.getElementById('frase').textContent = 'O herói tem saldo de ' + saldo + ' e está no nível ' + nivel.nome + '.';
    const barra = document.getElementById('barra-preenchida');
    const proximo = NIVEIS[i + 1];
    if (proximo) {
      const inicio = i === 0 ? 0 : NIVEIS[i - 1].ate + 1;
      const tamanho = proximo.ate - inicio + 1;
      const pct = Math.min(100, Math.round(((v - inicio + 1) / tamanho) * 100));
      document.getElementById('proximo').textContent = 'Faltam ' + (NIVEIS[i].ate + 1 - v) + ' vitórias para ' + proximo.nome + '.';
      barra.style.width = pct + '%';
    } else {
      document.getElementById('proximo').textContent = 'Nível máximo da tabela.';
      barra.style.width = '100%';
    }
    desenharTabela(i);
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
    const nivel = NIVEIS[nivelDe(v.valor)].nome;
    salvar([{ vitorias: v.valor, derrotas: d.valor, saldo: v.valor - d.valor, nivel }, ...carregar()]);
    desenharHistorico();
  });

  document.getElementById('limpar').addEventListener('click', () => { salvar([]); desenharHistorico(); });

  desenharTabela(-1);
  desenharHistorico();
})();
