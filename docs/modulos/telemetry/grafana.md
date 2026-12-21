---
title: "Dashboard Loja Virtual"
description: "Como ler e importar o dashboard Grafana da loja Magento"
---

# Dashboard Loja Virtual

O dashboard **Loja Virtual** mostra, no Grafana, o que a operação precisa acompanhar: conversão de pagamento Pagar.me, chamadas à API, webhooks, crons, vendas bloqueadas pelo Risk, geração de feeds, sincronização do Meta Ads e notas e rastreio do Bling.

Cada loja aparece pelo nome configurado em `OTEL_SERVICE_NAME`. No Prometheus esse nome é o rótulo `service_name`. A configuração do módulo está em [Telemetry](/modulos/telemetry).

| | |
| --- | --- |
| UID | `loja-virtual` |
| Datasource | Prometheus (UID `prometheus`) |
| Fuso | `America/Sao_Paulo` |
| Intervalo padrão | últimas 6 horas |
| Variável | **Loja** (`service_name`) |
| Arquivo | [loja-virtual.json](/grafana/loja-virtual.json) |

## Como abrir o painel

1. Entre no Grafana da loja.
2. Abra o dashboard **Loja Virtual**.
3. No seletor de fuso, escolha `America/Sao_Paulo`. Com o painel em UTC, a hora aparece três horas à frente.
4. Em **Loja**, escolha a instalação. **All** soma todas as lojas do Prometheus.

**All** é útil para um panorama. Para saber se o cron de uma loja parou, selecione essa loja: com **All**, a loja que ainda publica esconde a que parou.

O ambiente da instalação (`dev`, `hml` ou `prd`) sai no rótulo `grafana_datasource`. Lojas no mesmo Prometheus com o mesmo nome de serviço e ambientes diferentes se misturam neste filtro. Use um `OTEL_SERVICE_NAME` distinto por instalação.

Uma cópia por cliente usa o mesmo JSON: duplique o dashboard, troque o UID e fixe **Loja** no `service_name` dessa instalação.

## Como ler cada área

Os números abaixo são do intervalo escolhido no Grafana (o padrão é 6 horas). PIX e boleto pendentes de pagamento do cliente contam como sucesso na conversão: o Pagar.me aceitou a criação do pedido.

### Conversão de pagamento

Pedidos Pagar.me com sucesso ou falha, separados por cartão, boleto e PIX.

| Painel | O que a operação vê |
| --- | --- |
| Taxa de sucesso | Parte dos pedidos em que o Pagar.me aceitou a criação. |
| Sucesso | Quantidade de pedidos aceitos. |
| Falha | Recusa, validação ou erro na chamada. |
| Taxa de sucesso por método | A mesma taxa, por cartão, boleto e PIX. |
| Volume por método e resultado | Quantidade por método e por sucesso ou falha. |

Sucesso é o comando de pagamento concluído sem exceção. Falha é recusa, validação ou erro na chamada. O cartão usa captura (`authorize_capture`); PIX e boleto usam o comando de pedido.

### Chamadas HTTP

Volume e falhas das chamadas à API Pagar.me: criação do pedido no checkout e consulta do pedido na reconciliação do webhook.

| Painel | O que a operação vê |
| --- | --- |
| Volume | Quantidade de chamadas no intervalo. |
| Falhas | Chamadas sem resposta 2xx, inclusive timeout ou falha de conexão. |
| Por operação e resultado | Criação, consulta ou outra operação, com sucesso ou falha. |

A chave secreta, o identificador do pedido e o caminho com id não entram no sinal.

### Vendas bloqueadas

Recusas de pedido pelo limite do Risk.

| Painel | O que a operação vê |
| --- | --- |
| Bloqueios | Quantidade de pedidos recusados por limite. |
| Por sujeito | Recusas por e-mail, telefone ou IP. O valor original não aparece; o sinal leva o tipo e um hash. |

### Webhooks

Notificações Pagar.me que chegaram à loja.

| Painel | O que a operação vê |
| --- | --- |
| Aceitos | Notificação gravada para o cron processar. Aceito não significa que o pedido Magento já foi atualizado. |
| Rejeitados | JSON inválido, evento não suportado ou identificadores inválidos. |
| Por resultado da entrada | Aceitos e cada motivo de recusa. |

### Cron Pagar.me

