---
title: "Correios Frete"
description: "Frete com Correios para Magento"
---

# Correios Frete

::: warning Documentação parcial: esta página usa o material público já disponível no repositório. Algumas seções ainda podem estar incompletas.
:::

Cálculo de frete e rastreamento de objetos com Correios para Magento 2.

- Pacote Composer: `eloom/module-correios-frete`
- Módulo Magento: `Eloom_CorreiosFrete`
- Sequence: `Magento_Store`, `Magento_Sales`, `Magento_Quote`, `Magento_SalesRule`
- Licença: `OSL-3.0`, `AFL-3.0`

## Requisitos

- `php` `~8.4`
- `magento/framework` `103.0.*`
- `eloom/sdk-correios-token-php` `dev-main`
- `eloom/sdk-correios-precos-php` `dev-main`
- `eloom/sdk-correios-prazos-php` `dev-main`
- `eloom/sdk-correios-sro-rastro-php` `dev-main`

Os requisitos acima vêm do `composer.json` atual do pacote, quando o arquivo existe.

## Instalação

Instale o pacote via Composer e atualize o Magento:

```bash
composer require eloom/module-correios-frete
bin/magento module:enable Eloom_CorreiosFrete
bin/magento setup:upgrade
bin/magento cache:flush
```

O guia comum está em [Instalação](/guia/instalacao).

## Configuração

Esta seção ainda está em elaboração. O repositório ainda não tem texto público suficiente para descrevê-la aqui.

## Recursos

- Formato da encomenda: Caixa/Pacote, Rolo/Prisma e Envelope
- Serviço de valor declarado
- Mostrar método se não aplicável
- Serviços PAC e SEDEX com contrato, incluindo SEDEX a cobrar
- Entrega gratuita e valor máximo para frete grátis
- Medidas, prazos e taxas extras em valor ou percentual
- Integração com o Sistema de Rastreamento de Objetos dos Correios

## Changelog

## 2.0.2
### 16/10/2023

1. [](#fix)
   * https://github.com/eloom/module-correios-frete/issues/5

2. [](#add)
   * Mapeamento dos atributos Altura, Largura e Comprimento de forma dinâmica pelo Admin.

## 2.0.1
### 21/09/2023

1. [](#add)
   * Inclusão dos Serviços 03140, 03158, 04227

## 2.0.0
### 21/09/2023

1. [](#new)
   * Mudança da API SOAP para API Rest

## 1.0.1
### 27/12/2021

1. [](#new)
   * SEDEX com contrato - 03220
   * PAC com contrato - 03298

## 1.0.0
### 23/08/2020

1. [](#new)
    * Versão inicial.

## Links

- [Código fonte](https://github.com/eloom/module-correios-frete)
- [Packagist](https://packagist.org/packages/eloom/module-correios-frete)
- [Homepage do pacote](https://eloom.com.br/correios)
- Suporte: `suporte@eloom.com.br`
