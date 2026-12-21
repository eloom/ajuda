---
title: "GDPR"
description: "Privacidade, exportação e exclusão de dados pessoais (LGPD) no Magento"
---

# GDPR

Privacidade na loja Magento, no recorte da LGPD. O cliente pede uma cópia dos dados pessoais ou pede a exclusão. A loja entrega um arquivo ZIP, agenda a exclusão e registra cada ação no admin.

O cliente cadastrado usa a conta. O convidado usa a página do pedido. A operação trata o mesmo pedido pelo admin. Módulo, exclusão, exportação, avisos e cookies vêm desligados. Com o módulo desligado, a loja segue igual.

- Pacote Composer: `eloom/module-gdpr`
- Módulo Magento: `Eloom_Gdpr`
- Sequence: `Magento_Theme`, `Magento_Config`, `Magento_Cookie`, `Magento_Customer`, `Magento_Quote`, `Magento_Sales`, `Magento_Review`, `Magento_Email`, `Magento_Newsletter`, `Magento_Backend`, `Magento_Cms`
- Licença: `OSL-3.0`, `AFL-3.0`

O pacote depende de [Core](/modulos/core) no Composer. O `module.xml` declara sequence com os módulos Magento da lista acima.

## Para o lojista

Esta seção é para quem opera a loja. Instalação, cron, CLI e tabelas estão nas seções técnicas abaixo.

### O que o módulo faz

A loja passa a atender dois pedidos comuns de privacidade:

- **Acesso:** o cliente baixa um ZIP com os dados pessoais que a loja guarda.
- **Esquecimento:** o cliente pede a exclusão. A loja espera um prazo, depois anonimiza ou apaga o que a configuração mandar.

Cada pedido entra em **Lojas > GDPR > Registros de ações** (no admin em inglês: **Stores > GDPR > Action Logs**). O aviso de cookies pode usar um bloco e uma página CMS da loja.

### O que o cliente vê

Com o módulo e a exportação ligados, o cliente cadastrado abre **Minha conta > Configurações de privacidade**. Ali pede **Exportar dados pessoais**. Enquanto o arquivo é gerado, a tela informa que o documento está pendente. Quando o ZIP fica pronto, aparece **Baixar dados pessoais**.

Com a exclusão ligada, a mesma página mostra **Direito ao esquecimento**. O cliente confirma a senha e pede **Apagar dados pessoais**. Enquanto a exclusão está pendente, a conta avisa que será apagada em breve e oferece **Desfazer ação**. Pedido ainda em andamento impede o pedido de exclusão.

O convidado vê os mesmos pedidos na página do pedido: exportar, baixar, apagar e desfazer.

O atraso padrão da exclusão na vitrine é 3600 minutos (60 horas). Nesse intervalo o cliente cancela o pedido. Os estados padrão em que a exclusão pode seguir são cancelado, fechado e completo.

### O que o lojista faz no admin

Em **Lojas > Configuração > GDPR Compliance** (no admin em português: **Conformidade LGPD**):

1. Ligue **Global**.
2. Ligue **Exclusão de dados** e **Exportação de dados**, conforme o que a loja for oferecer.
3. Escolha a página e os blocos CMS de privacidade.
4. Ajuste prazos, formatos do ZIP e o que entra na exportação.
5. Ligue **Política de cookies** se o aviso da loja for usar o bloco e a página CMS.

No cadastro do cliente aparecem **Apagar dados pessoais** e **Exportar dados pessoais**. A lista de clientes tem as ações em massa **Apagar (LGPD)** e **Exportar (LGPD)**. No pedido, o admin também oferece exportar e apagar. A exportação no admin gera o ZIP na hora e baixa o arquivo. A exclusão no admin executa na hora.

O menu **Lojas > GDPR** só aparece com o módulo ligado.

### Cookies

O aviso melhorado substitui o pop-up padrão do Magento. Ele só aparece com **Geral > Web > Configurações padrão de cookies > Modo de restrição de cookies** ligado, e com **Melhorar a mensagem de restrição de cookies** ligado no GDPR. O bloco CMS entra no aviso. O link **Saiba mais** aponta para a página CMS escolhida.

### O que a loja precisa ter

