---
title: "Product Feed"
description: "Product Feed para Magento"
---

# Product Feed

::: warning Documentação parcial: esta página usa o material público já disponível no repositório. Algumas seções ainda podem estar incompletas.
:::

Feeds de produtos agendados para canais de compra, marketplaces e descoberta de produtos. Cada feed tem visão de loja, tipo de canal e formato de saída próprios (XML, CSV ou JSON). Os arquivos são gravados na mídia do Magento e podem ser gerados manualmente ou pelo cron.

- Pacote Composer: `eloom/module-product-feed`
- Módulo Magento: `Eloom_ProductFeed`
- Sequence: `Magento_Catalog`, `Magento_Config`, `Magento_Review`, `Eloom_Core`, `Eloom_Telemetry`
- Licença: `OSL-3.0`, `AFL-3.0`

## Requisitos

- `php` `~8.4`
- `magento/framework` `103.0.*`
- `eloom/module-core` `dev-main`
- `eloom/module-telemetry` `dev-main`

Os requisitos acima vêm do `composer.json` atual do pacote, quando o arquivo existe.

## Instalação

Instale o pacote via Composer e atualize o Magento:

```bash
composer require eloom/module-product-feed
bin/magento module:enable Eloom_ProductFeed
bin/magento setup:upgrade
bin/magento cache:flush
```

O guia comum está em [Instalação](/guia/instalacao).

## Configuração

No admin: **élOOm > Product Feed > Product Feeds**.

Os arquivos gerados ficam em:

```text
pub/media/eloom/product-feed/feed_{feed_id}.{format}
```

Comandos:

```bash
bin/magento eloom:product-feed:list
bin/magento eloom:product-feed:generate 1
bin/magento eloom:product-feed:generate --all
```

## Recursos

- Feeds por visão de loja e canal
- Saída em XML, CSV ou JSON
- Geração manual ou pelo cron

## Changelog

## 1.0.0
### 23/08/2020

1. [](#new)
    * Versão inicial.

## Links

- [Código fonte](https://github.com/eloom/module-product-feed)
- [Packagist](https://packagist.org/packages/eloom/module-product-feed)
- [Homepage do pacote](https://eloom.tech/magento/product-feed)
- Suporte: `contato@eloom.com.br`
