---
title: "Cosmetics"
description: "Tema Cosmetics para Magento"
---

# Cosmetics

::: warning Documentação em elaboração: a página traz identificação e requisitos confirmados. O restante será publicado quando houver texto público no repositório.
:::

Tema de vitrine Cosmetics para Magento 2. O `theme.xml` declara o título **elOOm - Cosmetics** e o pai `Magento/blank`.

- Pacote Composer: `eloom/theme-frontend-cosmetics`
- Título do tema: elOOm - Cosmetics
- Tema pai: `Magento/blank`
- Licença: `OSL-3.0`, `AFL-3.0`

## Requisitos

- `php` `~8.3`
- `magento/framework` `103.0.*`

Os requisitos acima vêm do `composer.json` atual do pacote, quando o arquivo existe.

## Instalação

Instale o pacote via Composer e atualize o Magento:

```bash
composer require eloom/theme-frontend-cosmetics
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

- [Código fonte](https://github.com/eloom/theme-frontend-cosmetics)
- [Packagist](https://packagist.org/packages/eloom/theme-frontend-cosmetics)
- [Homepage do pacote](https://eloom.com.br/store/cosmetics)
- Suporte: `contato@eloom.com.br`
