---
title: "Meta Ads"
description: "Meta Ads para Magento"
---

# Meta Ads

::: warning Documentação em elaboração: a página traz identificação e requisitos confirmados. O restante será publicado quando houver texto público no repositório.
:::

Meta Ads para Magento

- Pacote Composer: `eloom/module-meta-ads`
- Módulo Magento: `Eloom_MetaAds`
- Sequence: `Magento_Catalog`, `Magento_ConfigurableProduct`, `Magento_Checkout`, `Magento_Sales`, `Magento_InventorySalesApi`, `Magento_InventoryConfigurationApi`, `Magento_Backend`, `Magento_Cron`, `Magento_Ui`, `Eloom_Telemetry`
- Licença: `OSL-3.0`, `AFL-3.0`

## Requisitos

- `php` `~8.4`
- `magento/framework` `103.0.*`
- `eloom/module-core` `dev-main`
- `eloom/module-telemetry` `dev-main`
- `facebook/php-business-sdk` `27.*`

Os requisitos acima vêm do `composer.json` atual do pacote, quando o arquivo existe.

## Instalação

Instale o pacote via Composer e atualize o Magento:

```bash
composer require eloom/module-meta-ads
bin/magento module:enable Eloom_MetaAds
bin/magento setup:upgrade
bin/magento cache:flush
```

O guia comum está em [Instalação](/guia/instalacao).

## Configuração

Esta seção ainda está em elaboração. O repositório ainda não tem texto público suficiente para descrevê-la aqui.

## Recursos

Esta seção ainda está em elaboração. O repositório ainda não tem texto público suficiente para descrevê-la aqui.

## Changelog

## x.x.x
### xx/xx/xxxx

1. [](#new)
    * Versão inicial.

## Links

- [Código fonte](https://github.com/eloom/module-meta-ads)
- [Packagist](https://packagist.org/packages/eloom/module-meta-ads)
- [Homepage do pacote](https://eloom.com.br/)
- Suporte: `contato@eloom.com.br`
