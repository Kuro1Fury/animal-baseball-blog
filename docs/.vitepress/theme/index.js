import DefaultTheme from 'vitepress/theme'
import TunicHome from './components/TunicHome.vue'
import TunicGameplay from './components/TunicGameplay.vue'
import TunicManual from './components/TunicManual.vue'
import VisualChangelog from './components/VisualChangelog.vue'
import TunicDecisions from './components/TunicDecisions.vue'
import TunicProgress from './components/TunicProgress.vue'
import TunicShot from './components/TunicShot.vue'
import TunicFooter from './components/TunicFooter.vue'
import HomeShowcase from './components/HomeShowcase.vue'
import StrikeboxDemo from './components/StrikeboxDemo.vue'
import MediaVideo from './components/MediaVideo.vue'
import FactoryBoard from './components/FactoryBoard.vue'
import './custom.css'
import './t25.css'

export default {
  extends: DefaultTheme,
  enhanceApp({ app }) {
    app.component('HomeShowcase', HomeShowcase)
    app.component('TunicHome', TunicHome)
    app.component('TunicGameplay', TunicGameplay)
    app.component('TunicManual', TunicManual)
    app.component('VisualChangelog', VisualChangelog)
    app.component('TunicDecisions', TunicDecisions)
    app.component('TunicProgress', TunicProgress)
    app.component('TunicShot', TunicShot)
    app.component('TunicFooter', TunicFooter)
    app.component('StrikeboxDemo', StrikeboxDemo)
    app.component('MediaVideo', MediaVideo)
    app.component('FactoryBoard', FactoryBoard)
  }
}
