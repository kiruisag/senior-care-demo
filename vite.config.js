import { resolve } from 'node:path'
import { defineConfig } from 'vite'

export default defineConfig({
  build: {
    rollupOptions: {
      input: {
        main: resolve(__dirname, 'index.html'),
        notFound: resolve(__dirname, '404.html'),
        about: resolve(__dirname, 'pages/about.html'),
        services: resolve(__dirname, 'pages/services.html'),
        adult: resolve(__dirname, 'pages/adult-family-home.html'),
        assisted: resolve(__dirname, 'pages/assisted-living.html'),
        home: resolve(__dirname, 'pages/our-home.html'),
        team: resolve(__dirname, 'pages/care-team.html'),
        gallery: resolve(__dirname, 'pages/gallery.html'),
        faqs: resolve(__dirname, 'pages/faqs.html'),
        contact: resolve(__dirname, 'pages/contact.html'),
        tour: resolve(__dirname, 'pages/request-tour.html'),
        privacy: resolve(__dirname, 'pages/privacy-policy.html'),
        accessibility: resolve(__dirname, 'pages/accessibility.html')
      }
    }
  }
})
