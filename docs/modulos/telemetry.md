---
title: "Telemetry"
description: "Observabilidade da loja Magento: métricas e logs no Grafana"
---

# Telemetry

Observabilidade da loja Magento. Os módulos elOOm registram o que acontece na operação — pedido aceito ou recusado, webhook recebido, feed gerado, NF-e sincronizada — e o Telemetry envia esses sinais a um collector OpenTelemetry. O Grafana lê o collector e mostra o resultado no dashboard **Loja Virtual**.

O cliente da loja não vê tela nova no checkout. A operação acompanha a loja no Grafana. Checkout, cron e admin seguem iguais se o collector estiver fora. Sem o endereço do collector, a loja funciona e nada é exportado.

- Pacote Composer: `eloom/module-telemetry`
- Módulo Magento: `Eloom_Telemetry`
- Sequence: `Magento_Store`, `Magento_Config`
- Licença: `OSL-3.0`, `AFL-3.0`

O detalhe dos painéis, a importação do dashboard e as consultas estão em [Dashboard Loja Virtual](/modulos/telemetry/grafana).

## Para o lojista

Esta seção é para quem opera a loja. Instalação, collector e interfaces PHP estão nas seções técnicas abaixo.

### O que o módulo faz

Pagamento, Risk, feeds, Meta Ads e Bling emitem eventos da loja. O Telemetry junta esses eventos e envia ao collector. O Grafana transforma o envio em painéis.

A loja continua vendendo se o Grafana ou o collector estiverem indisponíveis. O acompanhamento é que fica sem dados novos.

### O que aparece no admin

Em **Lojas > Configuração > elOOm > Telemetry** (no admin em inglês: **Stores > Configuration > elOOm > Telemetry**):

| Campo | Uso |
| --- | --- |
| Versão instalada | Versão do módulo gravada no Magento. |
| Documentação | Link para esta página. |
| Datasource | Ambiente desta instalação: **DEV**, **HML** ou **PRD**. No admin em português: Desenvolvimento, Homologação e Produção. Padrão **DEV**. |
| URL | Endereço do Grafana, sem caminho. No Docker local: `http://127.0.0.1:3000`. |
| Usuário | Usuário da API HTTP do Grafana. |
| Senha | Senha da API HTTP do Grafana. Gravada criptografada. |

O datasource marca cada métrica e cada log com o ambiente. URL, usuário e senha servem para o Magento consultar a API do Grafana. A exportação para o collector usa as variáveis OpenTelemetry do servidor.

### O que dá para acompanhar

O dashboard **Loja Virtual** reúne, por loja:

| Área | O que a operação vê |
| --- | --- |
| Conversão de pagamento | Pedidos Pagar.me com sucesso ou falha, por cartão, boleto e PIX. |
| Chamadas HTTP | Volume e falhas das chamadas à API Pagar.me. |
| Webhooks | Notificações Pagar.me aceitas ou recusadas, e o processamento no cron. |
| Cron Pagar.me | Execuções de webhook e de expiração de boleto/PIX. |
| Vendas bloqueadas | Recusas de pedido pelo limite do Risk, por e-mail, telefone ou IP. |
| Product Feeds | Geração dos feeds (Google Shopping e demais canais) e quantidade de produtos no último arquivo. |
| Meta Ads | Sincronização de catálogo: sucesso, falha e itens ignorados. |
| Bling NF-e | Sincronização de notas: sucesso, falha e notas ainda sem chave. |
| Bling Carrier | Rastreio e envio: sucesso, falha, pendente e ignorado. |

No Grafana, o seletor de fuso do painel precisa estar em `America/Sao_Paulo`. Com o painel em UTC, a hora aparece três horas à frente.

Como ler cada painel: [Dashboard Loja Virtual](/modulos/telemetry/grafana).

### Privacidade

E-mail, telefone, IP e outros dados pessoais ficam de fora do sinal. O Risk, por exemplo, envia o tipo do sujeito (`email`, `phone` ou `ip`) e um hash, sem o valor original.

### O que a loja precisa ter

