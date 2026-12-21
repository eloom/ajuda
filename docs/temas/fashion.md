---
title: "Fashion"
description: "Tema Fashion para Magento"
---

# Fashion

::: warning Documentação parcial: esta página usa o material público já disponível no repositório. Algumas seções ainda podem estar incompletas.
:::

Tema de vitrine Fashion para Magento 2. O `theme.xml` declara o título **elOOm - Fashion** e o pai `Magento/blank`.

- Pacote Composer: `eloom/theme-frontend-fashion`
- Título do tema: elOOm - Fashion
- Tema pai: `Magento/blank`
- Licença: `OSL-3.0`, `AFL-3.0`

## Requisitos

- `php` `~8.4`

Os requisitos acima vêm do `composer.json` atual do pacote, quando o arquivo existe.

## Instalação

Instale o pacote via Composer e atualize o Magento:

```bash
composer require eloom/theme-frontend-fashion
bin/magento setup:upgrade
bin/magento setup:static-content:deploy -f
bin/magento cache:flush
```

Depois, ative o tema em **Conteúdo > Design > Configuração**. O guia comum está em [Instalação](/guia/instalacao).

## Configuração

Esta seção ainda está em elaboração. O repositório ainda não tem texto público suficiente para descrevê-la aqui.

## Recursos

Esta seção ainda está em elaboração. O repositório ainda não tem texto público suficiente para descrevê-la aqui.

## Changelog

Não há changelog público com entradas além do modelo inicial.

## Links

- [Código fonte](https://github.com/eloom/theme-frontend-fashion)
- [Packagist](https://packagist.org/packages/eloom/theme-frontend-fashion)
- [Homepage do pacote](https://eloom.com.br/store/fashion)
- Suporte: `contato@eloom.com.br`
