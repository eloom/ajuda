---
title: "edrone"
description: "edrone para Magento"
---

# edrone

::: warning Documentação parcial: esta página usa o material público já disponível no repositório. Algumas seções ainda podem estar incompletas.
:::

Envia à edrone os eventos `homepage_view`, `product_view`, `category_view`, `add_to_cart`, `order` e `subscribe`. Cada página renderiza o script `_edrone` e, no mesmo bloco, o servidor envia o evento com `TraceApi::sendTraceEventAsync`, sem esperar a resposta.

- Pacote Composer: `eloom/module-edrone`
- Módulo Magento: `Eloom_Edrone`
- Sequence: `Magento_Store`, `Magento_Catalog`, `Magento_Checkout`, `Magento_Sales`, `Magento_Newsletter`, `Magento_Customer`
- Licença: `OSL-3.0`, `AFL-3.0`

## Requisitos

- `php` `~8.4`
- `magento/framework` `103.0.*`
- `eloom/module-edrone` `dev-main`
- `eloom/sdk-edrone-php` `dev-main`
- `eloom/sdk-enum-php` `dev-main`

Os requisitos acima vêm do `composer.json` atual do pacote, quando o arquivo existe.

## Instalação

Instale o pacote via Composer e atualize o Magento:

```bash
composer require eloom/module-edrone
bin/magento module:enable Eloom_Edrone
bin/magento setup:upgrade
bin/magento cache:flush
```

O guia comum está em [Instalação](/guia/instalacao).

## Configuração

Em **Lojas > Configuração > Vendas > edrone**, por loja:

- Ativar a integração
- Informar o App ID da loja. O script do navegador precisa desse identificador. O App Secret não é publicado
- Manter a exigência de consentimento ativa quando a legislação aplicável exigir consentimento prévio

O consentimento é lido do cookie `edrone_consent=1` ou do parâmetro `edrone_consent=1`. Este módulo não cria banner de consentimento. Com o consentimento exigido, o navegador só carrega o script se o cookie existir.

## Recursos

- Homepage, produto, categoria e pedido: o bloco da página publica os campos em `window._edrone` e o servidor envia os mesmos campos
- `add_to_cart`: o formulário de produto dispara o evento no navegador; o servidor envia depois que o Magento confirma a inclusão no carrinho
- `subscribe`: o servidor envia só quando a inscrição fica `SUBSCRIBED`
- Atualização de quantidade não dispara `add_to_cart`

Limitações documentadas: não há fila nem nova tentativa; o envio do servidor não espera a resposta; outra integração edrone ao mesmo tempo pode duplicar eventos; cancelamento de pedido, descadastro e temas ou checkouts personalizados não fazem parte desta entrega.

## Changelog

## 1.0.0
### 17/08/2021

1. [](#new)
    * Versão inicial.

## Links

- [Código fonte](https://github.com/eloom/module-edrone)
- [Packagist](https://packagist.org/packages/eloom/module-edrone)
- [Homepage do pacote](https://eloom.com.br/)
- Suporte: `suporte@eloom.com.br`