Execuções de webhook e de expiração de boleto/PIX. O cron do Magento é PHP em linha de comando: as variáveis `OTEL_*` precisam existir nesse processo. O pool PHP-FPM não as entrega ao cron. O módulo também lê a chave `otel` de `app/etc/env.php`.

| Painel | O que a operação vê |
| --- | --- |
| Webhooks concluídos | Passagens do cron de webhook que terminaram. |
| Webhooks com lock | Execução que encontrou o lock ocupado e saiu. |
| Vencimento concluído | Passagens do cron de expiração que terminaram. |
| Vencimento com lock | Expiração que encontrou o lock ocupado. |
| Idade do cron de webhooks | Tempo desde a última passagem concluída. Valor alto indica cron parado. |
| Idade do cron de vencimento | Tempo desde a última expiração concluída. |
| Cancelamentos por vencimento | Pedidos em que o cancelamento foi disparado após o vencimento. |
| Vencimento não carregado | Pedido ausente ou falha ao carregar. |
| Aplicados | Webhook processado e linha removida da fila. |
| Nova tentativa | Pagamento ainda inexistente, handler que devolve falso ou erro de API: a linha permanece. |
| Ausente na API | Pedido não encontrado na Pagar.me; a linha é apagada. |
| Descartados | Pré-validação que apaga a linha. |
| Por resultado do processamento | Aplicados, nova tentativa, ausente e descartados. |

A idade do cron ignora execuções com lock. Selecione a loja no filtro **Loja**.

### Product Feeds

Geração dos feeds (Google Shopping e demais canais) e quantidade de produtos no último arquivo.

| Painel | O que a operação vê |
| --- | --- |
| Sucesso | Gerações Google Shopping concluídas. |
| Falha | Gerações Google Shopping com falha. |
| Taxa de sucesso | Parte das gerações Google que terminaram bem. |
| Produtos no último arquivo | Tamanho do último arquivo Google no intervalo. Dois perfis Google na mesma passagem: fica o último gravado. |
| Idade do cron | Tempo desde a última passagem do cron de feeds. O job roda a cada 5 minutos. |
| Idade da última geração | Tempo desde a última geração Google com sucesso. A agenda padrão do perfil é diária; na janela de 6 horas a taxa pode ficar sem amostra. |
| Por origem | Gerações pelo cron, pelo admin ou pela linha de comando. |

Canais gravados: Google Shopping, Product Feed, TikTok, Pinterest, Microsoft / Bing, Snapchat, Criteo e OpenAI Product. Identificador, nome e URL do perfil não entram no sinal.

### Meta Ads

Sincronização de catálogo: sucesso, falha e itens ignorados. O job roda a cada minuto.

| Painel | O que a operação vê |
| --- | --- |
| Sucesso | Item aceito pela Meta e removido da fila. |
| Falha | Falha ao montar o item, falha do lote ou id recusado pela Meta. |
| Taxa de sucesso | Usa só sucesso e falha. Ignorados ficam de fora. |
| Ignorados | Linha removida sem chamada útil: produto inelegível, sem id de varejo, catálogo ausente na remoção ou id zero. |
| Idade do cron | Tempo desde a última passagem concluída. |
| Por ação | Inclusão/atualização ou exclusão, com o resultado. |

Identificador do produto, loja, catálogo, token e texto de erro não entram no sinal.

### Bling

Sincronização de NF-e e de rastreio. Os dois crons rodam a cada 3 horas (NF-e no minuto 5, rastreio no minuto 10).

| Painel | O que a operação vê |
| --- | --- |
| NF-e sucesso | Chave de acesso gravada e comentário no pedido. |
| NF-e falha | Falha ao carregar o pedido, chamar o Bling ou gravar. |
| NF-e taxa de sucesso | Usa só sucesso e falha. Notas ainda sem chave ficam de fora. |
| Sem chave | NF-e ainda sem chave; a linha permanece para a próxima passagem. |
| Idade do cron de NF-e | Tempo desde a última sincronização de notas concluída. |
| NF-e por resultado | Sucesso, falha e pendente. |
| Rastreio sucesso | Código de rastreio gravado e envio disparado. |
| Rastreio falha | Falha ao carregar o pedido, chamar o Bling, gravar ou disparar o envio. |
| Rastreio taxa de sucesso | Usa só sucesso e falha. Sem rastreio e ignorados ficam de fora. |
| Sem rastreio | NF-e ainda sem código; a linha permanece. |
| Ignorados | Pedido que não pode ser enviado, ou status ainda não liberado para criar o envio. |
| Idade do cron de rastreio | Tempo desde a última sincronização de rastreio concluída. |
| Rastreio por resultado | Sucesso, falha, pendente e ignorado. |

