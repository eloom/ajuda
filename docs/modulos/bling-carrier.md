---
title: "Bling Carrier"
description: "Bling Carrier para Magento"
---

# Bling Carrier

::: warning Documentação parcial: esta página usa o material público já disponível no repositório. Algumas seções ainda podem estar incompletas.
:::

O módulo verifica se a NF-e emitida no Bling possui código de rastreio e, quando o código existe, grava o número na NF-e e cria o envio no Magento.

- Pacote Composer: `eloom/module-bling-carrier`
- Módulo Magento: `Eloom_BlingCarrier`
- Sequence: `Eloom_Bling`, `Eloom_BlingNfe`, `Eloom_Telemetry`
- Licença: `OSL-3.0`, `AFL-3.0`

## Requisitos

- `php` `~8.4`
- `magento/framework` `103.0.*`
- `eloom/module-bling` `dev-main`
- `eloom/module-bling-carrier` `dev-main`
- `eloom/module-telemetry` `dev-main`

Os requisitos acima vêm do `composer.json` atual do pacote, quando o arquivo existe.

## Instalação

Instale o pacote via Composer e atualize o Magento:

```bash
composer require eloom/module-bling-carrier
bin/magento module:enable Eloom_BlingCarrier
bin/magento setup:upgrade
bin/magento cache:flush
```

O guia comum está em [Instalação](/guia/instalacao).

## Configuração

Esta seção ainda está em elaboração. O repositório ainda não tem texto público suficiente para descrevê-la aqui.

## Recursos

- Consulta periódica das NF-e sem código de rastreio
- Gravação do código de rastreio retornado pelo Bling na NF-e
- Criação do envio do pedido quando o código existe e o status do pedido está liberado

## Changelog

## 1.0.0
### 13/12/2026

1. [](#new)
    * Versão inicial. Verificação do código de rastreio da NF-e e criação do envio.

## Links

- [Código fonte](https://github.com/eloom/module-bling-carrier)
- [Packagist](https://packagist.org/packages/eloom/module-bling-carrier)
- [Homepage do pacote](https://eloom.tech/bling)
- Suporte: `suporte@eloom.com.br`
