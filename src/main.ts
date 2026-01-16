import { createSSRApp } from "vue";
import App from "./App.vue";
import './assets/app.css'

export function createApp() {
  const app = createSSRApp(App);
  return {
    app,
  };
}
