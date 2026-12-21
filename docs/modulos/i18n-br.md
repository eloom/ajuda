---
title: "i18n BR"
description: "Tradução Português Brasil para Magento"
---

# i18n BR

::: warning Documentação parcial: esta página usa o material público já disponível no repositório. Algumas seções ainda podem estar incompletas.
:::

Pacote de tradução Português Brasil para Magento. O README informa que o pacote substitui o termo "carrinho de compra" por "sacola de compra".

- Pacote Composer: `eloom/module-i18n-br`
- Licença: `OSL-3.0`, `AFL-3.0`

## Requisitos

- `php` `~8.4`

Os requisitos acima vêm do `composer.json` atual do pacote, quando o arquivo existe.

## Instalação

Este pacote é um idioma Magento (`pt_BR`, vendor `Eloom`), não um módulo com `etc/module.xml`.

```bash
composer require eloom/module-i18n-br
bin/magento setup:upgrade
bin/magento cache:flush
```

Depois, selecione o locale Português (Brasil) na visão da loja.

## Configuração

Não há tela própria de configuração documentada. O pacote atua como tradução `pt_BR`.

## Recursos

Substituição do termo "carrinho de compra" por "sacola de compra", conforme o README.

## Changelog

Não há changelog público com entradas além do modelo inicial.

## Links

- [Código fonte](https://github.com/eloom/module-i18n-br)
- [Packagist](https://packagist.org/packages/eloom/module-i18n-br)
- [Homepage do pacote](https://eloom.com.br/)
- Suporte: `contato@eloom.com.br`
