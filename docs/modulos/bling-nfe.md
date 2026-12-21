---
title: "Bling NF-e"
description: "Geração da NF-e de saída no Bling a partir do pedido Magento"
---

# Bling NF-e

Geração da NF-e de saída no Bling a partir do pedido Magento. A operação gera a nota no admin. O Magento guarda o número, muda o status do pedido e, pelo cron, traz a chave de acesso e o link da DANFE.

O checkout da loja permanece igual. O cliente recebe o comentário do pedido com o número da nota e, depois da sincronização, com a chave de acesso. A autorização OAuth e o token ficam no módulo [Bling](/modulos/bling). O rastreio do frete e a fatura automática entram com [Bling Carrier](/modulos/bling-carrier).

A geração de NF-e de saída vem desligada. Com o módulo instalado e desligado, o pedido segue o fluxo padrão do Magento.

- Pacote Composer: `eloom/module-bling-nfe`
- Módulo Magento: `Eloom_BlingNfe`
- Sequence: `Eloom_Bling`, `Eloom_Telemetry`
- Licença: `OSL-3.0`, `AFL-3.0`

O pacote depende de [Bling](/modulos/bling) e [Telemetry](/modulos/telemetry).

## Para o lojista

Esta seção é para quem opera a loja. Instalação, cron, payload e tabelas estão nas seções técnicas abaixo.

### O que o módulo faz

No admin, a operação gera a NF-e de saída do pedido no Bling. O Magento guarda o número da nota e muda o status do pedido conforme o mapeamento. Quando o Bling autoriza a nota, o cron grava a chave de acesso e o link da DANFE e avisa o cliente no histórico do pedido.

O acompanhamento da sincronização no Grafana está em [Telemetry](/modulos/telemetry) e no [Dashboard Loja Virtual](/modulos/telemetry/grafana). Sem o collector, a geração e a sincronização seguem iguais.

### O que o cliente vê

A geração da nota fica no admin. Depois da geração, o histórico do pedido registra `Nota Fiscal Eletrônica {número} gerada` e o Magento notifica o cliente. Quando o cron encontra a chave, entra o comentário configurado, no padrão `Número da nota fiscal: {número} | Chave de acesso da nota fiscal: {chave}`, também com notificação.

### O que o lojista faz no admin

Em **Lojas > Configuração > Eloom > Bling** (no admin em inglês: **Stores > Configuration > Eloom > Bling**), depois de autorizar o módulo base:

1. Ligue **Habilitado** em **NF-e - Saída**.
2. Ajuste o **Comentário da NF-e**, se o texto padrão não servir.
3. Cadastre o **Mapeamento de status de pedido**: status inicial, natureza da operação e status final.
4. Cadastre o **Mapeamento de Frete - Loja > Bling**: método de frete, transportadora e serviço.
5. Preencha o grupo **NF-e** em cada produto vendido.

No pedido, com a NF-e de saída ligada, aparece o botão **Gerar NF-e**. A aba **Bling NF-e** mostra o número, a chave de acesso e o rastreador de frete.

### Cadastro do produto

No produto, grupo **NF-e**:

| Atributo | Obrigatório | Uso na NF-e |
| --- | --- | --- |
| NCM | Sim | Classificação fiscal do item. |
| Unidade de Medida | Sim | `UN`, `CX` ou `PC`. |
| Tipo do Item | Sim | Produto (`P`) ou Serviço (`S`). |
| Origem | Sim | Código de origem da mercadoria, de `0` a `8`. |
| CEST | Não | Enviado quando estiver preenchido. |
| Gtin | Não | Cadastro disponível no produto. O envio atual da nota usa NCM, unidade, tipo, origem e CEST. |

Sem NCM, unidade, tipo ou origem no formato esperado, a geração da nota é recusada.

### O que impede a geração

- NF-e de saída desligada na loja
- Status do pedido fora do mapeamento
- Pedido sem CPF/CNPJ, nome ou endereço
- Endereço sem logradouro ou município
- Produto com atributos fiscais incompletos
- Método de frete sem mapeamento, quando o pedido tem entrega
- Pedido sem item visível e sem valor de embalagem especial
- Falha na API do Bling (token, permissão ou dados recusados)

