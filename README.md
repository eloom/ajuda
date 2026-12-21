# elOOm Ajuda

Site público de documentação dos módulos Magento e dos temas elOOm.

## Desenvolvimento

```bash
npm install
npm run docs:dev
```

## Build

```bash
npm run docs:build
npm run docs:preview
```

O conteúdo fica em `docs/`. Os caminhos públicos usam `/modulos/<slug>` e `/temas/<slug>`. Redirecionamentos das URLs antigas estão em `docs/public/_redirects` e em páginas de encaminhamento no próprio site.
