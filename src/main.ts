import { createApp } from 'vue'
import './style.css'
import './assets/index.css'
import App from './App.vue'
import { createPinia } from 'pinia'
import vuetify from './plugins/vuetify'
import VueKonva from 'vue-konva'

const app = createApp(App)
const pinia = createPinia()

app.use(pinia).use(vuetify).use(VueKonva)

app.mount('#app')