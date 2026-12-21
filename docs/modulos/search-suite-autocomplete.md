---
title: "Search Suite Autocomplete"
description: "Search Suite Autocomplete para Magento"
---

# Search Suite Autocomplete

::: warning Documentação em elaboração: a página traz identificação e requisitos confirmados. O restante será publicado quando houver texto público no repositório.
:::

Search Suite Autocomplete para Magento

- Pacote Composer: `eloom/module-search-suite-autocomplete`
- Módulo Magento: `Eloom_SearchSuiteAutocomplete`
- Sequence: `Magento_Catalog`, `Magento_CatalogSearch`, `Magento_Search`
- Licença: `OSL-3.0`, `AFL-3.0`

## Requisitos

- `php` `~8.3`
- `eloom/module-core` `dev-main`

Os requisitos acima vêm do `composer.json` atual do pacote, quando o arquivo existe.

## Instalação

Instale o pacote via Composer e atualize o Magento:

```bash
composer require eloom/module-search-suite-autocomplete
bin/magento module:enable Eloom_SearchSuiteAutocomplete
bin/magento setup:upgrade
bin/magento cache:flush
```

O guia comum está em [Instalação](/guia/instalacao).

## Configuração

Esta seção ainda está em elaboração. O repositório ainda não tem texto público suficiente para descrevê-la aqui.

## Recursos

Esta seção ainda está em elaboração. O repositório ainda não tem texto público suficiente para descrevê-la aqui.

## Changelog

### Changelog

### Version 2.1.4

- **Fix**: Update locale file

### Version 2.1.9

- **Fix**: Hide "Add to Cart" button in search popup for unavailable products

### Version 2.1.10

- **Fix**: Add sort order by relevance

### Version 2.1.11

- **Fix**: Add review summary to collection
- **Fix**: Use product small image from cache for the search popup

### Version 2.1.12
- Add composer compatibility for magento 2.4
- Remove promotion from the config setting section

### Version 2.1.13
- **Fix** Crop HTML from product description in search popup

### Version 2.1.14
- Add compatibility with Magento 2.4.4 and Elasticsearch

## Links

- [Código fonte](https://github.com/eloom/module-search-suite-autocomplete)
- [Packagist](https://packagist.org/packages/eloom/module-search-suite-autocomplete)
- [Homepage do pacote](https://eloom.com.br/)
- Suporte: `contato@eloom.com.br`
