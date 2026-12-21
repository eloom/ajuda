---
title: "Correios Frete"
description: "Cotação e rastreamento Correios para Magento"
---

# Correios Frete

Frete Correios no Magento 2: cotação no checkout e consulta de rastreamento. A loja usa as APIs REST de token, preços e prazos, e a API SRO para o rastreamento. O método vem desativado por padrão.

- Pacote Composer: `eloom/module-correios-frete`
- Módulo Magento: `Eloom_CorreiosFrete`
- Carrier: `eloom_correios`
- Sequence: `Magento_Store`, `Magento_Sales`, `Magento_Quote`, `Magento_SalesRule`
- Licença: `OSL-3.0`, `AFL-3.0`

Serviços disponíveis:

| Código | Serviço | Nome no checkout |
| --- | --- | --- |
| `03050` | SEDEX com contrato | SEDEX |
| `03220` | SEDEX com contrato | SEDEX |
| `04162` | SEDEX com contrato | SEDEX |
| `03140` | SEDEX 12 com contrato | SEDEX 12 |
| `03158` | SEDEX 10 com contrato | SEDEX 10 |
| `03085` | PAC com contrato | PAC |
| `03298` | PAC com contrato | PAC |
| `04669` | PAC com contrato | PAC |
| `04227` | PAC Mini, com contrato | PAC Mini |
| `40126` | SEDEX a Cobrar, com contrato | SEDEX a Cobrar |

O código do método no Magento é o código do serviço dos Correios. Os serviços padrão são `04669` e `04162`.

## Requisitos

- `php` `~8.4`
- `magento/framework` `103.0.*`
- `eloom/sdk-correios-token-php` `dev-main`
- `eloom/sdk-correios-precos-php` `dev-main`
- `eloom/sdk-correios-prazos-php` `dev-main`
- `eloom/sdk-correios-sro-rastro-php` `dev-main`

Os requisitos acima vêm do `composer.json` atual do pacote, quando o arquivo existe.

Também são necessários:

- Usuário, código de acesso e cartão de postagem da API dos Correios
- País de origem da loja e país de destino iguais a Brasil
- CEP de origem em **Lojas > Configuração > Vendas > Configurações de envio > Origem**
- Peso e dimensões dos produtos

## Instalação

Instale o pacote Correios Frete e atualize o Magento:

