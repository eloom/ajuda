---
title: "Jadlog"
description: "Cotação e rastreamento Jadlog para Magento"
---

# Jadlog

Frete Jadlog no Magento 2: cotação no checkout e consulta de rastreamento. A loja usa a API Jadlog 2.3 com o token do lojista. O método vem desativado por padrão.

- Pacote Composer: `eloom/module-jadlog`
- Módulo Magento: `Eloom_Jadlog`
- Carrier: `eloom_jadlog`
- Sequence: `Magento_Store`, `Magento_Catalog`, `Magento_Directory`, `Magento_Shipping`, `Magento_Quote`
- Licença: `OSL-3.0`, `AFL-3.0`

O pacote depende de [Core](/modulos/core).

Modalidades disponíveis:

| Código | Modalidade |
| --- | --- |
| `3` | Pacote |
| `4` | Rodoviário |
| `5` | Econômico |
| `6` | Documento |
| `14` | Emergencial |

O código do método no Magento é o id da modalidade Jadlog.

## Requisitos

- `php` `~8.4`
- `magento/framework` `103.0.*`
- `eloom/sdk-jadlog-php` `dev-main`
- `eloom/module-core` `dev-main`
- `eloom/sdk-enum-php` `dev-main`

Os requisitos acima vêm do `composer.json` atual do pacote, quando o arquivo existe.

Também são necessários:

- Token da API Jadlog (**Token de Acesso do Lojista**)
- CNPJ com 14 caracteres
- CEP de origem em **Lojas > Configuração > Vendas > Configurações de envio > Origem**
- Peso e dimensões dos produtos

## Instalação

Instale a dependência elOOm, o pacote Jadlog e atualize o Magento:

```bash
composer require eloom/module-core eloom/module-jadlog
bin/magento module:enable Eloom_Core Eloom_Jadlog
bin/magento setup:upgrade
bin/magento cache:flush
```

Em produção, compile o código e publique os arquivos estáticos:

```bash
bin/magento setup:di:compile
bin/magento setup:static-content:deploy
bin/magento cache:flush
```

O guia comum está em [Instalação](/guia/instalacao). Teste em homologação antes de usar na loja.

Informe o CEP de origem antes de cotar. A cotação usa esse valor.

## Configuração

No administrador: **Lojas > Configuração > Vendas > Métodos de entrega > Jadlog**.

O método vem **desabilitado**. Habilite depois de gravar o token, o CNPJ e as modalidades.

### Método

| Campo | Uso |
| --- | --- |
| Habilitado no Checkout | Padrão Não. Quando Sim, o checkout coleta as tarifas Jadlog. |
| Título | Padrão `Jadlog`. Título do carrier no checkout e no rastreamento. |
| Nome do Método | Padrão `Jadlog`. Gravado na configuração. |

### Credenciais

Grupo **Credenciais**:

| Campo | Uso |
| --- | --- |
| Token de Acesso do Lojista | Token da API Jadlog. Obrigatório. Gravado criptografado. |
| CNPJ | CNPJ do tomador. A cotação atual exige 14 caracteres. |

Não grave token ou CNPJ em log, ticket ou exemplo.

### Transportadora

Grupo **Configurações da Transportadora**:

| Campo | Uso |
| --- | --- |
| Modalidade | Modalidades cotadas. Sem seleção, a cotação falha. |
| Modalidade com entrega gratuita | Modalidade que pode sair com preço `0`. Padrão Nenhum. |
| Valor máximo p/ frete grátis | Teto do preço da modalidade. Padrão `0`. |
| Exibir prazo de entrega | Padrão Sim. Inclui o prazo no título do método. |
| Mensagem do prazo de entrega | Padrão `%s - Até %d dia(s) úteis`. |
| Extra Deadline | Dias somados ao prazo da Jadlog. Padrão `0`. |
| Taxa Extra | Não, Percentual ou Valor fixo. Padrão Não. |
| Valor/Percentual da Taxa Extra | Valor da taxa. Padrão `0`. Aceita só dígitos. |

### Configurações de Rastreamento

Grupo **Configurações de Rastreamento**:

| Campo | Uso |
| --- | --- |
| Rastrear por | Campo enviado na consulta. Padrão `shipmentId`. |

Opções de **Rastrear por**:

| Valor | Uso |
| --- | --- |
| `cte` | Número de rastreamento Jadlog. |
| `shipmentId` | Número Jadlog específico para o cliente. |
| `codigo` | ID da solicitação. |
| `pedido` | Número do pedido do cliente. |

O número informado no envio do Magento precisa ser o identificador escolhido nesta configuração.

### Dimensões e atributos

Grupo **Configurações de Dimensões**:

| Campo | Uso |
| --- | --- |
| Altura padrão (cm) | Padrão `10`. Usado quando o atributo de altura está vazio ou inválido. |
| Largura padrão (cm) | Padrão `30`. Usado quando o atributo de largura está vazio ou inválido. |
| Comprimento padrão (cm) | Padrão `30`. Usado quando o atributo de comprimento está vazio ou inválido. |

Grupo **Configurações de Atributos**:

| Campo | Uso |
| --- | --- |
| Largura | Atributo de largura. Padrão `volume_largura`. |
| Altura | Atributo de altura. Padrão `volume_altura`. |
| Comprimento | Atributo de comprimento. Padrão `volume_comprimento`. |