A mensagem de erro aparece no admin. O detalhe técnico vai para o log do Magento.

### O que a loja precisa ter

- Magento Open Source ou Adobe Commerce 2.4.9
- PHP 8.4
- Módulo [Bling](/modulos/bling) instalado e autorizado no Bling (OAuth 2.0)
- Cron do Magento ativo
- Produtos com os atributos fiscais do grupo **NF-e**
- CPF ou CNPJ no pedido
- Status do pedido e método de frete mapeados na configuração

Sem o cron, a nota é gerada no Bling e a chave de acesso fica pendente no Magento.

## Requisitos

| Componente | Versão |
| --- | --- |
| PHP | `~8.4` |
| magento/framework | `103.0.*` |
| Magento Open Source / Adobe Commerce | 2.4.9 (`magento/framework` `103.0.*`) |
| eloom/module-bling | `dev-main` |
| eloom/module-telemetry | `dev-main` |

O `composer.json` do pacote é a referência de compatibilidade. `Eloom_BlingNfe` declara sequence com `Eloom_Bling` e `Eloom_Telemetry`.

O SDK PHP do Bling entra pelo módulo base (`eloom/sdk-bling-php`). Este módulo usa o token da loja nas chamadas de NF-e. Client ID, Client Secret e tokens ficam em [Bling](/modulos/bling).

Também são necessários o cron do Magento e a autorização OAuth já concluída.

## Instalação

Instale as dependências elOOm, o pacote NF-e e atualize o Magento:

```bash
composer require eloom/module-bling eloom/module-telemetry eloom/module-bling-nfe
bin/magento module:enable Eloom_Bling Eloom_Telemetry Eloom_BlingNfe
bin/magento setup:upgrade
bin/magento cache:flush
```

Em produção, compile o código e publique os arquivos estáticos:

```bash
bin/magento setup:di:compile
bin/magento setup:static-content:deploy
bin/magento cache:flush
```

O guia comum está em [Instalação](/guia/instalacao). Teste o módulo em homologação antes de produção.

Enquanto o pacote não estiver no repositório privado, aponte um repositório `path` no `composer.json` da loja:

```json
{
  "repositories": [
    {
      "type": "path",
      "url": "/caminho/para/module-bling-nfe-source"
    }
  ]
}
```

O `setup:upgrade` cria a tabela `eloom_blingnfe_nfe` e os atributos de produto do grupo **NF-e**.

O cron do Magento precisa estar ativo. Sem ele, a chave de acesso e o link da DANFE não voltam para o pedido.

Autorize o Bling em **Lojas > Configuração > Eloom > Bling** antes de gerar a primeira nota. Não grave token, secret ou payload fiscal em log, ticket ou exemplo.

## Configuração

Caminho: **Lojas > Configuração > Eloom > Bling**. As seções de NF-e aceitam escopo de loja.

A autorização OAuth fica no grupo **Autorização** do módulo base. Os grupos abaixo entram com este pacote.

### NF-e - Saída

No admin em inglês: **NF-e - Outbound**.

| Campo | Uso |
| --- | --- |
| Habilitado | Liga a geração de NF-e de saída nesta loja. No admin em inglês: **Enabled**. Padrão: Não. |
| Comentário da NF-e | Texto gravado no pedido quando a chave chega. Padrão: `NF-e Number: %s \| NF-e Access Key: %s`. No admin em português o padrão traduzido é `Número da nota fiscal: %s \| Chave de acesso da nota fiscal: %s`. O primeiro `%s` é o número da nota; o segundo é a chave. |
| Mapeamento de status de pedido | Status inicial, natureza da operação e status final. Só pedidos no status inicial podem gerar NF-e. Depois da geração, o pedido vai para o status final. |

Cada linha do mapeamento tem:

| Coluna | Uso |
| --- | --- |
| Status inicial | Status em que o pedido pode gerar a NF-e. |
| Natureza da operação | Identificador pedido no formulário. O envio atual da nota ainda não inclui esse campo. |
| Status final | Status aplicado ao pedido depois da geração. |

### NF-e - Frete

No admin em inglês: **NF-e - Shipping**.

| Campo | Uso |
| --- | --- |
| Mapeamento de Frete - Loja > Bling | Método de frete Magento, nome da transportadora e serviço no Bling. Pedido com endereço de entrega exige esse mapeamento. |

