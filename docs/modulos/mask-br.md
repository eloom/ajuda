---
title: "Mask BR"
description: "Máscaras Português Brasil para Magento"
---

# Mask BR

::: warning Documentação parcial: esta página usa o material público já disponível no repositório. Algumas seções ainda podem estar incompletas.
:::

Máscaras para CPF/CNPJ, telefones e CEP na área do frontend, nas páginas do carrinho de compras, checkout e conta do cliente.

- Pacote Composer: `eloom/module-mask-br`
- Módulo Magento: `Eloom_MaskBr`
- Licença: `OSL-3.0`, `AFL-3.0`

## Requisitos

- `php` `~8.4`

Os requisitos acima vêm do `composer.json` atual do pacote, quando o arquivo existe.

## Instalação

Instale o pacote via Composer e atualize o Magento:

```bash
composer require eloom/module-mask-br
bin/magento module:enable Eloom_MaskBr
bin/magento setup:upgrade
bin/magento cache:flush
```

O guia comum está em [Instalação](/guia/instalacao).

## Configuração

Esta seção ainda está em elaboração. O repositório ainda não tem texto público suficiente para descrevê-la aqui.

## Recursos

- Formatação de **CPF/CNPJ** na criação e edição de conta do cliente e no checkout, nos campos **tax_vat** e **vat_id**
- Formatação de **telefone** nos endereços de cobrança e envio da conta do cliente e no checkout
- Formatação de **CEP** nos endereços da conta do cliente, no carrinho e no checkout

## Changelog

## 1.0.0
### 19/08/2020

1. [](#new)
    * Versão inicial.

## Links

- [Código fonte](https://github.com/eloom/module-mask-br)
- [Packagist](https://packagist.org/packages/eloom/module-mask-br)
- [Homepage do pacote](https://eloom.com.br/)
- Suporte: `suporte@eloom.com.br`