As dimensões entram no cálculo do peso cubado, em centímetros.

### Método no checkout

Grupo **Configurações do Método**:

| Campo | Uso |
| --- | --- |
| Exibir Método Quando Não Aplicável | Padrão Não. Quando Sim, o checkout mostra a mensagem de erro do carrier. |
| Ordem de Classificação | Padrão `15`. |

## Cotação no checkout

1. O Magento consulta a Jadlog se o carrier estiver ativo.
2. Destino fora do Brasil fica indisponível.
3. CEP de origem e de destino precisam ter 8 dígitos.
4. O peso cobrado é o maior entre o peso real em kg e o volume dividido por `5000`. Peso em libras é convertido para kg. Itens virtuais e downloadable ficam de fora.
5. O valor declarado é o valor do pacote convertido para BRL.
6. A loja cota as modalidades selecionadas.
7. Cada tarifa válida vira um método no checkout. O custo é o valor da Jadlog convertido para a moeda base da loja. O preço aplica a taxa extra: percentual sobre o custo, valor fixo somado, ou o próprio custo.
8. Frete grátis zera o preço só quando a regra do Magento marca frete grátis, a modalidade coincide com **Modalidade com entrega gratuita** e o preço é menor que **Valor máximo p/ frete grátis**. Com teto `0`, o preço permanece.
9. Com **Exibir prazo de entrega** ativo, o título do método usa a mensagem configurada, o nome da modalidade e o prazo da Jadlog mais o prazo extra.

Sem modalidade, token ou CNPJ válido, a cotação falha. Falha de API ou de conversão de moeda também impede a tarifa. Com **Exibir Método Quando Não Aplicável** = Sim, o checkout mostra a mensagem do carrier. Com Não, o método some.

## Rastreamento

O carrier informa que o rastreamento está disponível. A consulta usa o token da loja e o campo escolhido em **Rastrear por**.

O Magento recebe o número consultado, o título do carrier, o status atual, o peso em kg quando a API devolve um número e o histórico de eventos. Cada evento pode trazer atividade, unidade, data e hora.

Falha na consulta devolve o erro de rastreamento do Magento.

Depois do checkout, gere o envio na Jadlog e informe no Magento o identificador escolhido em **Rastrear por**.

## Avisos para o lojista

### CNPJ

O comentário do campo **CNPJ** diz que o campo é obrigatório só para tabela contratada. A cotação atual exige CNPJ com 14 caracteres.

### Pedido na Jadlog

O módulo cota o frete e consulta o rastreamento. Inclusão de pedido Jadlog, cancelamento, coleta, DACTE e QR Code ficam de fora. Gere o envio na Jadlog e use o rastreamento no Magento.

### Modalidade

Sem modalidade selecionada, a cotação falha. Escolha ao menos uma modalidade em **Configurações da Transportadora**.

### Nome do Método

**Nome do Método** é gravado e fica de fora do título da cotação. O checkout usa **Título** e o nome da modalidade.

### Dimensões

As dimensões entram só no peso cubado. A cotação envia o peso cobrado.

### Taxa extra

**Valor/Percentual da Taxa Extra** aceita só dígitos.

## Recursos

- Cinco modalidades Jadlog no checkout
- Peso cubado com atributos do produto ou dimensões padrão
- Conversão do valor declarado e do frete entre a moeda base da loja e BRL
- Taxa extra percentual ou fixa
- Prazo de entrega com dias extras
- Frete grátis por modalidade
- Rastreamento por `cte`, `shipmentId`, `codigo` ou `pedido`
- Traduções `en_US` e `pt_BR`

## Changelog

## 1.0.0
### 20/12/2026

1. [](#new)
    * Versão inicial do módulo `Eloom_Jadlog` para Magento 2.4.9, PHP `~8.4` e API Jadlog 2.3.

2. [](#add)
    * Configuração do carrier: token criptografado, CNPJ, modalidades, dimensões, atributos, prazo, taxa extra e frete grátis.
    * Cotação no checkout via SDK (`POST /embarcador/api/frete/valor`), com CEP de origem, destino no Brasil e lotes de até 3 modalidades.
    * Peso cobrado pelo maior valor entre peso real em kg e volume/5000, com dimensões dos atributos do produto ou defaults.
    * Conversão do valor declarado e do frete entre a moeda base da loja e BRL.
    * Taxa extra percentual ou fixa, prazo de entrega com dias extras e frete grátis por modalidade.
    * Rastreamento via SDK (`POST /embarcador/api/tracking/consultar`) por `cte`, `shipmentId`, `codigo` ou `pedido`.
    * Traduções `en_US` e `pt_BR`.
    * Regras para agentes de IA em `AGENTS.md` e `magento-ai-standards/`.

## Links

- [Código fonte](https://github.com/eloom/module-jadlog)
- [Packagist](https://packagist.org/packages/eloom/module-jadlog)
- [Homepage do pacote](https://eloom.com.br/)
- [API Jadlog](https://integracoes.jadlog.com.br/integracao-por-api/)
- [Documento API Jadlog 2.3](https://integracoes.jadlog.com.br/wp-content/uploads/2026/04/API-JADLOG_v2.3-1-5.pdf)
- Suporte: `ajuda@eloom.com.br`
