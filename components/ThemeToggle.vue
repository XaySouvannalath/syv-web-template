<template>
  <button 
    @click="themeStore.toggleTheme()" 
    :title="`Switch to ${themeStore.isDark ? 'light' : 'dark'} mode`"
    class="theme-toggle"
    :class="{ 'dark': themeStore.isDark }"
  >
    <div class="toggle-container">
      <div class="toggle-switch">
        <!-- Sun Icon -->
        <svg 
          v-show="!themeStore.isDark" 
          class="icon sun-icon" 
          fill="currentColor" 
          viewBox="0 0 24 24"
        >
          <path d="M12 2.25a.75.75 0 01.75.75v2.25a.75.75 0 01-1.5 0V3a.75.75 0 01.75-.75zM7.5 12a4.5 4.5 0 119 0 4.5 4.5 0 01-9 0zM18.894 6.166a.75.75 0 00-1.06-1.06l-1.591 1.59a.75.75 0 101.06 1.061l1.591-1.59zM21.75 12a.75.75 0 01-.75.75h-2.25a.75.75 0 010-1.5H21a.75.75 0 01.75.75zM17.834 18.894a.75.75 0 001.06-1.06l-1.59-1.591a.75.75 0 10-1.061 1.06l1.59 1.591zM12 18a.75.75 0 01.75.75V21a.75.75 0 01-1.5 0v-2.25A.75.75 0 0112 18zM7.758 17.303a.75.75 0 00-1.061-1.06l-1.591 1.59a.75.75 0 001.06 1.061l1.591-1.59zM6 12a.75.75 0 01-.75.75H3a.75.75 0 010-1.5h2.25A.75.75 0 016 12zM6.697 7.757a.75.75 0 001.06-1.06l-1.59-1.591a.75.75 0 00-1.061 1.06l1.59 1.591z"/>
        </svg>

        <!-- Moon Icon -->
        <svg 
          v-show="themeStore.isDark" 
          class="icon moon-icon" 
          fill="currentColor" 
          viewBox="0 0 24 24"
        >
          <path fill-rule="evenodd" d="M9.528 1.718a.75.75 0 01.162.819A8.97 8.97 0 009 6a9 9 0 009 9 8.97 8.97 0 003.463-.69.75.75 0 01.981.98 10.503 10.503 0 01-9.694 6.46c-5.799 0-10.5-4.701-10.5-10.5 0-4.368 2.667-8.112 6.46-9.694a.75.75 0 01.818.162z" clip-rule="evenodd"/>
        </svg>
      </div>
      
      <span class="toggle-label">
        {{ themeStore.isDark ? 'Dark' : 'Light' }}
      </span>
    </div>
  </button>
</template>

<script setup>
const themeStore = useThemeStore()

// Initialize theme on component mount
onMounted(() => {
  themeStore.initTheme()
})
</script>

<style scoped>
.theme-toggle {
  display: flex;
  align-items: center;
  gap: 0.5rem;
  padding: 0.5rem 1rem;
  background: var(--bg-secondary);
  border: 1px solid var(--border-color);
  border-radius: 6px;
  cursor: pointer;
  transition: all 0.3s ease;
  color: var(--text-primary);
  font-family: inherit;
  font-size: 0.9rem;
}

.theme-toggle:hover {
  background: var(--bg-hover);
  border-color: var(--accent-color);
}

.toggle-container {
  display: flex;
  align-items: center;
  gap: 0.5rem;
}

.toggle-switch {
  display: flex;
  align-items: center;
  justify-content: center;
  width: 24px;
  height: 24px;
  border-radius: 4px;
  background: var(--accent-color);
  transition: all 0.3s ease;
}

.icon {
  width: 16px;
  height: 16px;
  color: white;
  transition: all 0.3s ease;
}

.sun-icon {
  color: #fbbf24;
}

.moon-icon {
  color: #6366f1;
}

.toggle-label {
  font-weight: 500;
  white-space: nowrap;
}

/* Dark mode specific styles */
.theme-toggle.dark .toggle-switch {
  background: var(--accent-color-dark);
}

@media (max-width: 640px) {
  .toggle-label {
    display: none;
  }
  
  .theme-toggle {
    padding: 0.5rem;
  }
}
</style>