import DefaultTheme from 'vitepress/theme'
import HomeShowcase from './components/HomeShowcase.vue'
import StrikeboxDemo from './components/StrikeboxDemo.vue'
import MediaVideo from './components/MediaVideo.vue'
import FactoryBoard from './components/FactoryBoard.vue'
import './custom.css'

export default {
  extends: DefaultTheme,
  enhanceApp({ app }) {
    app.component('HomeShowcase', HomeShowcase)
    app.component('StrikeboxDemo', StrikeboxDemo)
    app.component('MediaVideo', MediaVideo)
    app.component('FactoryBoard', FactoryBoard)
  }
}