- Magento Open Source ou Adobe Commerce 2.4.9
- PHP 8.4
- Um collector OpenTelemetry com OTLP HTTP (Alloy, Agent, Grafana Cloud ou o collector do ambiente de desenvolvimento)
- Grafana com datasource Prometheus, para o dashboard **Loja Virtual**

Sem o endpoint do collector, o Magento segue vendendo e o Grafana fica sem dados novos desta loja.

## Requisitos

| Componente | Versão |
| --- | --- |
| PHP | `~8.4` |
| magento/framework | `103.0.*` |
| Magento Open Source / Adobe Commerce | 2.4.9 (`magento/framework` `103.0.*`) |
| open-telemetry/sdk | `^1.17` |
| open-telemetry/exporter-otlp | `^1.6` |

O `composer.json` do pacote é a referência de compatibilidade. `Eloom_Telemetry` declara sequência com `Magento_Store` e `Magento_Config`. O módulo não depende de `Eloom_Core`.

O exportador HTTP usa o cliente PSR-18 que o `php-http/discovery` encontrar. O Magento já traz o Guzzle. Em produção, a extensão [protobuf](https://github.com/protocolbuffers/protobuf/tree/main/php) deixa a serialização mais barata. Sem ela, o pacote `google/protobuf`, puxado pelo exportador, faz o mesmo trabalho em PHP.

O protocolo usado por este módulo é HTTP (`http/protobuf` ou `http/json`). gRPC fica de fora: o pacote `open-telemetry/transport-grpc` não entra na instalação.

## Instalação

O Composer precisa aceitar os plugins que o SDK registra. Na raiz da loja:

```bash
composer config allow-plugins.php-http/discovery true
composer config allow-plugins.tbachert/spi true
composer require eloom/module-telemetry
bin/magento module:enable Eloom_Telemetry
bin/magento setup:upgrade
bin/magento cache:flush
```

Em produção, compile o código:

```bash
bin/magento setup:di:compile
bin/magento cache:flush
```

O guia comum está em [Instalação](/guia/instalacao). Teste o módulo em homologação antes de produção.

Enquanto o pacote não estiver no repositório privado, aponte um repositório `path` no `composer.json` da loja:

```json
{
  "repositories": [
    {
      "type": "path",
      "url": "/caminho/para/module-telemetry-source"
    }
  ]
}
```

Um módulo que for emitir sinal declara a dependência no próprio `composer.json` (`eloom/module-telemetry`) e em `etc/module.xml`:

```xml
<sequence>
    <module name="Eloom_Telemetry"/>
</sequence>
```

## Configuração

### Grafana

Em **Lojas > Configuração > elOOm > Telemetry**, o grupo **Grafana** tem o campo **Datasource**. No admin os rótulos são **DEV**, **HML** e **PRD**. Os valores gravados são `dev`, `hml` e `prd`. O padrão, em `etc/config.xml`, é `dev`.

A escolha é da instalação (escopo Default Config). Cada métrica e cada log saem com o atributo de resource `grafana.datasource`. No Prometheus o rótulo é `grafana_datasource`. Um valor fora dessa lista volta para `dev`. A alteração vale no request seguinte: o SDK sobe uma vez nesse request e fica com o resource daquele processo.

No mesmo grupo ficam **URL**, **User** e **Password**. São as credenciais da API HTTP do Grafana, as mesmas do Docker Compose: `GRAFANA_ADMIN_USER` e `GRAFANA_ADMIN_PASSWORD` (`GF_SECURITY_ADMIN_USER` e `GF_SECURITY_ADMIN_PASSWORD` no serviço `grafana`). A senha é gravada criptografada. A URL não leva caminho, usuário nem senha. No Docker local, a URL no host é `http://127.0.0.1:3000`.

Com URL, User e Password preenchidos, a chamada usa o admin. Com os três vazios, o módulo lê o ambiente do PHP: `GRAFANA_URL`, `GRAFANA_ADMIN_USER` e `GRAFANA_ADMIN_PASSWORD`. Admin incompleto (um ou dois campos) falha com `Eloom_Telemetry Grafana API credentials are incomplete.` Admin e ambiente vazios geram `Eloom_Telemetry Grafana API is not configured.`

O acesso anônimo do Grafana permanece desligado. A chamada sai com `Authorization: Basic`, o Base64 de `usuário:senha`. Sem usuário e senha o módulo não chama a API. A exportação OTLP usa `OTEL_EXPORTER_OTLP_HEADERS` no collector.

O relógio de métricas e logs é `America/Sao_Paulo`. O OTLP grava esse instante em nanossegundos Unix: é o mesmo momento, lido no fuso de São Paulo.

### Collector

As variáveis são as do OpenTelemetry, lidas do ambiente do PHP (`getenv` e `$_SERVER`). Antes do SDK subir, o módulo aplica a chave `otel` de `app/etc/env.php` só para nomes que o processo ainda não tem (útil no cron em CLI, onde o PHP-FPM não injeta `env[OTEL_*]`).

No pool do PHP-FPM, `clear_env` some com o ambiente do sistema. Declare cada variável no pool:

```ini
env[OTEL_EXPORTER_OTLP_ENDPOINT] = http://alloy:4318
env[OTEL_EXPORTER_OTLP_PROTOCOL] = http/protobuf
env[OTEL_SERVICE_NAME] = magento
env[OTEL_EXPORTER_OTLP_TIMEOUT] = 1000
```

| Variável | Papel |
| --- | --- |
| `OTEL_EXPORTER_OTLP_ENDPOINT` | Liga a exportação. O SDK acrescenta `/v1/metrics` e `/v1/logs`. Sem ela, métricas e logs ficam no processo e somem no fim do request. |
| `OTEL_EXPORTER_OTLP_PROTOCOL` | `http/protobuf` quando a variável não existe. `http/json` também serve. |
| `OTEL_EXPORTER_OTLP_HEADERS` | Cabeçalhos do collector. No Grafana Cloud: `Authorization=Basic <token>`. Vários cabeçalhos separam-se por vírgula, no formato `chave=valor`. |
| `OTEL_SERVICE_NAME` | Nome do serviço no resource. O módulo usa `magento` quando a variável não existe. |
| `OTEL_EXPORTER_OTLP_TIMEOUT` | Timeout HTTP, em milissegundos. O módulo usa `1000` quando a variável não existe. |
| `OTEL_EXPORTER_OTLP_METRICS_ENDPOINT`, `OTEL_EXPORTER_OTLP_LOGS_ENDPOINT`, `OTEL_EXPORTER_OTLP_METRICS_PROTOCOL`, `OTEL_EXPORTER_OTLP_LOGS_PROTOCOL`, `OTEL_EXPORTER_OTLP_METRICS_TIMEOUT`, `OTEL_EXPORTER_OTLP_LOGS_TIMEOUT` | Ajustes por sinal, lidos pelo SDK. A exportação só começa se `OTEL_EXPORTER_OTLP_ENDPOINT` existir. |

Há uma tentativa HTTP por sinal, sem retry. O worker espera no máximo o timeout se o collector não responder. No PHP-FPM, `fastcgi_finish_request()` devolve a resposta ao cliente antes desse envio.

O resource também aceita `OTEL_RESOURCE_ATTRIBUTES`, no formato do SDK (`chave=valor,chave2=valor2`).

### Uma pool PHP-FPM por loja

`OTEL_EXPORTER_*` define destino e transporte. A identidade de cada instalação vai em `OTEL_SERVICE_NAME` e `OTEL_RESOURCE_ATTRIBUTES`. Sem `OTEL_SERVICE_NAME`, o módulo grava `service.name=magento` em todas.

Duas instalações na mesma pool saem com o mesmo resource. Cada loja precisa da própria pool. O endpoint pode ser o mesmo; mudam o nome do serviço e os atributos. `OTEL_EXPORTER_OTLP_HEADERS` diferente só separa backends (outro token, outro stack) e não vira atributo no Grafana.

Loja A:

```ini
env[OTEL_EXPORTER_OTLP_ENDPOINT] = http://alloy:4318
env[OTEL_EXPORTER_OTLP_PROTOCOL] = http/protobuf
env[OTEL_EXPORTER_OTLP_TIMEOUT] = 1000
env[OTEL_SERVICE_NAME] = loja-a
env[OTEL_RESOURCE_ATTRIBUTES] = deployment.environment=production,service.namespace=magento
```

Loja B:

```ini
env[OTEL_EXPORTER_OTLP_ENDPOINT] = http://127.0.0.1:4318
env[OTEL_EXPORTER_OTLP_PROTOCOL] = http/protobuf
env[OTEL_EXPORTER_OTLP_TIMEOUT] = 1000
env[OTEL_SERVICE_NAME] = magento-dev
env[OTEL_RESOURCE_ATTRIBUTES] = deployment.environment=production,service.namespace=magento
```

No Grafana, agrupe e filtre por `service.name` (`loja-a`, `loja-b`), o valor de `OTEL_SERVICE_NAME`, e por `grafana.datasource` (`dev`, `hml` ou `prd`), o valor escolhido em Lojas > Configuração. No Prometheus esse atributo é o rótulo `grafana_datasource`. Valores com vírgula ou `=` quebram o formato de `OTEL_RESOURCE_ATTRIBUTES`. Use códigos simples (`loja-a`, `production`).

Depois de alterar a pool, recarregue o PHP-FPM. O SDK sobe uma vez por processo e fica com o ambiente daquele processo.

Cron e outros comandos `bin/magento` em CLI não herdam a pool. Replique as mesmas variáveis em `app/etc/env.php`:

```php
'otel' => [
    'OTEL_EXPORTER_OTLP_ENDPOINT' => 'http://127.0.0.1:4318',
    'OTEL_EXPORTER_OTLP_PROTOCOL' => 'http/protobuf',
    'OTEL_SERVICE_NAME' => 'magento-249',
    'OTEL_EXPORTER_OTLP_TIMEOUT' => '1000',
],
```

Variáveis já definidas no ambiente do processo têm prioridade sobre `otel`.

A loja é o `service.name` do resource. No Prometheus o rótulo é `service_name`. O dashboard **Loja Virtual** filtra por esse rótulo.

### Desenvolvimento local (magento-bootstrap-dev)

No repositório **magento-bootstrap-dev** (`docker compose up -d`) há o serviço `otel-collector`, com OTLP HTTP em **`http://127.0.0.1:4318`** no host (porta ligada só ao loopback). É o destino indicado para Magento rodando com PHP-FPM fora do Docker.

No pool PHP-FPM da loja local:

```ini
env[OTEL_EXPORTER_OTLP_ENDPOINT] = http://127.0.0.1:4318
env[OTEL_EXPORTER_OTLP_PROTOCOL] = http/protobuf
env[OTEL_SERVICE_NAME] = magento-dev
env[OTEL_EXPORTER_OTLP_TIMEOUT] = 1000
env[GRAFANA_URL] = http://127.0.0.1:3000
env[GRAFANA_ADMIN_USER] = admin
env[GRAFANA_ADMIN_PASSWORD] = admin
```

`GRAFANA_ADMIN_USER` e `GRAFANA_ADMIN_PASSWORD` repetem o `.env` do Compose. `GRAFANA_URL` é o Grafana publicado no host. Com os três campos preenchidos em Lojas > Configuração, o ambiente é ignorado. A exportação OTLP segue as variáveis `OTEL_*`.

Valide a exportação com `docker compose logs -f otel-collector` no projeto bootstrap: o collector imprime métricas e logs com o exporter `debug`. As métricas seguem para o Prometheus do mesmo compose e aparecem no datasource Prometheus do Grafana. O contador `eloom.risk.place_order.limit_exceeded` é consultado como `eloom_risk_place_order_limit_exceeded_total`. Passo a passo e opção para PHP em container na rede Compose estão no README do magento-bootstrap-dev.

## Uso pelas equipes técnicas

Outros módulos injetam `Eloom\Telemetry\Api\MetricsInterface`, `Eloom\Telemetry\Api\LogsInterface` e, para a API HTTP do Grafana, `Eloom\Telemetry\Api\GrafanaClientInterface`. A métrica só entra na fila. O SDK PHP sobe na primeira chamada de log, ou no shutdown quando o request só registrou métrica.

O Magento entrega a mesma instância de SDK para métricas e logs no request.

```php
public function __construct(
    private \Eloom\Telemetry\Api\MetricsInterface $metrics,
    private \Eloom\Telemetry\Api\LogsInterface $telemetryLogs,
) {
}

public function record(string $subjectType, string $valueHash): void
{
    $this->metrics->increment('eloom.risk.place_order.limit_exceeded', [
        'subject_type' => $subjectType,
        'value_hash' => $valueHash,
    ], 1, '{attempt}');
    $this->telemetryLogs->info('Eloom_Risk refused place order.', [
        'subject_type' => $subjectType,
        'value_hash' => $valueHash,
    ]);
}
```

`increment(string $name, array $attributes = [], int $value = 1, string $unit = '1')` enfileira um incremento. A chamada não monta o SDK e não espera o collector. Nome vazio ou valor menor que 1 é ignorado. A unidade OpenTelemetry vai no quarto argumento (`{attempt}`, `1`, `By`). No shutdown o callback de um observable counter informa a soma daquele nome, unidade e atributos.

`histogram(string $name, int|float $value, array $attributes = [], string $unit = '1', array $boundaries = [])` enfileira uma observação. Duração e tamanho cabem aqui: o chamador mede o intervalo e passa o número. Nome vazio ou valor não finito é ignorado. Zero e negativo passam. `$boundaries` pede os limites `ExplicitBucketBoundaries`, em ordem estritamente crescente (`[0.05, 0.1, 0.25, 0.5, 1]`). Lista vazia, valor não numérico ou ordem quebrada deixa os buckets padrão do SDK. Os limites valem na primeira observação daquele nome e unidade. A especificação não tem histograma assíncrono: no shutdown o módulo grava cada observação e só então exporta. No Prometheus a série sai como `_bucket`, `_sum` e `_count`.

`gauge(string $name, int|float $value, array $attributes = [], string $unit = '1')` enfileira o valor absoluto. Estoque, fila e memória lidos na hora. Nome vazio ou valor não finito é ignorado. Zero e negativo passam. No shutdown o callback de um observable gauge informa o último valor daquele nome, unidade e atributos. O ponto é a amostra daquele request; o processo não guarda o valor para o seguinte.

`upDown(string $name, int|float $value, array $attributes = [], string $unit = '1')` enfileira um delta. Item que entra (`1`) e item que sai (`-1`). Nome vazio, zero ou valor não finito é ignorado. Negativo passa. No shutdown o callback de um observable up-down counter informa a soma dos deltas. Soma zero não sai. O Prometheus trata a série como gauge.

Os quatro ficam no meter `eloom.telemetry`. Atributos seguem a mesma regra.

`info`, `warning` e `error` gravam um log com essa severidade. O corpo é a mensagem. As chaves do contexto viram atributos.

Atributos e contexto aceitam `string`, `int`, `float` e `bool`. Chave vazia, chave numérica, `null`, array, objeto e float não finito são descartados. O atributo `job` é renomeado para `cron` quando `cron` ainda não existe: o exporter Prometheus reserva `job` para `service.name`, e o mesmo nome num atributo da série faz o collector descartar a métrica. E-mail, telefone, IP e outros dados pessoais ficam de fora do sinal; o chamador envia o identificador que já puder ir para o Grafana (no Risk, o hash).

O `Eloom_Risk` usa esse par na recusa de `placeOrder` por limite de velocidade (`reason = velocity`): contador `eloom.risk.place_order.limit_exceeded`, unidade `{attempt}`, atributos `subject_type` (`email`, `phone` ou `ip`) e `value_hash`. A loja entra pelo `service.name`.

`Eloom\Telemetry\Api\GrafanaClientInterface` chama a API HTTP do Grafana com o usuário e a senha configurados. O caminho começa em `/api/`. `get` e `post` devolvem o JSON decodificado. Falha de rede, status fora de 2xx, JSON inválido ou caminho recusado devolvem `null` e um warning; a exceção não segue para a loja. O timeout é de 5 segundos, sem seguir redirecionamento.

```php
public function __construct(
    private \Eloom\Telemetry\Api\GrafanaClientInterface $grafana,
) {
}

public function dashboard(): ?array
{
    return $this->grafana->get('/api/dashboards/uid/loja-virtual');
}
```

## O que acontece no request

1. Uma chamada de métrica válida só entra na fila e registra o shutdown. Ela não monta o SDK e não fala com o collector.
2. A primeira chamada de log lê o ambiente e monta meter e logger. O log entra numa fila e não sai na hora da chamada.
3. No shutdown o SDK sobe, se ainda não subiu. Os callbacks assíncronos informam contador, gauge e up-down counter. O histograma é gravado nessa hora. No PHP-FPM, `fastcgi_finish_request()` já devolveu a resposta.
4. O envio HTTP sai nesse shutdown. Collector inacessível, timeout ou resposta de erro geram o warning `Eloom_Telemetry export failed.` no logger do Magento. A exceção não volta para o checkout nem para o cron.

Falha ao montar o SDK gera `Eloom_Telemetry SDK is unavailable.` Falha ao registrar um ponto gera `Eloom_Telemetry could not record a metric.` ou `Eloom_Telemetry could not record a log.` O request continua.

Cada processo PHP exporta só o que aquele request acumulou. Um contador de `1` por request é um ponto novo, com o intervalo daquele processo. Cardinalidade alta (um hash ou um IP por série) multiplica as séries no Grafana. O `service.name` e os atributos estáveis (`subject_type`) são o agrupamento barato. O hash entra quando a série precisa identificar o sujeito.

## Limitações

- Traces não são configurados. `OTEL_PHP_AUTOLOAD_ENABLED` não é necessário: o módulo não usa o autoload global do SDK.
- Há uma tentativa HTTP por sinal, sem retry.
- Cada processo PHP exporta só o que aquele request acumulou.
- Cardinalidade alta (um hash ou um IP por série) multiplica as séries no Grafana.
- gRPC não entra na instalação. O protocolo é HTTP (`http/protobuf` ou `http/json`).
- Sem `OTEL_EXPORTER_OTLP_ENDPOINT`, métricas e logs ficam no processo e somem no fim do request.

## Changelog

## 1.0.0
### 20/12/2026

1. [](#new)
    * Versão inicial do módulo `Eloom_Telemetry` para Magento 2.4.9, PHP `~8.4` e exportação OTLP/HTTP de métricas e logs.

2. [](#add)
    * Exportação OTLP/HTTP de métricas e logs, SDK no shutdown e fail-safe sem `OTEL_EXPORTER_OTLP_ENDPOINT`.
    * Interfaces de métricas (`increment`, `histogram`, `gauge`, `upDown`), logs (`info`, `warning`, `error`) e cliente HTTP do Grafana.
    * Admin em **Stores > Configuration > elOOm > Telemetry**: versão instalada, documentação, datasource e credenciais Grafana.
    * Relógio `America/Sao_Paulo`, timeout HTTP de 1000 ms e uma tentativa HTTP por sinal, sem retry.
    * Leitura das variáveis `OTEL_*` do ambiente PHP e da chave `otel` em `app/etc/env.php`.
    * Documentação do dashboard **Loja Virtual**.
    * Tradução `pt_BR`.

## Links

- [Dashboard Loja Virtual](/modulos/telemetry/grafana)
- [JSON do dashboard](/grafana/loja-virtual.json)
- [Código fonte](https://github.com/eloom/module-telemetry-source)
- [Packagist](https://packagist.org/packages/eloom/module-telemetry)
- [Homepage do pacote](https://eloom.com.br)
- Suporte: `ajuda@eloom.com.br`
