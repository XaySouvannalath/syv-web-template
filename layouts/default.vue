<template>
  <div>
    <header class="header">
      <nav class="nav">
        <NuxtLink to="/" class="logo">
          <img 
            v-if="config.public.logoUrl" 
            :src="config.public.logoUrl" 
            alt="Logo" 
            class="logo-image"
          />
          <h2>{{ config.public.appName || 'Nuxt 4 App' }}</h2>
        </NuxtLink>
        
        <div class="nav-center">
          <div class="nav-links">
            <NuxtLink to="/" class="nav-link">
              {{ $t('nav.home') }}
            </NuxtLink>
            <NuxtLink to="/about" class="nav-link">
              {{ $t('nav.about') }}
            </NuxtLink>
          </div>
        </div>

        <div class="nav-actions">
          <LanguageSwitcher />
          <ThemeToggle />
        </div>
      </nav>
    </header>

    <main class="main">
      <slot />
    </main>

    <footer class="footer">
      <p>{{ $t('footer.copyright') }}</p>
    </footer>
  </div>
</template>

<script setup>
const config = useRuntimeConfig()

// Initialize theme on app start
const themeStore = useThemeStore()
onMounted(() => {
  themeStore.initTheme()
})
</script>

<style scoped>
.header {
  background: var(--bg-primary);
  border-bottom: 1px solid var(--border-color);
  box-shadow: var(--shadow-sm);
  position: sticky;
  top: 0;
  z-index: 100;
  transition: all 0.3s ease;
}

.nav {
  max-width: 1200px;
  margin: 0 auto;
  padding: 1rem 2rem;
  display: flex;
  justify-content: space-between;
  align-items: center;
  gap: 2rem;
}

.logo {
  text-decoration: none;
  color: inherit;
  flex-shrink: 0;
  display: flex;
  align-items: center;
  gap: 0.75rem;
}

.logo-image {
  width: 32px;
  height: 32px;
  object-fit: contain;
}

.logo h2 {
  margin: 0;
  color: var(--accent-color);
  font-size: 1.5rem;
  transition: color 0.3s ease;
}

.nav-center {
  flex: 1;
  display: flex;
  justify-content: center;
}

.nav-links {
  display: flex;
  gap: 2rem;
  align-items: center;
}

.nav-link {
  text-decoration: none;
  color: var(--text-secondary);
  font-weight: 500;
  padding: 0.5rem 1rem;
  border-radius: 6px;
  transition: all 0.3s ease;
  position: relative;
}

.nav-link:hover {
  color: var(--text-primary);
  background: var(--bg-hover);
}

.nav-link.router-link-active {
  color: var(--accent-color);
  background: var(--bg-secondary);
}

.nav-link.router-link-active::after {
  content: '';
  position: absolute;
  bottom: 0;
  left: 50%;
  transform: translateX(-50%);
  width: 4px;
  height: 4px;
  background: var(--accent-color);
  border-radius: 50%;
}

.nav-actions {
  flex-shrink: 0;
  display: flex;
  align-items: center;
  gap: 1rem;
}

.main {
  min-height: calc(100vh - 140px);
  background: var(--bg-primary);
  transition: background-color 0.3s ease;
}

.footer {
  background: var(--bg-secondary);
  border-top: 1px solid var(--border-color);
  padding: 2rem;
  text-align: center;
  color: var(--text-secondary);
  transition: all 0.3s ease;
}

.footer p {
  margin: 0;
}

/* Responsive design */
@media (max-width: 768px) {
  .nav {
    padding: 1rem;
    flex-wrap: wrap;
    gap: 1rem;
  }
  
  .nav-center {
    order: 3;
    flex-basis: 100%;
    justify-content: flex-start;
  }
  
  .nav-links {
    gap: 1rem;
  }
  
  .nav-actions {
    margin-left: auto;
  }
}

@media (max-width: 480px) {
  .nav-links {
    flex-wrap: wrap;
    gap: 0.5rem;
  }
  
  .nav-link {
    padding: 0.25rem 0.75rem;
    font-size: 0.9rem;
  }
}
</style>