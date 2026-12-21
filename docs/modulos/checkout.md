---
title: "Checkout"
description: "Checkout para Magento"
---

# Checkout

::: warning Documentação parcial: esta página usa o material público já disponível no repositório. Algumas seções ainda podem estar incompletas.
:::

Ajustes de checkout e cadastro de clientes para o Magento 2.

- Pacote Composer: `eloom/module-checkout`
- Módulo Magento: `Eloom_Checkout`
- Licença: `OSL-3.0`, `AFL-3.0`

## Requisitos

- `php` `~8.4`

Os requisitos acima vêm do `composer.json` atual do pacote, quando o arquivo existe.

## Instalação

Instale o pacote via Composer e atualize o Magento:

```bash
composer require eloom/module-checkout
bin/magento module:enable Eloom_Checkout
bin/magento setup:upgrade
bin/magento cache:flush
```

O guia comum está em [Instalação](/guia/instalacao).

## Configuração

Esta seção ainda está em elaboração. O repositório ainda não tem texto público suficiente para descrevê-la aqui.

## Recursos

- Auto-complete de endereços com os providers Correios e ViaCEP
- Validação de duplicidade de CPF/CNPJ no cadastro de clientes
- Ordenação e obrigatoriedade dos campos logradouro, número e bairro do endereço
- Campo complemento do endereço opcional

## Changelog

## x.x.x
### xx/xx/xxxx

1. [](#new)
    * Versão inicial.

## Links

- [Código fonte](https://github.com/eloom/module-checkout)
- [Packagist](https://packagist.org/packages/eloom/module-checkout)
- [Homepage do pacote](https://eloom.com.br/)
- Suporte: `contato@eloom.com.br`