- Magento 2.4.8, conforme o README do módulo
- PHP 8.4
- Extensão PHP ZIP
- TCPDF, usado na geração do PDF
- Cron do Magento em execução
- Páginas e blocos CMS com a política de privacidade da loja

Sem o cron, o pedido de exportação da vitrine fica pendente e a exclusão agendada espera.

## Requisitos

| Componente | Versão |
| --- | --- |
| PHP | `~8.4` |
| ext-zip | `*` |
| magento/framework | `103.0.*` |
| eloom/module-core | `dev-main` |
| Magento Open Source / Adobe Commerce | 2.4.8, conforme o README |
| TCPDF | extensão usada pelo Magento na geração do PDF |

O `composer.json` do pacote é a referência de compatibilidade. `Eloom_Gdpr` declara sequence com os módulos Magento listados no início desta página.

## Instalação

Instale a dependência elOOm, o pacote GDPR e atualize o Magento:

```bash
composer require eloom/module-core eloom/module-gdpr
bin/magento module:enable Eloom_Core Eloom_Gdpr
bin/magento setup:upgrade
bin/magento cache:flush
```

Em produção, compile o código e publique os arquivos estáticos:

```bash
bin/magento setup:di:compile
bin/magento setup:static-content:deploy
bin/magento cache:flush
```

O guia comum está em [Instalação](/guia/instalacao). Teste o módulo em homologação antes de produção.

Enquanto o pacote não estiver no repositório privado, aponte um repositório `path` no `composer.json` da loja:

```json
{
  "repositories": [
    {
      "type": "path",
      "url": "/caminho/para/module-gdpr-source"
    }
  ]
}
```

O cron do Magento precisa estar ativo. Sem ele, a vitrine agenda a exportação e a exclusão, e o processamento fica parado.

## Configuração

Caminho: **Lojas > Configuração > GDPR Compliance**. No admin em português a aba aparece como **Conformidade LGPD**. As seções aceitam escopo de loja.

### Global

| Campo | Uso |
| --- | --- |
| Habilitado | Liga o módulo no admin e na vitrine. Padrão: Não. |
| Página de informações | Página CMS de privacidade. Padrão: `privacy-policy-cookie-restriction-mode`. |
| Informação | Bloco CMS exibido em **Configurações de privacidade**. |

### Exclusão de dados

| Campo | Uso |
| --- | --- |
| Exclusão | Liga o pedido de exclusão na vitrine. Padrão: desligado. |
| Informação | Bloco CMS da tela de exclusão. |
| Atraso da exclusão | Minutos até o cron executar. De 60 a 43800. Padrão: 3600. |
| Agendamento do cron de exclusão de entidades | Expressão cron. Padrão: `* * * * *`. |
| Tempo de vida das entidades | Dias. De 0 a 1095. Padrão: 1095. |
| Agendamento do cron de exclusão de entidades antigas | Expressão cron. Padrão: `0 1 * * *`. |
| Tempo de vida das informações de vendas | Dias. De 0 a 3650. Padrão: 3650. |
| Status de pedido permitidos para exclusão | Estados em que a exclusão pode seguir. Padrão: `canceled`, `closed`, `complete`. |
| Estratégia de exclusão de componentes do cliente | Para cada componente: anonimizar ou apagar. |
| Estratégia de exclusão de componentes do convidado | Mesma escolha, para o pedido de convidado. |

Padrão do cliente:

| Componente | Ação |
| --- | --- |
| Cliente | Anonimizar |
| Endereço do cliente | Anonimizar |
| Cotação | Apagar |
| Pedido | Anonimizar |
| Assinante da newsletter | Apagar |

Padrão do convidado:

| Componente | Ação |
| --- | --- |
| Cotação | Apagar |
| Pedido | Anonimizar |
| Assinante da newsletter | Apagar |

**Excluir cliente se não houver pedidos** vem ligado. Vale quando o componente cliente usa anonimização: cadastro sem pedido é removido. Cadastro com pedido é anonimizado, a senha é invalidada e a conta fica bloqueada.

Pedido ainda dentro do **Tempo de vida das informações de vendas** não é anonimizado na hora. A exclusão desse pedido fica agendada até completar o prazo, contado a partir da última atualização do pedido.

