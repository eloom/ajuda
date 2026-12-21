---
title: "Core"
description: "elOOm Core para Magento 2"
---

# Core

::: warning Documentação em elaboração: a página traz identificação e requisitos confirmados. O restante será publicado quando houver texto público no repositório.
:::

Pacote base elOOm para Magento 2. Vários módulos declaram `eloom/module-core` no Composer.

- Pacote Composer: `eloom/module-core`
- Módulo Magento: `Eloom_Core`
- Licença: `OSL-3.0`, `AFL-3.0`

## Requisitos

- `php` `~8.4`
- `eloom/sdk-enum-php` `dev-main`

Os requisitos acima vêm do `composer.json` atual do pacote, quando o arquivo existe.

## Instalação

Instale o pacote via Composer e atualize o Magento:

```bash
composer require eloom/module-core
bin/magento module:enable Eloom_Core
bin/magento setup:upgrade
bin/magento cache:flush
```

O guia comum está em [Instalação](/guia/instalacao).

## Configuração

Esta seção ainda está em elaboração. O repositório ainda não tem texto público suficiente para descrevê-la aqui.

## Recursos

Esta seção ainda está em elaboração. O repositório ainda não tem texto público suficiente para descrevê-la aqui.

## Changelog

## 1.0.0
### 28/01/2025

1. [](#new)
    * Initial version.

## Links

- [Código fonte](https://github.com/eloom/module-core)
- [Packagist](https://packagist.org/packages/eloom/module-core)
- [Homepage do pacote](https://eloom.com.br)
- Suporte: `suporte@eloom.com.br`
