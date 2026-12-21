---
title: "Gift Wrap"
description: "GiftWrap para Magento"
---

# Gift Wrap

::: warning Documentação em elaboração: a página traz identificação e requisitos confirmados. O restante será publicado quando houver texto público no repositório.
:::

GiftWrap para Magento

- Pacote Composer: `eloom/module-giftwrap`
- Módulo Magento: `Eloom_Giftwrap`
- Sequence: `Eloom_Core`, `Magento_Backend`, `Magento_Checkout`, `Magento_Config`, `Magento_MediaStorage`, `Magento_Quote`, `Magento_Sales`, `Magento_Store`, `Magento_Ui`
- Licença: `OSL-3.0`, `AFL-3.0`

## Requisitos

- `php` `~8.4`
- `magento/framework` `103.0.*`
- `eloom/module-core` `*`
- `magento/module-backend` `*`
- `magento/module-checkout` `*`
- `magento/module-config` `*`
- `magento/module-media-storage` `*`
- `magento/module-quote` `*`
- `magento/module-sales` `*`
- `magento/module-store` `*`
- `magento/module-ui` `*`

Os requisitos acima vêm do `composer.json` atual do pacote, quando o arquivo existe.

## Instalação

Instale o pacote via Composer e atualize o Magento:

```bash
composer require eloom/module-giftwrap
bin/magento module:enable Eloom_Giftwrap
bin/magento setup:upgrade
bin/magento cache:flush
```

O guia comum está em [Instalação](/guia/instalacao).

## Configuração

Esta seção ainda está em elaboração. O repositório ainda não tem texto público suficiente para descrevê-la aqui.

## Recursos

Esta seção ainda está em elaboração. O repositório ainda não tem texto público suficiente para descrevê-la aqui.

## Changelog

Não há changelog público com entradas além do modelo inicial.

## Links

- [Código fonte](https://github.com/eloom/module-giftwrap)
- [Packagist](https://packagist.org/packages/eloom/module-giftwrap)
- [Homepage do pacote](https://eloom.com.br/)
- Suporte: `suporte@eloom.com.br`
