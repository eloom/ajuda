---
title: "Telemetry"
description: "OpenTelemetry para módulos Magento"
---

# Telemetry

::: warning Documentação parcial: esta página usa o material público já disponível no repositório. Algumas seções ainda podem estar incompletas.
:::

Envio de métricas e logs dos módulos Magento para um collector OpenTelemetry, no protocolo OTLP. O Grafana lê esse collector (Alloy, Agent ou o gateway OTLP do Grafana Cloud).

- Pacote Composer: `eloom/module-telemetry`
- Módulo Magento: `Eloom_Telemetry`
- Sequence: `Magento_Store`, `Magento_Config`
- Licença: `OSL-3.0`, `AFL-3.0`

## Requisitos

- `php` `~8.4`
- `magento/framework` `103.0.*`
- `open-telemetry/sdk` `^1.17`
- `open-telemetry/exporter-otlp` `^1.6`

Os requisitos acima vêm do `composer.json` atual do pacote, quando o arquivo existe.

## Instalação

Instale o pacote via Composer e atualize o Magento:

```bash
composer require eloom/module-telemetry
bin/magento module:enable Eloom_Telemetry
bin/magento setup:upgrade
bin/magento cache:flush
```

O guia comum está em [Instalação](/guia/instalacao).

O Composer precisa aceitar os plugins que o SDK registra:

```bash
composer config allow-plugins.php-http/discovery true
composer config allow-plugins.tbachert/spi true
```

`Eloom_Telemetry` não depende de `Eloom_Core`. Um módulo que for emitir sinal declara `eloom/module-telemetry` no Composer e `Eloom_Telemetry` na `sequence`.

## Configuração

O módulo não tem tela de emissão no admin. Em **Stores > Configuration > elOOm > Telemetry**, o grupo **Grafana** tem o campo **Datasource**, com os valores `DEV`, `HML` e `PRD`. O padrão é `DEV`. Cada métrica e cada log saem com o atributo `grafana.datasource`.

No mesmo grupo ficam **URL**, **User** e **Password** da API HTTP do Grafana. A senha é gravada criptografada. Sem URL, usuário e senha o módulo não chama a API. A exportação OTLP não usa esse par: o collector continua em `OTEL_EXPORTER_OTLP_HEADERS`.

As variáveis de exportação são as do OpenTelemetry, lidas do ambiente do PHP. Sem `OTEL_EXPORTER_OTLP_ENDPOINT`, as chamadas não exportam nada e o fluxo da loja segue igual.

| Variável | Papel |
| --- | --- |
| `OTEL_EXPORTER_OTLP_ENDPOINT` | Liga a exportação. O SDK acrescenta `/v1/metrics` e `/v1/logs`. |
| `OTEL_EXPORTER_OTLP_PROTOCOL` | `http/protobuf` quando a variável não existe. `http/json` também serve. |
| `OTEL_EXPORTER_OTLP_HEADERS` | Cabeçalhos do collector. |
| `OTEL_SERVICE_NAME` | Nome do serviço no resource. O módulo usa `magento` quando a variável não existe. |
| `OTEL_EXPORTER_OTLP_TIMEOUT` | Timeout HTTP, em milissegundos. O módulo usa `1000` quando a variável não existe. |

O protocolo usado por este módulo é HTTP (`http/protobuf` ou `http/json`). gRPC não entra na instalação.

No pool do PHP-FPM, declare as variáveis quando `clear_env` estiver ativo. Cron e outros comandos `bin/magento` em CLI podem receber as mesmas chaves em `app/etc/env.php`, no grupo `otel`. Variáveis já definidas no ambiente do processo têm prioridade.

Cada loja precisa da própria pool PHP-FPM quando o `service.name` deve ser distinto. Recarregue o PHP-FPM depois de alterar a pool.

## Recursos

Outros módulos injetam `Eloom\Telemetry\Api\MetricsInterface` e `Eloom\Telemetry\Api\LogsInterface`. A métrica só entra na fila. O SDK PHP sobe na primeira chamada de log, ou no shutdown quando o request só registrou métrica.

`increment`, `histogram`, `gauge` e `upDown` enfileiram pontos no meter `eloom.telemetry`. `info`, `warning` e `error` gravam logs. Atributos aceitam `string`, `int`, `float` e `bool`. E-mail, telefone, IP e outros dados pessoais ficam de fora do sinal.

Falha de exportação gera warning no logger do Magento e não interrompe o checkout nem o cron. Traces não são configurados.

## Changelog

## 1.0.0
### 17/08/2021

1. [](#new)
    * Versão inicial.

## Links

- [Código fonte](https://github.com/eloom/module-telemetry)
- [Packagist](https://packagist.org/packages/eloom/module-telemetry)
- [Homepage do pacote](https://eloom.tech)
- Suporte: `suporte@eloom.com.br`
