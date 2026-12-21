---
title: "Widgets"
description: "Widgets para Magento"
---

# Widgets

::: warning Documentação parcial: esta página usa o material público já disponível no repositório. Algumas seções ainda podem estar incompletas.
:::

Widgets de vitrine para o Magento 2.

- Pacote Composer: `eloom/module-widgets`
- Módulo Magento: `Eloom_Widgets`
- Licença: `OSL-3.0`, `AFL-3.0`

## Requisitos

- `php` `~8.3`
- `magento/framework` `103.0.*`
- `eloom/theme-frontend-core` `dev-main`

Os requisitos acima vêm do `composer.json` atual do pacote, quando o arquivo existe.

## Instalação

Instale o pacote via Composer e atualize o Magento:

```bash
composer require eloom/module-widgets
bin/magento module:enable Eloom_Widgets
bin/magento setup:upgrade
bin/magento cache:flush
```

O guia comum está em [Instalação](/guia/instalacao).

## Configuração

Esta seção ainda está em elaboração. O repositório ainda não tem texto público suficiente para descrevê-la aqui.

## Recursos

- Widgets para banners
- Widgets para carrossel
- Widgets para carrossel + texto
- Widgets para produtos mais vendidos
- Widgets para novos produtos
- Widgets para produtos em promoção
- Widgets para produtos por categoria

## Changelog

Não há changelog público com entradas além do modelo inicial.

## Links

- [Código fonte](https://github.com/eloom/module-widgets)
- [Packagist](https://packagist.org/packages/eloom/module-widgets)
- [Homepage do pacote](https://eloom.com.br/)
- Suporte: `contato@eloom.com.br`
