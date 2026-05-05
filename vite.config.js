import { defineConfig } from 'vite'
import { resolve } from 'path'

export default defineConfig({
  base: './', // Use relative paths for Github Pages compatibility
  build: {
    rollupOptions: {
      input: {
        main: resolve(__dirname, 'index.html'),
        experience: resolve(__dirname, 'experience.html'),
        work: resolve(__dirname, 'work.html'),
        skills: resolve(__dirname, 'skills.html'),
        main_en: resolve(__dirname, 'index-en.html'),
        experience_en: resolve(__dirname, 'experience-en.html'),
        work_en: resolve(__dirname, 'work-en.html'),
        skills_en: resolve(__dirname, 'skills-en.html')
      }
    }
  }
})