O cron de entidades antigas agenda exclusão de clientes e pedidos com `created_at` além do tempo de vida das entidades, quando ainda não há exclusão registrada.

### Anonimização

Cada atributo recebe um anonimizador. Os códigos disponíveis:

| Código | Efeito |
| --- | --- |
| `anonymous` | Texto no formato `xxxAnonymousyy`. |
| `email` | Endereço no formato `xxx-anonymous-yy@gdpr.org`. |
| `phone` | Telefone `9999999999`. |
| `date` | Data aleatória. |
| `street` | Rua no formato `número texto`. |
| `number` | Número aleatório. |
| `alphaUpper` | Cinco letras maiúsculas. |
| `alphaLower` | Cinco letras minúsculas. |
| `alphaNum` | Cinco caracteres alfanuméricos. |
| `nullValue` | Valor vazio. |

Há listas para cliente, endereço, cotação, pedido e newsletter, inclusive atributos personalizados e dados extensíveis.

### Exportação de dados

| Campo | Uso |
| --- | --- |
| Exportar | Liga o pedido de exportação na vitrine. Padrão: desligado. |
| Informação | Bloco CMS da tela de exportação. |
| Renderizadores | Formatos dentro do ZIP. Padrão: `pdf` e `xml`. Também há `html`, `json` e `csv`. O admin pede ao menos um formato legível por pessoas e um legível por máquina. |
| Nome do arquivo de exportação | Nome base do arquivo. Padrão: `personal_data`. |
| Agendador de exportação | Expressão cron. Padrão: `* * * * *`. |
| Tempo de vida da exportação | Minutos até o arquivo sair do servidor. Padrão: 3600. |
| Agendamento de exclusão de exportações expiradas | Expressão cron. Padrão: `* * * * *`. |

A exportação reúne cliente, endereços, cotações, pedidos e newsletter, com os atributos marcados no admin. Atributos personalizados e dados extensíveis entram como lista separada por vírgula.

O ZIP da vitrine fica em `var/tmp`. O download do cliente cadastrado sai como `customer_privacy_data_<id>.zip`. Alterar habilitação, formatos, nome, prazo ou atributos da exportação apaga os arquivos já gerados.

### Notificação do usuário

A seção **Notificação do usuário** liga avisos por e-mail e escolhe remetente, modelo, cópia e método de cópia.

| Momento | Cliente cadastrado | Convidado |
| --- | --- | --- |
| Exclusão pendente | Modelo de exclusão pendente | Modelo de exclusão pendente para convidado |
| Exclusão concluída | Modelo de exclusão concluída | Modelo de exclusão concluída para convidado |
| Exclusão cancelada | Modelo de exclusão cancelada | Modelo de exclusão cancelada para convidado |
| Exportação pendente | Modelo de exportação pendente | Modelo de exportação pendente para convidado |
| Exportação pronta | Modelo de exportação pronta | Modelo de exportação pronta para convidado |