Identificador do pedido, id do Bling, chave de acesso, código de rastreio, loja e texto de erro não entram no sinal.

## Importar o dashboard

1. Baixe [loja-virtual.json](/grafana/loja-virtual.json).
2. No Grafana: **Dashboards > New > Import**.
3. Envie o arquivo ou cole o JSON.
4. Confirme o datasource Prometheus com UID `prometheus`.

Este dashboard substitui **Pagar.me - Conversão de pagamento** (`pagarme-checkout`) e **Risk - Vendas bloqueadas** (`dg6tebzotw8hsa`).

O Grafana precisa de um datasource Prometheus que já receba as métricas do collector. Sem `OTEL_EXPORTER_OTLP_ENDPOINT` na loja, o dashboard abre e permanece sem dados novos.

## Consultas técnicas

Esta seção é para quem monta painéis ou confere o Prometheus. Os painéis somam o valor de cada série no intervalo com `max_over_time`. `$__range` acompanha o período escolhido no Grafana.

Os contadores chegam com valor `1` por request. `increase()` mede a diferença entre amostras, então uma série que já entra em `1` e permanece em `1` contribui com `0`. O collector deixa de expor a série 60 minutos depois do último ponto (`metric_expiration`); o Prometheus guarda as amostras já coletadas. Um evento imediatamente anterior à janela ainda pode entrar na soma enquanto essas amostras existirem.

A variável **Loja** consulta `label_values(service_name)`. **All** aplica `service_name=~".+"`.

### Conversão de pagamento

Contador OpenTelemetry `eloom.checkout.place_order` (unidade `{order}`), no Prometheus `eloom_checkout_place_order_total`. `result` vale `success` ou `failure`. `payment_method` separa o método.

| `payment_method` | Método |
| --- | --- |
| `eloom_payments_pagarme_cc` | Cartão |
| `eloom_payments_pagarme_boleto` | Boleto |
| `eloom_payments_pagarme_pix` | PIX |

```txt
sum(max_over_time(eloom_checkout_place_order_total{result="success",service_name=~"$service_name"}[$__range]))
/
clamp_min(sum(max_over_time(eloom_checkout_place_order_total{service_name=~"$service_name"}[$__range])), 1)
```

### Chamadas HTTP

Contador `eloom.pagarme.http.request` (unidade `{request}`), no Prometheus `eloom_pagarme_http_request_total`. `operation` vale `create_order`, `get_order` ou `other`. `status` é o código HTTP em string, ou `0` quando a chamada não tem response. `result` vale `success` para 2xx e `failure` no restante.

```txt
sum(max_over_time(eloom_pagarme_http_request_total{service_name=~"$service_name"}[$__range]))
```

```txt
sum(max_over_time(eloom_pagarme_http_request_total{result="failure",service_name=~"$service_name"}[$__range]))
```

### Vendas bloqueadas

Contador `eloom.risk.place_order.limit_exceeded` (unidade `{attempt}`), no Prometheus `eloom_risk_place_order_limit_exceeded_total`. `subject_type` vale `email`, `phone` ou `ip`.

```txt
sum by (subject_type) (
  max_over_time(eloom_risk_place_order_limit_exceeded_total{service_name=~"$service_name"}[$__range])
)
```

### Webhooks recebidos

Contador `eloom.pagarme.webhook.received` (unidade `{event}`), no Prometheus `eloom_pagarme_webhook_received_total`. `result` vale `accepted`, `invalid_json`, `unsupported_event` ou `invalid_identifiers`. `event_type` vale `order.paid`, `order.payment_failed`, `order.canceled`, `order.updated` ou `unknown`. `status` vale `pending`, `paid`, `canceled`, `failed` ou `unknown`.

```txt
sum(max_over_time(eloom_pagarme_webhook_received_total{result="accepted",service_name=~"$service_name"}[$__range]))
```

```txt
sum(max_over_time(eloom_pagarme_webhook_received_total{result!="accepted",service_name=~"$service_name"}[$__range]))
```

### Cron

Contador `eloom.pagarme.cron.run` (unidade `{run}`), no Prometheus `eloom_pagarme_cron_run_total`. `cron` vale `process_webhooks` ou `expire_pending_orders`. `result` vale `completed` ou `locked`.