Cada linha do mapeamento tem:

| Coluna | Uso |
| --- | --- |
| Método de frete | Método do pedido no Magento. |
| Transportadora | Nome enviado ao Bling. |
| Serviço | Serviço do volume enviado ao Bling. |

Caminhos gravados:

| Caminho | Padrão | Função |
| --- | --- | --- |
| `eloom_bling/nfe_ar/active` | `0` | Habilita a geração de NF-e de saída. |
| `eloom_bling/nfe_ar/comment` | `NF-e Number: %s \| NF-e Access Key: %s` | Comentário após a sincronização da chave. |
| `eloom_bling/nfe_ar/order_status` | vazio | Mapeamento serializado: `initial`, `operation`, `final`. |
| `eloom_bling/nfe_shipping/to_bling` | vazio | Mapeamento serializado: `method`, `carrier`, `service`. |

ACL da configuração: `Eloom_BlingNfe::config`, filha de `Eloom_Bling::config`. A seção Bling usa `Eloom_Bling::config`.

## Cadastro fiscal do produto

Os atributos são globais e entram no grupo **NF-e** do produto. Aplicam-se a simple, bundle, grouped, configurable e downloadable.

| Código | Rótulo | Tipo | Opções |
| --- | --- | --- | --- |
| `nfe_ncm` | NCM | texto | Livre. |
| `nfe_um` | Unidade de Medida | seleção | `Unidade \| UN`, `Caixa \| CX`, `Pacote \| PC`. |
| `nfe_item_type` | Tipo do Item | seleção | `Produto \| P`, `Serviço \| S`. |
| `nfe_product_source` | Origem | seleção | Códigos `0` a `8` da origem da mercadoria. |
| `nfe_cest` | CEST | texto | Opcional. |
| `nfe_gtin` | Gtin | texto | Opcional. |

Unidade, tipo e origem saem do texto do atributo: `Unidade | UN` vira `UN`, `Produto | P` vira `P`, `0 - Nacional...` vira `0`.

Origem disponível no cadastro:

| Código | Texto |
| --- | --- |
| `0` | Nacional, exceto as indicadas nos códigos 3, 4, 5 e 8 |
| `1` | Estrangeira - Importação direta, exceto a indicada no código 6 |
| `2` | Estrangeira - Adquirida no mercado interno, exceto a indicada no código 7 |
| `3` | Nacional, mercadoria ou bem com Conteúdo de Importação superior a 40% e inferior ou igual a 70% |
| `4` | Nacional, cuja produção tenha sido feita em conformidade com os processos produtivos básicos de que tratam as legislações citadas nos Ajustes |
| `5` | Nacional, mercadoria ou bem com Conteúdo de Importação inferior ou igual a 40% |
| `6` | Estrangeira - Importação direta, sem similar nacional, constante em lista da CAMEX |
| `7` | Estrangeira - Adquirida no mercado interno, sem similar nacional, constante em lista da CAMEX |
| `8` | Nacional, mercadoria ou bem com Conteúdo de Importação superior a 70% |

## Uso no admin

1. Abra o pedido. Com a NF-e de saída habilitada, aparece o botão **Gerar NF-e**.
2. Confirme a geração. O Magento envia o pedido ao Bling.
3. Em caso de sucesso, o pedido muda para o status final mapeado e o histórico registra `Nota Fiscal Eletrônica {número} gerada`.
4. Na aba **Bling NF-e** do pedido aparecem o número, a chave de acesso e o rastreador de frete.

