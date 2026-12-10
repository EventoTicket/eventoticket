// https://v2.quasar.dev/quasar-cli-vite/quasar-config-file

import { defineConfig } from '#q-app'

export default defineConfig(() => {
  return {
    css: ['app.scss'],

    extras: ['material-icons'],

    build: {
      // Les adresses sont celles du cahier des charges, sans « # »
      vueRouterMode: 'history',
    },

    devServer: {
      // L'API n'autorise que cette origine (CLIENT_ORIGIN)
      port: 9000,
      open: false,
    },

    framework: {
      lang: 'fr',
      config: {
        dark: true,
      },
      plugins: ['Notify', 'Dialog'],
    },
  }
})