```txt
sum by (cron, result) (max_over_time(eloom_pagarme_cron_run_total{service_name=~"$service_name"}[$__range]))
```

`max_over_time` não acusa um cron parado, porque a última amostra continua no histórico. A idade é o tempo desde a amostra `completed` mais recente. `locked` não entra nessa idade.

```txt
time() - max(timestamp(eloom_pagarme_cron_run_total{cron="process_webhooks",result="completed",service_name=~"$service_name"}))
```

```txt
time() - max(timestamp(eloom_pagarme_cron_run_total{cron="expire_pending_orders",result="completed",service_name=~"$service_name"}))
```

Contador `eloom.pagarme.order.expiration` (unidade `{order}`), no Prometheus `eloom_pagarme_order_expiration_total`. `result` vale `cancel_dispatched`, `missing_order` ou `load_error`.

```txt
sum(max_over_time(eloom_pagarme_order_expiration_total{result="cancel_dispatched",service_name=~"$service_name"}[$__range]))
```

```txt
sum(max_over_time(eloom_pagarme_order_expiration_total{result=~"missing_order|load_error",service_name=~"$service_name"}[$__range]))
```

Contador `eloom.pagarme.webhook.processed` (unidade `{event}`), no Prometheus `eloom_pagarme_webhook_processed_total`. `result` vale `applied`, `dropped`, `retry` ou `missing_remote`.

```txt
sum(max_over_time(eloom_pagarme_webhook_processed_total{result="applied",service_name=~"$service_name"}[$__range]))
```

```txt
sum(max_over_time(eloom_pagarme_webhook_processed_total{result="retry",service_name=~"$service_name"}[$__range]))
```

### Product Feeds

Contador `eloom.productfeed.cron.run` (unidade `{run}`), no Prometheus `eloom_productfeed_cron_run_total`. `cron` vale `generate_feeds`. `result` vale `completed` ou `failed`.

```txt
time() - max(timestamp(eloom_productfeed_cron_run_total{cron="generate_feeds",result="completed",service_name=~"$service_name"}))
```

Contador `eloom.productfeed.generate` (unidade `{feed}`), no Prometheus `eloom_productfeed_generate_total`. `source` vale `cron`, `admin` ou `cli`. `result` vale `success` ou `failure`. `feed_type` é o tipo normalizado do perfil.

| `feed_type` | Feed |
| --- | --- |
| `google_shopping` | Google Shopping |
| `product_feed` | Product Feed |
| `tiktok_catalog` | TikTok Catalog |
| `pinterest_catalog` | Pinterest Catalog |
| `microsoft_shopping` | Microsoft / Bing Shopping |
| `snapchat_catalog` | Snapchat Catalog |
| `criteo` | Criteo |
| `openai_product` | OpenAI Product |

Tipo fora dessa lista é gravado como `product_feed`.

```txt
sum(max_over_time(eloom_productfeed_generate_total{feed_type="google_shopping",result="success",service_name=~"$service_name"}[$__range]))
```

```txt
sum(max_over_time(eloom_productfeed_generate_total{feed_type="google_shopping",result="failure",service_name=~"$service_name"}[$__range]))
```

```txt
sum(max_over_time(eloom_productfeed_generate_total{feed_type="google_shopping",result="success",service_name=~"$service_name"}[$__range]))
/
clamp_min(sum(max_over_time(eloom_productfeed_generate_total{feed_type="google_shopping",service_name=~"$service_name"}[$__range])), 1)
```

```txt
time() - max(timestamp(eloom_productfeed_generate_total{feed_type="google_shopping",result="success",service_name=~"$service_name"}))
```

Gauge `eloom.productfeed.products` (unidade `{product}`), no Prometheus `eloom_productfeed_products`. No sucesso, o valor é `products_output` daquela geração. `last_over_time` lê o tamanho do último arquivo no intervalo.

```txt
sum(last_over_time(eloom_productfeed_products{feed_type="google_shopping",service_name=~"$service_name"}[$__range]))
```

### Meta Ads

Contador `eloom.metaads.cron.run` (unidade `{run}`), no Prometheus `eloom_metaads_cron_run_total`. `cron` vale `sync_products`. `result` vale `completed` ou `failed`.

```txt
time() - max(timestamp(eloom_metaads_cron_run_total{cron="sync_products",result="completed",service_name=~"$service_name"}))
```

