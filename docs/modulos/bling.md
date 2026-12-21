---
title: "Bling"
description: "Bling para Magento"
---

# Bling

::: warning Documentação parcial: esta página usa o material público já disponível no repositório. Algumas seções ainda podem estar incompletas.
:::

Integração do Magento 2 com o Bling ERP. A NF-e de saída do pedido fica no módulo [Bling NF-e](/modulos/bling-nfe).

- Pacote Composer: `eloom/module-bling`
- Módulo Magento: `Eloom_Bling`
- Sequence: `Eloom_Core`
- Licença: `OSL-3.0`, `AFL-3.0`

## Requisitos

- `php` `~8.4`
- `magento/framework` `103.0.*`
- `eloom/sdk-bling-php` `dev-main`

Os requisitos acima vêm do `composer.json` atual do pacote, quando o arquivo existe.

## Instalação

Instale o pacote via Composer e atualize o Magento:

```bash
composer require eloom/module-bling
bin/magento module:enable Eloom_Bling
bin/magento setup:upgrade
bin/magento cache:flush
```

O guia comum está em [Instalação](/guia/instalacao).

## Configuração

Configure o Client ID e o Client Secret do Bling em **Stores > Configuration > Eloom > Bling** e salve as alterações. Cadastre no portal de desenvolvedores do Bling a URL de callback exibida nessa seção, exatamente como apresentada. Em seguida, use **Connect to Bling** para autorizar a integração. O callback troca o código de autorização pelos tokens e os armazena criptografados nas configurações do Magento.

O Magento renova os tokens configurados a cada 30 minutos pelo cron. O resultado da última tentativa (sucesso ou falha) é exibido em **Token refresh status** para cada escopo configurado.

## Recursos

Esta seção ainda está em elaboração. O repositório ainda não tem texto público suficiente para descrevê-la aqui.

## Changelog

## 1.0.0
### 17/08/2021

1. [](#new)
    * Versão inicial.

## Links

- [Código fonte](https://github.com/eloom/module-bling)
- [Packagist](https://packagist.org/packages/eloom/module-bling)
- [Homepage do pacote](https://eloom.com.br/)
- Suporte: `suporte@eloom.com.br`
