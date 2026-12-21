---
title: "GTM"
description: "GTM para Magento"
---

# GTM

::: warning Documentação parcial: esta página usa o material público já disponível no repositório. Algumas seções ainda podem estar incompletas.
:::

Módulo Magento 2 para integrar o Google Tag Manager à loja e enviar eventos de e-commerce para a Data Layer. Também oferece envio server-side para o Google Analytics 4 (Measurement Protocol) ou para um container server-side do GTM.

- Pacote Composer: `eloom/module-gtm`
- Módulo Magento: `Eloom_Gtm`
- Sequence: `Magento_Backend`, `Magento_Catalog`, `Magento_CatalogSearch`, `Magento_Checkout`, `Magento_Config`, `Magento_ConfigurableProduct`, `Magento_Cookie`, `Magento_Customer`, `Magento_Eav`, `Magento_Payment`, `Magento_Quote`, `Magento_Sales`, `Magento_Store`, `Magento_Tax`, `Magento_Ui`, `Magento_Csp`
- Licença: `OSL-3.0`, `AFL-3.0`

## Requisitos

- `php` `~8.4`
- `magento/framework` `103.0.*`

Os requisitos acima vêm do `composer.json` atual do pacote, quando o arquivo existe.

## Instalação

Instale o pacote via Composer e atualize o Magento:

```bash
composer require eloom/module-gtm
bin/magento module:enable Eloom_Gtm
bin/magento setup:upgrade
bin/magento cache:flush
```

O guia comum está em [Instalação](/guia/instalacao).

## Configuração

No administrador do Magento, acesse **Stores > Configuration > elOOm > GTM**.

Em **Settings**, habilite o módulo e informe o ID público do container GTM (formato `GTM-XXXXXXX`). As opções incluem carregamento do script do container, modo de depuração, atributos de produto/categoria/cliente e ajustes para eventos de compra, moeda, impostos e produtos configuráveis.

### Consentimento

A seção **Consent** permite habilitar o banner de consentimento do módulo e configurar o endereço da política de privacidade. O envio server-side pode exigir consentimento analítico; essa opção também considera o modo de restrição de cookies do Magento quando habilitado. Configure o comportamento de consentimento de acordo com as regras de privacidade aplicáveis à loja.

### Container personalizado

A opção **Custom GTM container URL** carrega o script GTM de uma URL personalizada. Ela não envia dados server-to-server; para isso, configure **Server-Side Tracking**. Também é possível desabilitar **Load GTM container script** quando outro serviço já injeta o script. Nesse caso, o módulo continua enviando o evento inicial e os eventos à Data Layer, e o carregador externo deve respeitar a ordem de consentimento.

### Envio server-side

Em **Server-Side Tracking**, habilite o recurso e escolha o destino:

- **Google Analytics 4**: informe o Measurement ID e o API secret do Measurement Protocol.
- **Server-side GTM**: informe a URL HTTPS do container.

Selecione os eventos, o momento de disparo da compra e o modo de processamento. O modo **Cron** processa eventos pendentes a cada minuto; o modo **Message queue** requer que o consumer `eloom_gtm.serverside.event` esteja em execução. O módulo mantém uma fila de eventos, retenta falhas e permite configurar o número máximo de tentativas e o período de retenção. O evento `purchase` pode ser suprimido no navegador quando enviado server-side para evitar duplicidade.

Para validar a configuração, o comando abaixo envia um evento de teste ao endpoint de validação, que não registra eventos no GA4:

```bash
bin/magento eloom:gtm:serverside:test --store=1
```

Para enviar ao endpoint ativo, use `--live`:

```bash
bin/magento eloom:gtm:serverside:test --store=1 --live
```

O envio ativo deve ser usado com cuidado, pois pode registrar dados no destino configurado.

## Recursos

O módulo envia eventos de e-commerce à Data Layer, incluindo `add_to_cart`, `remove_from_cart`, `view_cart`, `begin_checkout`, `add_shipping_info`, `add_payment_info`, `purchase` e `refund`, além de eventos de conta e promoções. Há templates e integração para temas Luma e Hyvä.

## Changelog

### [1.0.0] - 2026-12-18

### Adicionado

- Módulo Magento 2 para integração com o Google Tag Manager.
- Data Layer para eventos de e-commerce, incluindo catálogo, carrinho, checkout e pedidos.
- Suporte às vitrines Luma e Hyvä, com configurações administrativas para o GTM.
- Envio server-side de eventos com processamento em fila e retentativas.

## Links

- [Código fonte](https://github.com/eloom/module-gtm)
- [Packagist](https://packagist.org/packages/eloom/module-gtm)
- [Homepage do pacote](https://eloom.tech/magento/gtm)
- Suporte: `contato@eloom.com.br`