Contador `eloom.metaads.product.sync` (unidade `{product}`), no Prometheus `eloom_metaads_product_sync_total`. `action` vale `upsert` ou `delete`. `result` vale `success`, `failure` ou `skipped`.

```txt
sum(max_over_time(eloom_metaads_product_sync_total{result="success",service_name=~"$service_name"}[$__range]))
```

```txt
sum(max_over_time(eloom_metaads_product_sync_total{result="failure",service_name=~"$service_name"}[$__range]))
```

```txt
sum(max_over_time(eloom_metaads_product_sync_total{result="skipped",service_name=~"$service_name"}[$__range]))
```

```txt
sum(max_over_time(eloom_metaads_product_sync_total{result="success",service_name=~"$service_name"}[$__range]))
/
clamp_min(sum(max_over_time(eloom_metaads_product_sync_total{result=~"success|failure",service_name=~"$service_name"}[$__range])), 1)
```

```txt
sum by (action, result) (max_over_time(eloom_metaads_product_sync_total{service_name=~"$service_name"}[$__range]))
```

### Bling

Contador `eloom.blingnfe.cron.run` (unidade `{run}`), no Prometheus `eloom_blingnfe_cron_run_total`. `cron` vale `synchronize_nfe`. `result` vale `completed` ou `failed`.

```txt
time() - max(timestamp(eloom_blingnfe_cron_run_total{cron="synchronize_nfe",result="completed",service_name=~"$service_name"}))
```

Contador `eloom.blingnfe.nfe.sync` (unidade `{nfe}`), no Prometheus `eloom_blingnfe_nfe_sync_total`. `result` vale `success`, `failure` ou `pending`.

```txt
sum(max_over_time(eloom_blingnfe_nfe_sync_total{result="success",service_name=~"$service_name"}[$__range]))
```

```txt
sum(max_over_time(eloom_blingnfe_nfe_sync_total{result="failure",service_name=~"$service_name"}[$__range]))
```

```txt
sum(max_over_time(eloom_blingnfe_nfe_sync_total{result="pending",service_name=~"$service_name"}[$__range]))
```

```txt
sum(max_over_time(eloom_blingnfe_nfe_sync_total{result="success",service_name=~"$service_name"}[$__range]))
/
clamp_min(sum(max_over_time(eloom_blingnfe_nfe_sync_total{result=~"success|failure",service_name=~"$service_name"}[$__range])), 1)
```

```txt
sum by (result) (max_over_time(eloom_blingnfe_nfe_sync_total{service_name=~"$service_name"}[$__range]))
```

Contador `eloom.blingcarrier.cron.run` (unidade `{run}`), no Prometheus `eloom_blingcarrier_cron_run_total`. `cron` vale `synchronize_ship`. `result` vale `completed` ou `failed`.

```txt
time() - max(timestamp(eloom_blingcarrier_cron_run_total{cron="synchronize_ship",result="completed",service_name=~"$service_name"}))
```

Contador `eloom.blingcarrier.tracking.sync` (unidade `{nfe}`), no Prometheus `eloom_blingcarrier_tracking_sync_total`. `result` vale `success`, `failure`, `pending` ou `skipped`.

```txt
sum(max_over_time(eloom_blingcarrier_tracking_sync_total{result="success",service_name=~"$service_name"}[$__range]))
```

```txt
sum(max_over_time(eloom_blingcarrier_tracking_sync_total{result="failure",service_name=~"$service_name"}[$__range]))
```

```txt
sum(max_over_time(eloom_blingcarrier_tracking_sync_total{result="pending",service_name=~"$service_name"}[$__range]))
```

```txt
sum(max_over_time(eloom_blingcarrier_tracking_sync_total{result="skipped",service_name=~"$service_name"}[$__range]))
```

```txt
sum(max_over_time(eloom_blingcarrier_tracking_sync_total{result="success",service_name=~"$service_name"}[$__range]))
/
clamp_min(sum(max_over_time(eloom_blingcarrier_tracking_sync_total{result=~"success|failure",service_name=~"$service_name"}[$__range])), 1)
```

```txt
sum by (result) (max_over_time(eloom_blingcarrier_tracking_sync_total{service_name=~"$service_name"}[$__range]))
```

## Links

- [Telemetry](/modulos/telemetry)
- [JSON do dashboard](/grafana/loja-virtual.json)
- Suporte: `ajuda@eloom.com.br`
