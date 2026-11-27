import { defineConfig } from 'vitepress'

export default defineConfig({
  title: 'Chalk & Stone',
  description: 'A beginner-friendly guide to indoor bouldering.',
  lang: 'en-CA',
  base: '/mtm6407-static-site-unesiberfin/',
  appearance: false,

  themeConfig: {
    nav: [
      { text: 'Home', link: '/' },
      { text: 'Getting Started', link: '/getting-started' },
      { text: 'Gear', link: '/gear' },
      { text: 'Movement', link: '/movement' },
      { text: 'Gym Etiquette', link: '/gym-etiquette' }
    ],
    outline: {
      label: 'On this page'
    },
    footer: {
      message: 'A little preparation. A different perspective.',
      copyright: 'Chalk & Stone · Berfin Unesi'
    }
  }
})
