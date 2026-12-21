---
title: "Risk"
description: "Risk para Magento"
---

# Risk

::: warning Documentação parcial: esta página usa o material público já disponível no repositório. Algumas seções ainda podem estar incompletas.
:::

Limite de tentativas de pedido no Magento. A regra da aplicação conta e-mail, telefone e IP e pode recusar o `placeOrder`.

- Pacote Composer: `eloom/module-risk`
- Módulo Magento: `Eloom_Risk`
- Sequence: `Eloom_Core`, `Eloom_Telemetry`, `Magento_Checkout`, `Magento_Config`, `Magento_Quote`, `Magento_Store`
- Licença: `OSL-3.0`, `AFL-3.0`

## Requisitos

- `php` `~8.4`
- `magento/framework` `103.0.*`
- `eloom/module-core` `*`
- `eloom/module-telemetry` `*`

Os requisitos acima vêm do `composer.json` atual do pacote, quando o arquivo existe.

## Instalação

Instale o pacote via Composer e atualize o Magento:

```bash
composer require eloom/module-risk
bin/magento module:enable Eloom_Risk
bin/magento setup:upgrade
bin/magento cache:flush
```

O guia comum está em [Instalação](/guia/instalacao).

## Configuração

Em **Stores > Configuration > eloom > Risk > Request Limit**, o padrão documentado é 5 tentativas em 60 segundos por e-mail ou telefone, e 10 por IP.

A regra em PHP só executa depois que o PHP-FPM aceita a conexão. Em volume alto, um limite de taxa no NGINX descarta o excesso antes do PHP-FPM. O limite do módulo continua valendo para o tráfego que passa.

As taxas abaixo são um ponto de partida por IP. Ajuste `rate` e `burst` ao volume real do checkout e da assinatura.

```nginx
# nginx.conf, dentro de http { }

limit_req_status 429;
limit_req_log_level warn;

limit_req_zone $binary_remote_addr zone=eloom_risk_customers:10m rate=1r/s;
limit_req_zone $binary_remote_addr zone=eloom_risk_guest_carts:10m rate=10r/s;
limit_req_zone $binary_remote_addr zone=eloom_risk_graphql:10m rate=20r/s;
limit_req_zone $binary_remote_addr zone=eloom_risk_newsletter:10m rate=1r/s;
```

O README do módulo descreve os `map` de URI e o uso de `limit_req` no entry point PHP do sample do Magento. Zona vazia não limita. Se o NGINX estiver atrás de balanceador ou CDN, use o módulo `realip` com os IPs do proxy; não use `X-Forwarded-For` cru como chave.

## Recursos

- Recusa de `placeOrder` quando o limite por e-mail, telefone ou IP é excedido
- Contagem complementar no NGINX para REST, GraphQL e inscrição na newsletter
- Integração com o módulo Telemetry para registrar a recusa por limite de velocidade

## Changelog

Não há changelog público com entradas além do modelo inicial.

## Links

- [Código fonte](https://github.com/eloom/module-risk)
- [Packagist](https://packagist.org/packages/eloom/module-risk)
- [Homepage do pacote](https://eloom.tech/risk)
- Suporte: `suporte@eloom.com.br`
