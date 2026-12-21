---
title: Instalação
description: Guia comum para instalar um pacote elOOm no Magento 2.
---

# Instalação

Este guia vale para os módulos Magento do catálogo. Cada página de módulo repete o comando do pacote correspondente. Os requisitos exatos estão no `composer.json` de cada repositório.

## Antes de instalar

1. Confirme a versão de PHP e do Magento exigida pelo pacote.
2. Instale primeiro as dependências elOOm declaradas em `require`, quando houver.
3. Teste em um ambiente de homologação antes da produção.

## Passos comuns

Substitua `eloom/module-exemplo` e `Eloom_Exemplo` pelos valores da página do módulo:

```bash
composer require eloom/module-exemplo
bin/magento module:enable Eloom_Exemplo
bin/magento setup:upgrade
bin/magento cache:flush
```

Em produção, compile o código e publique os arquivos estáticos quando o módulo tiver frontend:

```bash
bin/magento setup:di:compile
bin/magento setup:static-content:deploy
bin/magento cache:flush
```

## Temas

Os temas de vitrine também entram pelo Composer. Depois do `setup:upgrade`, ative o tema em **Conteúdo > Design > Configuração**.

```bash
composer require eloom/theme-frontend-fashion
bin/magento setup:upgrade
bin/magento setup:static-content:deploy -f
bin/magento cache:flush
```

## Pacote de idioma

O pacote [i18n BR](/modulos/i18n-br) é um idioma Magento, não um módulo com `etc/module.xml`. Depois da instalação, selecione o locale Português (Brasil) na visão da loja.

## Onde configurar

A maior parte dos módulos usa **Lojas > Configuração**. O caminho exato, quando já está documentado no repositório, aparece na página de cada módulo.
