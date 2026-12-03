> 🔗 **Demonstração ao vivo:** https://thaynabdstec.com/calculadora-demo/

# Calculadora de Partidas Rankeadas 🎮

<!-- testes -->[![Testes](https://img.shields.io/badge/testes-4%20automatizados-2e7d32)](.github/workflows/testes.yml)<!-- /testes -->

Projeto em Python que calcula o saldo de vitórias e classifica o nível de um jogador com base na quantidade de vitórias.

## 🎯 Objetivo

Criar uma função que:
- Recebe a quantidade de **vitórias** e **derrotas** do jogador
- Calcula o **saldo** (vitórias - derrotas)
- Classifica o nível do jogador de acordo com a tabela abaixo
- Exibe a mensagem com o resultado

## 📊 Tabela de Classificação

| Vitórias          | Nível     |
|-------------------|-----------|
| Menor que 10      | Ferro     |
| 11 – 20           | Bronze    |
| 21 – 50           | Prata     |
| 51 – 80           | Ouro      |
| 81 – 90           | Diamante  |
| 91 – 100          | Lendário  |
| Maior ou igual 101| Imortal   |

## 🧠 Lógica Utilizada

- Variáveis
- Entrada de dados
- Funções com parâmetros e retorno
- Estruturas condicionais (`if`, `elif`, `else`)
- Exibição formatada

## 💻 Código

```python
def calcular_nivel(vitorias, derrotas):
    saldo = vitorias - derrotas
    
    if vitorias < 10:
        nivel = "Ferro"
    elif 11 <= vitorias <= 20:
        nivel = "Bronze"
    elif 21 <= vitorias <= 50:
        nivel = "Prata"
    elif 51 <= vitorias <= 80:
        nivel = "Ouro"
    elif 81 <= vitorias <= 90:
        nivel = "Diamante"
    elif 91 <= vitorias <= 100:
        nivel = "Lendário"
    else:
        nivel = "Imortal"
    
    return saldo, nivel

vitorias = int(input("Digite a quantidade de vitórias: "))
derrotas = int(input("Digite a quantidade de derrotas: "))

saldo, nivel = calcular_nivel(vitorias, derrotas)

print(f"O Herói tem de saldo de {saldo} está no nível de {nivel}")
```

## ▶️ Exemplo de Execução

```
Digite a quantidade de vitórias: 85
Digite a quantidade de derrotas: 20
O Herói tem de saldo de 65 está no nível de Diamante
```

## 📌 Como usar

1. Copie o código
2. Cole em um arquivo `.py`
3. Execute com Python 3

---

Projeto desenvolvido como parte do desafio da DIO.
