ETAPA 1:
A primeira execução ficou silenciosa porque o bloco catch (erro) estava vazio.
Na chamada com "5", o typeof valor retornou "string" e ocorreu TypeError: valor.toFixed is not a function ao tentar chamar .toFixed(0) em um texto, sendo capturado pelo catch. Já na chamada com 5, o typeof valor retornou "number" e a função executou sem erro, retornando "5".

ETAPA 2:
Saida do terminal apos rodar o primeiro codigo do estoque.
podeAtenderPedido(10, 4) -> true
podeAtenderPedido(3, 4) -> false
podeAtenderPedido("10", 4) -> "Quantidade inválida"
estoqueAposVenda(10, 4) -> 6
estoqueAposVenda(3, 4) -> "Estoque insuficiente"
estoqueAposVenda(5, 4) -> 1

ETAPA 3:
O que mudou: a validação de estoque e pedido passou a ficar centralizada na função auxiliar dadosValidos(estoque, pedido), evitando repetir as mesmas condições em podeAtenderPedido e estoqueAposVenda.
Os seis testes continuaram a devolver exatamente os mesmos resultados (true, false, "Quantidade inválida", 6, "Estoque insuficiente" e 1).

ETAPA 4:
rodei o teste antes de alterar estoqueAposVenda e obtive 1 para (5, 4), 2 para (5, 3) e "Estoque insuficiente" para (3, 4). Depois de aplicar a regra do estoque mínimo de 2 unidades, (5, 4) passou a retornar "Estoque mínimo atingido" (pois sobraria 1 unidade), enquanto (5, 3) continuou retornando 2 e (3, 4) continuou retornando "Estoque insuficiente".

ETAPA 5:
Montei os testes comparando esperado e obtido com `if` e `console.log` para cobrir entrada inválida, pedido maior que o estoque, saldo de 1 unidade, saldo de 2 unidades e casos válidos.
