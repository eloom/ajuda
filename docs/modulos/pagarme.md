---
title: "Pagar.me"
description: "Cartão, boleto e PIX Pagar.me para Magento"
---

# Pagar.me

Pagamentos Pagar.me no checkout do Magento 2: cartão de crédito, boleto e PIX. A loja cria o pedido na API Pagar.me Core v5. A confirmação, a falha e o cancelamento chegam por webhook e são aplicados pelo cron do Magento.

- Pacote Composer: `eloom/module-pagarme`
- Módulo Magento: `Eloom_Pagarme`
- Sequence: `Magento_Cron`, `Magento_Sales`, `Magento_Payment`, `Magento_Checkout`, `Eloom_Payment`, `Eloom_Telemetry`
- Licença: `OSL-3.0`, `AFL-3.0`

O pacote depende de [Payment](/modulos/payment) e [Telemetry](/modulos/telemetry).

## Requisitos

- `php` `~8.4`
- `magento/framework` `103.0.*`
- `eloom/module-payment` `dev-main`
- `eloom/sdk-pagarme-php` `dev-main`
- `eloom/module-telemetry` `dev-main`

Os requisitos acima vêm do `composer.json` atual do pacote, quando o arquivo existe.

Também são necessários:

- Conta Pagar.me com **Merchant Account ID**, chave secreta (**Merchant APY Key**) e **Merchant Public Key**
- CPF ou CNPJ no cadastro do cliente ou no endereço de cobrança
- Cron do Magento em execução

## Instalação

Instale as dependências elOOm, o pacote Pagar.me e atualize o Magento:

```bash
composer require eloom/module-payment eloom/module-telemetry eloom/module-pagarme
bin/magento module:enable Eloom_Payment Eloom_Telemetry Eloom_Pagarme
bin/magento setup:upgrade
bin/magento cache:flush
```

Em produção, compile o código e publique os arquivos estáticos:

```bash
bin/magento setup:di:compile
bin/magento setup:static-content:deploy
bin/magento cache:flush
```

O guia comum está em [Instalação](/guia/instalacao). Teste em homologação antes de usar na loja.

O cron do Magento precisa estar ativo. Sem ele, os webhooks ficam na fila e boleto ou PIX vencidos não são cancelados.

## Configuração

No administrador: **Lojas > Configuração > Vendas > Métodos de pagamento > Pagar.me Payments**.

Os três métodos vêm desabilitados. Habilite cada um depois de gravar as chaves.

### Configurações gerais

Grupo **Pagar.me - Configurações Gerais**:

| Campo | Uso |
| --- | --- |
| Merchant Account ID | Identificador da conta Pagar.me. Obrigatório. |
| Merchant APY Key | Chave secreta da Pagar.me. Gravada criptografada. Usada para criar e consultar pedidos. |
| Merchant Public Key | Chave pública. Gravada criptografada. O checkout usa para tokenizar o cartão no navegador. |
| Gerar fatura ao confirmar o pagamento? | Padrão Sim. Veja o aviso em [Fatura e estorno](#fatura-e-estorno). |
| Modo Sandbox | Padrão Não. Quando Sim, o checkout mostra o aviso de loja em sandbox. |

Não grave chave, token ou dados de cartão em log, ticket ou exemplo.

### Cartão de crédito

Grupo **Pagar.me CC - General Settings**:

- **Enabled** e **Title** no checkout. O título padrão é `Cartão de Crédito`.
- **Icon**: conjunto de bandeiras do módulo Payment.
- **Payment Action**: use **Authorize and Capture**.
- Países, **Minimum Order Total**, **Maximum Order Total**, **Debug** e **Sort Order**.
- Parcelamento: **Desconto à vista**, **Min installment amount**, **Opções de juros** e **Faixas do parcelamento**.

**Opções de juros**:

- **Without interest** (Sem juros)
- **Payer pays interest** (o comprador paga os juros)
- **Merchant pays interest** (Lojista assume os juros)

O padrão é **Payer pays interest**. Cada faixa tem início, fim e juros ao mês. O valor mínimo da parcela e o pedido mínimo do cartão começam em `15.00`. O desconto à vista começa em `0`.

No checkout, o comprador escolhe a quantidade de parcelas. O carrinho recalcula desconto e juros conforme a opção escolhida.

### Boleto

Grupo **Pagarme - Boleto Settings**: **Enabled**, **Title** (padrão `Boleto Bancário`), países, **Expiration Days** (padrão `1`), **Instructions**, mínimo, máximo, **Debug** e **Sort Order**.

O vencimento enviado à Pagar.me é a data atual em horário de Brasília mais os dias configurados. Boleto e PIX vêm restritos ao Brasil, com pedido mínimo `15.00`.

### PIX

Grupo **Pagarme - PIX Settings**: **Enabled**, **Title** (padrão `PIX`), países, **Expiration** em horas (padrão `2`), **Instructions**, mínimo, máximo, **Debug** e **Sort Order**.

A expiração enviada à Pagar.me é o instante atual em horário de Brasília mais as horas configuradas.

## Webhook

Cadastre na Pagar.me a URL:

```text
https://{loja}/pagarme/webhook/index
```

Se a loja inclui o código da visão na URL, use:

```text
https://{loja}/{store}/pagarme/webhook/index
```

O Magento aceita as notificações de pedido pago, falha no pagamento, cancelado e atualizado. A confirmação no pedido Magento ocorre no cron, em geral no minuto seguinte. Sem cron, o pedido permanece aguardando pagamento.

## Checkout e área do cliente

1. O comprador escolhe cartão, boleto ou PIX.
2. No cartão, informa número, validade, código de segurança, titular e parcelas. O navegador envia esses dados à Pagar.me e o Magento recebe só o token.
3. No boleto e no PIX, o checkout mostra as instruções configuradas.
4. Depois de finalizar, a página de sucesso mostra o ID do pedido Pagar.me, o status e o ID da transação.
5. No boleto, aparecem o código de barras, o link e o PDF. No PIX, o QR Code e o código copia-e-cola. No cartão, a bandeira, os últimos quatro dígitos e as parcelas.

Os mesmos dados de boleto e PIX ficam no detalhe do pedido na conta do cliente e no admin.

O CPF ou CNPJ precisa estar preenchido. Sem documento, o pedido não é enviado à Pagar.me.

## Pedido depois do pagamento

Boleto e PIX nascem aguardando pagamento. Quando a Pagar.me confirma o pagamento, o pedido Magento passa para processando.

Se o boleto ou o PIX vencer e o pedido ainda estiver pendente, o cron cancela o pedido. O histórico registra o cancelamento automático por falta de pagamento.

No cartão, a captura ocorre na finalização do pedido, com **Authorize and Capture**.

Se o pedido tiver embalagem especial, esse valor segue para a Pagar.me como item do pedido.

## Avisos para o lojista

### Modo Sandbox

**Modo Sandbox** exibe o aviso no checkout. As chamadas continuam em `https://api.pagar.me/core/v5`. Para testar, use as chaves de teste da Pagar.me.

### Ação de pagamento no cartão

Mantenha **Payment Action** em **Authorize and Capture**. A opção **Authorize** não tem captura correspondente neste módulo.

### Fatura e estorno

A opção **Gerar fatura ao confirmar o pagamento?** aparece no admin e o padrão é Sim. A geração automática da fatura não é disparada no fluxo atual. Fature o pedido no Magento quando precisar.

Estorno feito no painel da Pagar.me não atualiza o pedido Magento por este módulo. Trate o reembolso no Magento.

### Cartão salvo

O checkout não guarda cartão para compras futuras.

## Recursos

- Cartão de crédito, boleto e PIX no checkout padrão
- Tokenização do cartão no navegador
- Parcelamento com desconto à vista, valor mínimo da parcela e juros
- Instruções, vencimento do boleto e expiração do PIX configuráveis
- QR Code, copia-e-cola, código de barras, link e PDF na confirmação e no pedido
- Webhook e cron para confirmar ou cancelar o pagamento
- Cancelamento automático de boleto e PIX pendentes após o vencimento
- Envio do valor de embalagem especial quando o pedido tiver esse item

## Changelog

## 1.0.0
### 20/12/2026

1. [](#new)
    * Versão inicial do módulo `Eloom_Pagarme` para Magento 2.4.9, PHP `~8.4` e API Pagar.me Core v5.

2. [](#add)
    * Configuração geral: Account ID, secret key, chave pública, fatura e sandbox.
    * Checkout de cartão de crédito com tokenização no navegador, parcelamento, juros e desconto à vista.
    * Boleto e PIX sem captura imediata, com instruções, vencimento e dados na página de sucesso.
    * Criação de pedidos na Pagar.me via SDK (`POST /orders`), com cliente, itens, frete e embalagem especial.
    * Webhooks `order.paid`, `order.payment_failed`, `order.canceled` e `order.updated`, fila em `eloom_pagarme_webhook` e reconciliação com `GET /orders/{id}`.
    * Expiração de boleto e PIX pendentes, tabela `eloom_pagarme_order_expiration` e cron de cancelamento.
    * Normalização de cliente, documento, telefone e endereço.
    * Telemetria de place order, HTTP, webhook, cron e expiração.
    * Regras para agentes de IA em `AGENTS.md` e `ai-standards/`.

## Links

- [Código fonte](https://github.com/eloom/module-pagarme)
- [Packagist](https://packagist.org/packages/eloom/module-pagarme)
- [Homepage do pacote](https://eloom.com.br/magento/payment/pagarme)
- [API Pagar.me](https://docs.pagar.me/reference/introdução-1)
- Suporte: `ajuda@eloom.com.br`