Os modelos padrão estão em `Eloom_Gdpr`. Todos os envios vêm desligados. A diferença entre o formulário e o envio está em [Limitações](#limitações).

### Política de cookies

| Campo | Uso |
| --- | --- |
| Melhorar a mensagem de restrição de cookies | Troca o pop-up padrão. Padrão: desligado. |
| Bloco de informações | Bloco CMS no aviso. |
| Página de informações | Página CMS do link **Saiba mais**. |

## O que acontece no pedido

### Exportação na vitrine

1. O cliente ou o convidado pede a exportação.
2. O Magento grava a solicitação e responde que o arquivo será preparado.
3. O cron `gdpr_export_entity` monta o ZIP com os formatos escolhidos.
4. A tela passa a oferecer o download.
5. O cron `gdpr_export_entity_expired` remove o arquivo depois do tempo de vida.

### Exclusão na vitrine

1. O cliente confirma a senha. O convidado confirma na página do pedido.
2. O Magento agenda a exclusão com o atraso configurado.
3. Enquanto o estado está pendente, o cliente desfaz o pedido.
4. O cron `gdpr_erase_entity` executa a exclusão quando o horário chega.
5. Pedido fora dos estados permitidos impede o início e a execução.

### Admin e CLI

No admin, exportar gera o ZIP na hora. Apagar cliente ou pedido também executa na hora. A lista de clientes exporta vários cadastros em `customers_privacy_data.zip`.

## Cron

O grupo `gdpr` usa processo compartilhado com o cron padrão do Magento.

| Job | Função | Agenda padrão |
| --- | --- | --- |
| `gdpr_erase_entity` | Executa exclusões pendentes cujo horário já chegou. | `* * * * *` |
| `gdpr_erase_entity_scheduler` | Agenda exclusão de entidades além do tempo de vida. | `0 1 * * *` |
| `gdpr_export_entity` | Gera os ZIP ainda sem arquivo. | `* * * * *` |
| `gdpr_export_entity_expired` | Remove exportações expiradas. | `* * * * *` |

Os jobs de exclusão só rodam com o módulo e a exclusão ligados. Os jobs de exportação só rodam com o módulo e a exportação ligados.

## Linha de comando

```bash
bin/magento gdpr:entity:export customer 12
bin/magento gdpr:entity:export order 34 35 -f personal_data
bin/magento gdpr:entity:erase customer 12
bin/magento gdpr:entity:erase order 34 35
```

O primeiro argumento é o tipo: `customer` ou `order`. Os demais são IDs. A exportação aceita `-f` para o nome do arquivo. A exclusão pela CLI executa na hora.

## Registro e permissões

Três tabelas guardam o trabalho do módulo:

| Tabela | Conteúdo |
| --- | --- |
| `eloom_gdpr_erase_entity` | Exclusões agendadas, estado, status e data. |
| `eloom_gdpr_export_entity` | Exportações, nome, caminho e validade do arquivo. |
| `eloom_gdpr_action_entity` | Log das ações: tipo, origem, autor, estado e parâmetros. |

Permissões no papel do admin:

| Recurso | Uso |
| --- | --- |
| `Eloom_Gdpr::config` | Configuração da aba GDPR. |
| `Eloom_Gdpr::gdpr_actions` | Lista de registros de ações. |
| `Eloom_Gdpr::gdpr_actions_execute` | Executar nova ação. |
| `Eloom_Gdpr::gdpr_actions_edit` | Editar registro. |
| `Eloom_Gdpr::gdpr_actions_delete` | Excluir registro. |
| `Eloom_Gdpr::customer_erase` | Apagar cliente. |
| `Eloom_Gdpr::customer_export` | Exportar cliente. |
| `Eloom_Gdpr::order_erase` | Apagar pedido. |
| `Eloom_Gdpr::order_export` | Exportar pedido. |

Tipos de ação registrados: `erase_create`, `erase_execute`, `erase_cancel`, `erase_create_execute`, `export_create`, `export_execute`, `export_create_or_execute`.

## Limitações

- Módulo, exclusão, exportação, avisos e cookies vêm desligados.
- Sem cron, a exportação da vitrine fica pendente e a exclusão agendada espera.
- Pedido fora dos estados permitidos bloqueia a exclusão.
- O formulário de notificação grava caminhos como `gdpr/notification/erase_pending_enabled`. O envio lê caminhos como `gdpr/notification/erasure/pending/customer/enabled`. Os padrões de `config.xml` deixam o envio desligado.
- Os campos **Nome do arquivo de exportação**, **Agendador de exportação**, **Tempo de vida da exportação** e **Agendamento de exclusão de exportações expiradas** dependem do caminho `customer/gdpr/export/enabled`. O interruptor da exportação grava `gdpr/export/enabled`.
- **Nome do arquivo de exportação** valida número, e o padrão é `personal_data`.
- A seção **Ação do usuário** na configuração não tem campos. O acompanhamento fica em **Registros de ações**.
- Alterar a configuração de exportação apaga os ZIP já gerados.

## Changelog

O changelog do repositório ainda está em `[Não lançado]`. Esta página descreve o código atual de `module-gdpr-source`.

## Links

- [Código fonte](https://github.com/eloom/module-gdpr)
- [Packagist](https://packagist.org/packages/eloom/module-gdpr)
- [Homepage do pacote](https://eloom.com.br/)
- Suporte: `ajuda@eloom.com.br`
