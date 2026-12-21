---
title: "Bling NF-e"
description: "Bling NF-e para Magento"
---

# Bling NF-e

::: warning Documentação parcial: esta página usa o material público já disponível no repositório. Algumas seções ainda podem estar incompletas.
:::

Módulo de NF-e do Bling para Magento 2. Depende do módulo Bling e do módulo Telemetry.

- Pacote Composer: `eloom/module-bling-nfe`
- Módulo Magento: `Eloom_BlingNfe`
- Sequence: `Eloom_Bling`, `Eloom_Telemetry`
- Licença: `OSL-3.0`, `AFL-3.0`

## Requisitos

- `php` `~8.4`
- `magento/framework` `103.0.*`
- `eloom/module-bling` `dev-main`
- `eloom/module-telemetry` `dev-main`

Os requisitos acima vêm do `composer.json` atual do pacote, quando o arquivo existe.

## Instalação

Instale o pacote via Composer e atualize o Magento:

```bash
composer require eloom/module-bling-nfe
bin/magento module:enable Eloom_BlingNfe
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
### 17/08/2021

1. [](#new)
    * Versão inicial.

## Links

- [Código fonte](https://github.com/eloom/module-bling-nfe)
- [Packagist](https://packagist.org/packages/eloom/module-bling-nfe)
- [Homepage do pacote](https://eloom.tech/bling)
- Suporte: `suporte@eloom.com.br`
