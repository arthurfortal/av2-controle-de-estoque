function dadosValidos(estoque, pedido) {
  const estoqueValido = Number.isInteger(estoque) && estoque >= 0;
  const pedidoValido = Number.isInteger(pedido) && pedido > 0;
  return estoqueValido && pedidoValido;
}
function podeAtenderPedido(estoque, pedido) {
  if (!dadosValidos(estoque, pedido)) {
    return "Quantidade inválida";
  }

  return pedido <= estoque;
}
function estoqueAposVenda(estoque, pedido) {
  if (!dadosValidos(estoque, pedido)) {
    return "Quantidade inválida";
  }

  if (pedido > estoque) {
    return "Estoque insuficiente";
  }
  const saldo = estoque - pedido;
  if (saldo < 2) {
    return "Estoque mínimo atingido";
  }
  return saldo;
}
let esperado;
let obtido;
esperado = "Quantidade inválida";
obtido = podeAtenderPedido("10", 4);
console.log('podeAtenderPedido("10", 4) | Esperado:', esperado, "| Obtido:", obtido);
if (obtido === esperado) {
  console.log("PASSOU");
} else {
  console.log("FALHOU");
}
esperado = false;
obtido = podeAtenderPedido(3, 4);
console.log("podeAtenderPedido(3, 4) | Esperado:", esperado, "| Obtido:", obtido);
if (obtido === esperado) {
  console.log("PASSOU");
} else {
  console.log("FALHOU");
}
esperado = "Estoque mínimo atingido";
obtido = estoqueAposVenda(5, 4);
console.log("estoqueAposVenda(5, 4) | Esperado:", esperado, "| Obtido:", obtido);
if (obtido === esperado) {
  console.log("PASSOU");
} else {
  console.log("FALHOU");
}
esperado = 2;
obtido = estoqueAposVenda(5, 3);
console.log("estoqueAposVenda(5, 3) | Esperado:", esperado, "| Obtido:", obtido);
if (obtido === esperado) {
  console.log("PASSOU");
} else {
  console.log("FALHOU");
}
esperado = true;
obtido = podeAtenderPedido(10, 4);
console.log("podeAtenderPedido(10, 4) | Esperado:", esperado, "| Obtido:", obtido);
if (obtido === esperado) {
  console.log("PASSOU");
} else {
  console.log("FALHOU");
}
esperado = "Estoque insuficiente";
obtido = estoqueAposVenda(3, 4);
console.log("estoqueAposVenda(3, 4) | Esperado:", esperado, "| Obtido:", obtido);
if (obtido === esperado) {
  console.log("PASSOU");
} else {
  console.log("FALHOU");
}
esperado = 3;
obtido = estoqueAposVenda(10, 7);
console.log("estoqueAposVenda(10, 7) | Esperado:", esperado, "| Obtido:", obtido);
if (obtido === esperado) {
  console.log("PASSOU");
} else {
  console.log("FALHOU");
}