```bash
composer require eloom/module-correios-frete
bin/magento module:enable Eloom_CorreiosFrete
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

Informe o CEP de origem antes de cotar. A cotação usa esse valor. Na instalação, o módulo cria os atributos `volume_height`, `volume_width` e `volume_length`, no grupo **Frete**, em centímetros.

## Configuração

No administrador: **Lojas > Configuração > Vendas > Métodos de entrega > Correios - Frete**.

O método vem **desabilitado**. Habilite depois de gravar o usuário, o código de acesso, o cartão de postagem e os serviços.

### Método

| Campo | Uso |
| --- | --- |
| Enabled for Checkout | Padrão Não. Quando Sim, o checkout coleta as tarifas dos Correios. |
| Title | Padrão `Correios`. Título do carrier no checkout e no rastreamento. |

### Credenciais

Grupo **Account information**:

| Campo | Uso |
| --- | --- |
| User | Usuário da API dos Correios. |
| Access Code | Código de acesso da API. Gravado criptografado. |
| Postal Card | Número do cartão de postagem. Usado para obter o token. |

Não grave código de acesso, token ou cartão de postagem em log, ticket ou exemplo.

### Serviços

Grupo **Services**:

| Campo | Uso |
| --- | --- |
| Services | Serviços cotados. Padrão `04669` e `04162`. |
| Serviço com entrega gratuita | Serviço que pode sair com preço `0`. Padrão `04669`. |
| Valor máximo p/ frete grátis | Teto do preço do serviço. Padrão `0`. |

### Prazos

Grupo **Prazos**:

| Campo | Uso |
| --- | --- |
| Exibir prazo de entrega | Padrão Sim. Inclui o prazo no título do método. |
| Mensagem do prazo de entrega | Padrão `%s - Até %d dia(s) úteis`. |
| Prazo extra | Dias somados ao prazo dos Correios. Padrão `0`. Aceita só dígitos. |

### Taxas

Grupo **Taxas**:

| Campo | Uso |
| --- | --- |
| Taxa Extra | Não, Em percentual ou Em valor. Padrão Não. |
| Valor/Percentual da Taxa Extra | Valor da taxa. Padrão `0`. Aceita só dígitos. |

### Atributos

Grupo **Attributes**:

| Campo | Uso |
| --- | --- |
| Width Attribute | Atributo de largura. Padrão `volume_width`. |
| Height Attribute | Atributo de altura. Padrão `volume_height`. |
| Length Attribute | Atributo de comprimento. Padrão `volume_length`. |
| Weight Attribute | Atributo de peso. Padrão `weight`. |

### Medidas

Grupo **Medidas**:

| Campo | Uso |
| --- | --- |
| Altura padrão (cm) | Padrão `2`. Usado quando o atributo de altura está vazio. |
| Largura padrão (cm) | Padrão `11`. Usado quando o atributo de largura está vazio. |
| Comprimento padrão (cm) | Padrão `16`. Usado quando o atributo de comprimento está vazio. |
| Peso padrão (cm) | Padrão `1`. Usado quando o atributo de peso está vazio. |

As dimensões entram na cotação em centímetros. O peso entra na cotação na unidade do atributo mapeado.

### Método no checkout

| Campo | Uso |
| --- | --- |
| Show Method if Not Applicable | Padrão Sim. Quando Sim, o checkout mostra a mensagem de erro do carrier. |
| Sort Order | Padrão `15`. |

## Cotação no checkout

1. O Magento consulta os Correios se o carrier estiver ativo.
2. O país de origem da loja e o país de destino precisam ser o Brasil.
3. O CEP de origem precisa ter 8 dígitos. O CEP de destino é normalizado para dígitos.
4. Itens virtuais e compostos ficam de fora. Cada unidade restante entra no pacote.
5. Peso, altura, largura e comprimento vêm dos atributos mapeados. Atributo vazio usa a medida padrão.
6. A loja obtém o token com usuário, código de acesso e cartão de postagem.
7. Cada item do pacote gera uma consulta de preço e uma de prazo para cada serviço selecionado.
8. Cada tarifa retornada vira um método no checkout. O preço usa o valor final dos Correios. A taxa extra aplica percentual sobre o preço ou soma um valor fixo.
9. Frete grátis zera o preço só quando a regra do Magento marca frete grátis, o serviço coincide com **Serviço com entrega gratuita**, **Valor máximo p/ frete grátis** é maior que zero e o preço é menor que esse teto. Com teto `0`, o preço permanece.
10. Com **Exibir prazo de entrega** ativo, o título do método usa a mensagem configurada, o nome do serviço e o prazo dos Correios mais o prazo extra. Se os Correios devolverem mensagem de prazo, esse texto vai para a descrição do método.

Falha de país, CEP, token, API ou tarifa impede a cotação. Com **Show Method if Not Applicable** = Sim, o checkout mostra a mensagem do carrier. Com Não, o método some.

No carrinho e no checkout, a validação das tarifas exige CEP, país, estado e cidade.

## Rastreamento

O carrier informa que o rastreamento está disponível. A consulta obtém o token com o cartão de postagem e busca todos os eventos do código do objeto.

O Magento recebe o código do objeto, o título do carrier, a data e a hora do último evento, a cidade e a UF quando existirem, o status atual e o histórico de eventos.

Falha no token, objeto com mensagem de erro ou falha na consulta devolve o erro de rastreamento do Magento.

Depois do checkout, gere o envio nos Correios e informe no Magento o código do objeto.

## Avisos para o lojista

### Formato e peso da encomenda

**Formato da encomenda** e **Peso da encomenda** aparecem na configuração. A cotação envia o tipo de objeto fixo e não lê esses campos.

### Serviços adicionais

Valor declarado, mão própria e aviso de recebimento estão comentados no admin e não entram na cotação.

### Vários itens

A cotação consulta preço e prazo por item do pacote. Quando há mais de um item, a tarifa de um serviço fica com o último item processado.

### Pacotes acima de 30 kg

A divisão em vários pacotes acima de 30 kg ainda não consolida as tarifas.

### Peso padrão

O rótulo **Peso padrão (cm)** no admin refere-se ao peso, não a centímetros.

### Postagem nos Correios

O módulo cota o frete e consulta o rastreamento. Postagem, pré-postagem, etiqueta e cancelamento ficam de fora. Gere o envio nos Correios e use o rastreamento no Magento.

### Taxa extra

**Valor/Percentual da Taxa Extra** aceita só dígitos.

## Recursos

- Serviços PAC, SEDEX, SEDEX 10, SEDEX 12, PAC Mini e SEDEX a Cobrar
- Autenticação por usuário, código de acesso e cartão de postagem
- Mapeamento de peso, altura, largura e comprimento, com medidas padrão
- Taxa extra percentual ou fixa
- Prazo de entrega com dias extras e mensagem de prazo dos Correios
- Frete grátis por serviço
- Rastreamento pelo Sistema de Rastreamento de Objetos (SRO)

## Changelog

## 3.0.0
### 20/12/2026

1. [](#new)
   * Cotação e rastreamento pelos SDKs separados de token, preços, prazos e SRO.

2. [](#add)
   * Credenciais: usuário, código de acesso e cartão de postagem.
   * Mapeamento de peso, altura, largura e comprimento, com medidas padrão.
   * Validação de país e CEP, prazo extra, taxa extra e frete grátis.

3. [](#fix)
   * E-mail de suporte atualizado para `ajuda@eloom.com.br`.

## 2.1.0
### 15/05/2025

1. [](#new)
   * Compatibilidade com Magento 2.4.7 e PHP 8.3.
   * Compatibilidade com Magento 2.4.8 e PHP 8.4.

2. [](#add)
   * `msgPrazo` dos Correios como descrição do método, fora do título.

## 2.0.2
### 16/10/2023

1. [](#fix)
   * https://github.com/eloom/module-correios-frete/issues/5

2. [](#add)
   * Mapeamento dos atributos Altura, Largura e Comprimento de forma dinâmica pelo Admin.

## 2.0.1
### 21/09/2023

1. [](#add)
   * Inclusão dos Serviços 03140, 03158, 04227

## 2.0.0
### 21/09/2023

1. [](#new)
   * Mudança da API SOAP para API Rest

## 1.0.1
### 27/12/2021

1. [](#new)
   * SEDEX com contrato - 03220
   * PAC com contrato - 03298

## 1.0.0
### 23/08/2020

1. [](#new)
    * Versão inicial.

## Links

- [Código fonte](https://github.com/eloom/module-correios-frete)
- [Packagist](https://packagist.org/packages/eloom/module-correios-frete)
- [Homepage do pacote](https://eloom.com.br/correios)
- Suporte: `ajuda@eloom.com.br`
