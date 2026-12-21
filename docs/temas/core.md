---
title: "Tema Core"
description: "Tema Core para Magento"
---

# Tema Core

::: warning Documentação parcial: esta página usa o material público já disponível no repositório. Algumas seções ainda podem estar incompletas.
:::

Tema e módulo base da vitrine elOOm. Os temas de loja Cosmetics, Fashion, Furniture e Tools herdam `Magento/blank`; o Core concentra recursos compartilhados da vitrine.

- Pacote Composer: `eloom/theme-frontend-core`
- Módulo Magento: `Eloom_ThemeFrontendCore`
- Licença: `OSL-3.0`, `AFL-3.0`

## Requisitos

- `php` `~8.4`
- `eloom/module-core` `1.0.x-dev`
- `eloom/module-mask-br` `1.0.x-dev`

Os requisitos acima vêm do `composer.json` atual do pacote, quando o arquivo existe.

## Instalação

Instale o pacote via Composer e atualize o Magento:

```bash
composer require eloom/theme-frontend-core
bin/magento module:enable Eloom_ThemeFrontendCore
bin/magento setup:upgrade
bin/magento setup:static-content:deploy -f
bin/magento cache:flush
```

Depois, ative o tema em **Conteúdo > Design > Configuração**. O guia comum está em [Instalação](/guia/instalacao).

## Configuração

Há links de documentação no admin para cookie notice, installments e social medias. O detalhe de cada tela ainda será publicado neste site.

## Recursos

- Cálculo de frete na página do produto, com suporte a Geolocalização
- Notificador de políticas de cookies
- Parcelamento / desconto nas listas, widgets e página do produto
- Guia / tabela de medidas contextualizadas em blocos CMS
- Labels de desconto nos produtos
- Alternância de imagens nos produtos ao passar o mouse

## Changelog

Não há changelog público com entradas além do modelo inicial.

## Links

- [Código fonte](https://github.com/eloom/theme-frontend-core)
- [Packagist](https://packagist.org/packages/eloom/theme-frontend-core)
- [Homepage do pacote](https://eloom.com.br/)
- Suporte: `contato@eloom.com.br`
