# Hospedin — Calculadora de Tarifário

Simulador de reservas com base nas regras de tarifário da Hospedin.

## Como rodar
```bash
npm install
npm run dev
```

Acesse `http://localhost:5173`.

## Regras implementadas

- Suíte Jardim: R$ 300/noite, mínimo 2 noites, taxa de limpeza R$ 80, máximo 2 adultos
- Chalé Família: R$ 450/noite, mínimo 2 noites, taxa de limpeza R$ 100, máximo 4 adultos
- Fins de semana (sábado e domingo) acrescenta 20% na diária
- Estadias acima de 7 noites recebem 10% de desconto no total
- Adultos acima da capacidade da acomodação geram taxa de R$ 50 por adulto adicional por noite

## Decisões técnicas

**Sem bibliotecas de data.** A manipulação de datas foi feita com JS nativo. O cálculo de fins de semana itera dia a dia pelo período, excluindo o checkout — que representa a saída, não uma noite dormida.

**Dados mockados como constante.** As acomodações ficam em `src/data/accommodations.js` como array de objetos. Dado estático não é estado — não entra em `useState` nem em Context.

**Cálculo isolado.** A função `calculateTarifario` e suas auxiliares ficam em `src/helpers`, separadas da UI. Erros de validação são lançados via `throw` e tratados no componente, mantendo os helpers sem dependência de UI.

**Componentização simples.** `Select`, `Input` e `Datepicker` são componentes controlados que recebem `value` e `handleChange`. O estado do formulário é gerenciado pelo hook `useReservation`.