Na grade de pedidos existe a ação em massa **Gerar NF-e**, limitada a 10 pedidos por vez. O estado atual dessa ação está em [Limitações](#limitacoes).

Quando o cron encontra a chave, o comentário configurado entra no histórico e o cliente é notificado.

## O que acontece no pedido

### Geração

1. O plugin `Eloom\BlingNfe\Plugin\NfeGenerate` adiciona o botão na visualização do pedido quando `nfe_ar/active` está ligado.
2. O controller `eloom_blingnfe/nfe/index` exige o módulo ativo e chama `CreateNFeDataBuilder::build()`.
3. `NfeService::create()` lê o access token da loja em `Eloom\Bling\Helper\Data` e chama `NotasFiscaisEletrnicasApi::nfePost()` no SDK.
4. Em sucesso, o controller dispara `eloom_blingnfe_admin_sales_order_nfe_save`.
5. O observer `NFeSave` grava ou atualiza a linha em `eloom_blingnfe_nfe` (`order_id`, `bling_id`, `bling_number`, `created_at`) e altera o status do pedido para o `final` do mapeamento, com o comentário `NF-e %1 generated` e notificação ao cliente.

A ação em massa (`eloom_blingnfe/nfe/massGenerate`) percorre até 10 pedidos selecionados, com intervalo de 500 ms entre as chamadas ao Bling.

### Payload

`CreateNFeDataBuilder` monta um `NfcePostRequest`:

| Campo | Origem |
| --- | --- |
| Tipo | Saída (`TIPO_NUMBER_1`) |
| Número | `increment_id` do pedido |
| Data da operação | Agora em `America/Sao_Paulo` |
| Contato | Nome, CPF/CNPJ, telefone, e-mail e endereço de cobrança (ou de entrega, se não houver cobrança) |
| Itens | Itens visíveis do pedido: SKU, nome, quantidade, preço base com imposto, unidade, tipo, NCM, origem e CEST quando houver |
| Embalagem | Item `GIFTWRAP` / `Embalagem especial` quando o pedido tem valor de gift wrap |
| Desconto | Valor absoluto de desconto base do pedido, mais descontos PayU e Pagar.me quando existirem |
| Despesas | Juros base PayU e Pagar.me, quando existirem |
| Transporte | Frete base, transportadora e serviço mapeados, etiqueta com o endereço de entrega. `fretePorConta` = `0` |

Documento: pedido de visitante usa o `vat_id` da cobrança; pedido de cliente usa `customer_taxvat` ou o `vat_id`. O tipo de pessoa é `F` para 11 caracteres e `J` nos demais casos. Contribuinte enviado: `9`.

Endereço: as quatro linhas de `street` viram logradouro, número, complemento e bairro. Número, complemento e bairro vazios no contato saem como `NI`. Logradouro e município são obrigatórios.

### Validações

A geração falha quando:

- o status do pedido não está no mapeamento (`Order %1 - Status not allowed to generate NF-e AR.`)
- falta endereço de cobrança e de entrega
- falta CPF/CNPJ
- falta nome do cliente
- o endereço está sem logradouro ou município
- o produto não tem NCM, unidade, tipo ou origem no formato esperado
- o pedido tem entrega e o método de frete não está mapeado
- não há item visível e não há gift wrap

Erros da API viram `LocalizedException` com a mensagem tratada por `Eloom\Bling\Helper\BlingApiError`.

### Sincronização

O job `eloom_blingnfe_syncronize_nfe` (`Eloom\BlingNfe\Cron\NfeSyncronize`) roda em `5 */3 * * *` (minuto 5, a cada 3 horas).

1. Busca NF-e com `access_key` nula e `created_at` nas últimas 24 horas.
2. Para cada nota, carrega o pedido e consulta `nfeIdNotaFiscalGet` com o `bling_id`.
3. Sem chave de acesso, a nota permanece pendente.
4. Com chave, grava `access_key` e `danfe_url`, aplica o comentário configurado no pedido e notifica o cliente.
5. Espera 500 ms entre as consultas.

Notas com mais de 24 horas e ainda sem chave saem dessa busca.

### Fatura automática

O observer `InvoiceCreate` escuta `eloom_blingnfe_admin_invoice_create`. Ele cria a fatura Magento com captura online, envia o e-mail da fatura e registra o comentário no pedido.

A geração da NF-e dispara `eloom_blingnfe_admin_sales_order_nfe_save`. O evento de fatura é disparado pelo [Bling Carrier](/modulos/bling-carrier) quando cria o envio e o pedido ainda pode ser faturado.

## Cron

| Job | Função | Agenda |
| --- | --- | --- |
| `eloom_blingnfe_syncronize_nfe` | Consulta no Bling as NF-e ainda sem chave, grava chave e DANFE e comenta o pedido. | `5 */3 * * *` |

O job usa o grupo padrão do cron do Magento. Sem cron ativo, a chave e o link da DANFE ficam pendentes.

## Persistência

Tabela `eloom_blingnfe_nfe`:

| Coluna | Conteúdo |
| --- | --- |
| `nfe_id` | Identificador interno |
| `order_id` | ID do pedido Magento |
| `bling_id` | ID da NF-e no Bling |
| `bling_number` | Número da NF-e |
| `access_key` | Chave de acesso, preenchida pelo cron |
| `danfe_url` | Link da DANFE, preenchido pelo cron |
| `tracking_number` | Código de rastreio |
| `created_at` | Data de gravação no Magento |

Contratos:

- `Eloom\BlingNfe\Api\NfeRepositoryInterface`: `save`, `get`, `getList`, `delete`, `deleteById`
- `Eloom\BlingNfe\Api\Data\NfeInterface`: campos da tabela
- `Eloom\BlingNfe\Api\NfeSearchResultsInterface`: resultado de `getList`

A aba **Bling NF-e** usa o data source `eloom_blingnfe_nfe_grid_data_source` e mostra número, chave e rastreio.

## Telemetria

O cron registra métricas em `Eloom\Telemetry\Api\MetricsInterface`:

| Métrica | Unidade | Atributos |
| --- | --- | --- |
| `eloom.blingnfe.cron.run` | `{run}` | `cron=synchronize_nfe`, `result` (`completed` ou `failed`) |
| `eloom.blingnfe.nfe.sync` | `{nfe}` | `result` (`success`, `pending` ou `failure`) |

No Grafana, o painel **Bling NF-e** do dashboard **Loja Virtual** mostra sucesso, falha e notas ainda sem chave. Consultas: [Dashboard Loja Virtual](/modulos/telemetry/grafana).

Sem o collector do Telemetry, a geração e a sincronização seguem iguais.

## Limitações

- A ação em massa **Gerar NF-e** da grade referencia `Eloom\BlingNfe\Response\CreateNFeHandler`. Essa classe está ausente neste repositório, então o controller de massa falha ao instanciar. A geração pelo botão do pedido segue disponível.
- O mapeamento de status exige **Natureza da operação**. O payload atual de `CreateNFeDataBuilder` envia tipo, número, contato, itens, desconto, despesas e transporte.
- O atributo `nfe_gtin` fica no cadastro do produto. O payload da NF-e envia NCM, unidade, tipo, origem e CEST.
- Os builders de parcela (PIX, boleto e cartão) existem no módulo. A geração da NF-e envia contato, itens, desconto, despesas e transporte.
- A coluna de rastreio na aba da NF-e é preenchida pelo cron do [Bling Carrier](/modulos/bling-carrier).
- A busca do cron ignora notas sem chave criadas há mais de 24 horas.
- Este repositório não fixa a versão do SDK Bling; ela vem de `eloom/module-bling`.

## Changelog

## 1.0.0
### 20/12/2026

1. [](#new)
    * Versão inicial do módulo `Eloom_BlingNfe` para Magento 2.4.9, PHP `~8.4` e NF-e de saída no Bling via `Eloom_Bling`.

2. [](#add)
    * Geração de NF-e de saída no admin, no pedido e na ação em massa da grade.
    * Atributos fiscais de produto: NCM, unidade, tipo, origem, CEST e GTIN.
    * Mapeamento de status do pedido e de método de frete para o Bling.
    * Persistência em `eloom_blingnfe_nfe`, aba **Bling NF-e** no pedido e contratos de repositório.
    * Cron de sincronização da chave de acesso e do link da DANFE, com comentário configurável no histórico do pedido.
    * Evento de fatura automática usado pelo módulo Carrier.
    * Telemetria de cron e de sincronização de NF-e.
    * Tradução `pt_BR`.

## Links

- [Bling](/modulos/bling)
- [Bling Carrier](/modulos/bling-carrier)
- [Telemetry](/modulos/telemetry)
- [Dashboard Loja Virtual](/modulos/telemetry/grafana)
- [Código fonte](https://github.com/eloom/module-bling-nfe)
- [Packagist](https://packagist.org/packages/eloom/module-bling-nfe)
- [Homepage do pacote](https://eloom.com.br/bling)
- Suporte: `ajuda@eloom.com.br`
