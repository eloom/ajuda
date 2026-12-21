---
title: "Payment"
description: "Payment Core para Magento"
---

# Payment

::: warning Documentação em elaboração: a página traz identificação e requisitos confirmados. O restante será publicado quando houver texto público no repositório.
:::

Módulo Core de pagamentos para Magento 2. O pacote Pagar.me depende deste módulo.

- Pacote Composer: `eloom/module-payment`
- Módulo Magento: `Eloom_Payment`
- Licença: `OSL-3.0`, `AFL-3.0`

## Requisitos

- `php` `~8.4`
- `magento/framework` `103.0.*`
- `eloom/module-core` `dev-main`

Os requisitos acima vêm do `composer.json` atual do pacote, quando o arquivo existe.

## Instalação

Instale o pacote via Composer e atualize o Magento:

```bash
composer require eloom/module-payment
bin/magento module:enable Eloom_Payment
bin/magento setup:upgrade
bin/magento cache:flush
```

O guia comum está em [Instalação](/guia/instalacao).

## Configuração

Esta seção ainda está em elaboração. O repositório ainda não tem texto público suficiente para descrevê-la aqui.

## Recursos

Esta seção ainda está em elaboração. O repositório ainda não tem texto público suficiente para descrevê-la aqui.

## Changelog

## 2.0
### 15/05/2022
1. [](#new)
   * Magento 2.4.4 support
   
## 1.0.3
### 24/04/2022
1. [](#changed)
   * Currency is dynamically informed by the "Current Currency Code" of the Store Manager.
   
## 1.0.0
### 24/08/2020

1. [](#new)
    * Initial version.

## Links

- [Código fonte](https://github.com/eloom/module-payment)
- [Packagist](https://packagist.org/packages/eloom/module-payment)
- [Homepage do pacote](https://eloom.com.br)
- Suporte: `contato@eloom.com.br`
