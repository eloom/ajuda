---
title: "Product Label"
description: "Product Label para Magento"
---

# Product Label

::: warning Documentação em elaboração: a página traz identificação e requisitos confirmados. O restante será publicado quando houver texto público no repositório.
:::

Product Label para Magento

- Pacote Composer: `eloom/module-product-label`
- Módulo Magento: `Eloom_ProductLabel`
- Sequence: `Eloom_ThemeFrontendCore`, `Magento_Checkout`
- Licença: `OSL-3.0`, `AFL-3.0`

## Requisitos

- `php` `~8.3`
- `eloom/theme-frontend-core` `dev-main`

Os requisitos acima vêm do `composer.json` atual do pacote, quando o arquivo existe.

## Instalação

Instale o pacote via Composer e atualize o Magento:

```bash
composer require eloom/module-product-label
bin/magento module:enable Eloom_ProductLabel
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

- [Código fonte](https://github.com/eloom/module-product-label)
- [Packagist](https://packagist.org/packages/eloom/module-product-label)
- [Homepage do pacote](https://eloom.com.br/)
- Suporte: `contato@eloom.com.br`
