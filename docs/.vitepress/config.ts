import { defineConfig } from 'vitepress'
import { sidebar } from './sidebar'

export default defineConfig({
  lang: 'pt-BR',
  title: 'elOOm Ajuda',
  description: 'Documentação pública dos módulos Magento e dos temas elOOm.',
  base: '/ajuda/',
  cleanUrls: true,
  lastUpdated: false,
  themeConfig: {
    siteTitle: 'elOOm Ajuda',
    nav: [
      { text: 'Módulos', link: '/modulos/' },
      { text: 'Temas', link: '/temas/' },
      { text: 'Instalação', link: '/guia/instalacao' }
    ],
    sidebar: [
      {
        text: 'Começar',
        items: [
          { text: 'Visão geral', link: '/' },
          { text: 'Instalação', link: '/guia/instalacao' },
          { text: 'Catálogo de módulos', link: '/modulos/' },
          { text: 'Catálogo de temas', link: '/temas/' }
        ]
      },
      ...sidebar
    ],
    search: {
      provider: 'local',
      options: {
        translations: {
          button: {
            buttonText: 'Buscar',
            buttonAriaLabel: 'Buscar na documentação'
          },
          modal: {
            noResultsText: 'Nenhum resultado para',
            resetButtonTitle: 'Limpar busca',
            footer: {
              selectText: 'selecionar',
              navigateText: 'navegar',
              closeText: 'fechar'
            }
          }
        }
      }
    },
    outline: {
      label: 'Nesta página'
    },
    docFooter: {
      prev: 'Anterior',
      next: 'Próximo'
    },
    darkModeSwitchLabel: 'Aparência',
    sidebarMenuLabel: 'Menu',
    returnToTopLabel: 'Voltar ao topo',
    footer: {
      message: 'Documentação pública dos módulos e temas elOOm para Magento.',
      copyright: 'elOOm'
    }
  }
})
