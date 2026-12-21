---
title: "GDPR"
description: "GDPR para Magento"
---

# GDPR

::: warning Documentação parcial: esta página usa o material público já disponível no repositório. Algumas seções ainda podem estar incompletas.
:::

Módulo GDPR para Magento 2 com recursos de exportação de dados pessoais, direito ao esquecimento, anonimização, notificações por e-mail e aprimoramento da política de cookies.

- Pacote Composer: `eloom/module-gdpr`
- Módulo Magento: `Eloom_Gdpr`
- Sequence: `Magento_Theme`, `Magento_Config`, `Magento_Cookie`, `Magento_Customer`, `Magento_Quote`, `Magento_Sales`, `Magento_Review`, `Magento_Email`, `Magento_Newsletter`, `Magento_Backend`, `Magento_Cms`
- Licença: `OSL-3.0`, `AFL-3.0`

## Requisitos

- `php` `~8.4`
- `ext-zip` `*`
- `magento/framework` `103.0.*`
- `eloom/module-core` `dev-main`
- Extensão TCPDF para Magento
- Magento 2.4.8, conforme o README do módulo

Os requisitos acima vêm do `composer.json` atual do pacote, quando o arquivo existe.

## Instalação

Instale o pacote via Composer e atualize o Magento:

```bash
composer require eloom/module-gdpr
bin/magento module:enable Eloom_Gdpr
bin/magento setup:upgrade
bin/magento cache:flush
```

O guia comum está em [Instalação](/guia/instalacao).

Em ambientes de produção, implante também os arquivos estáticos necessários:

```bash
bin/magento setup:di:compile
bin/magento setup:static-content:deploy
```

## Configuração

No painel administrativo, acesse **Lojas > Configuração > eloom > GDPR Compliance**.

As principais configurações disponíveis são:

- **Global:** ativação do módulo e páginas/blocos informativos
- **Ações do usuário:** registro e consulta das solicitações
- **Exclusão de dados:** regras de anonimização e agendamentos
- **Exportação de dados:** atributos exportados, formato e período de retenção
- **Notificações:** templates de e-mail para clientes e convidados
- **Política de cookies:** mensagem, bloco informativo e página de política

## Recursos

- Solicitação e exportação dos dados pessoais do cliente
- Solicitação de exclusão e anonimização dos dados pessoais
- Programação de processos de exportação e exclusão
- Configuração de templates e notificações por e-mail
- Registro das ações realizadas no painel administrativo
- Política de cookies configurável
- Suporte a clientes cadastrados e convidados

## Changelog

Não há changelog público com entradas além do modelo inicial.

## Links

- [Código fonte](https://github.com/eloom/module-gdpr)
- [Packagist](https://packagist.org/packages/eloom/module-gdpr)
- [Homepage do pacote](https://eloom.com.br/)
- Suporte: `suporte@eloom.com.br`
