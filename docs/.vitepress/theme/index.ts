import DefaultTheme from 'vitepress/theme'
import Redirect from './Redirect.vue'
import './custom.css'

export default {
  extends: DefaultTheme,
  enhanceApp({ app }) {
    app.component('Redirect', Redirect)
  }
}
