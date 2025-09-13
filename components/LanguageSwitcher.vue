<template>
  <el-dropdown @command="switchLanguage" trigger="click">
    <el-button type="text" class="language-switcher">
      <el-icon class="language-icon">
        <Position />
      </el-icon>
      <span class="language-text">{{ currentLanguageName }}</span>
      <el-icon class="arrow-icon">
        <ArrowDown />
      </el-icon>
    </el-button>
    
    <template #dropdown>
      <el-dropdown-menu>
        <el-dropdown-item 
          v-for="locale in availableLocales"
          :key="locale.code"
          :command="locale.code"
          :class="{ 'is-active': locale.code === currentLocale }"
        >
          <div class="locale-item">
            <span class="locale-flag">{{ getFlag(locale.code) }}</span>
            <span class="locale-name">{{ locale.name }}</span>
          </div>
        </el-dropdown-item>
      </el-dropdown-menu>
    </template>
  </el-dropdown>
</template>

<script setup lang="ts">
import { Position, ArrowDown } from '@element-plus/icons-vue'

const { locale, locales, setLocale } = useI18n()

const currentLocale = computed(() => locale.value)

const availableLocales = computed(() => locales.value)

const currentLanguageName = computed(() => {
  const current = availableLocales.value.find(l => l.code === currentLocale.value)
  return current?.name || 'English'
})

const switchLanguage = (langCode: string) => {
  setLocale(langCode)
}

const getFlag = (code: string) => {
  const flags = {
    'en': '🇺🇸',
    'es': '🇪🇸', 
    'fr': '🇫🇷',
    'zh': '🇨🇳'
  }
  return flags[code] || '🌐'
}
</script>

<style scoped>
.language-switcher {
  display: flex;
  align-items: center;
  gap: 0.5rem;
  padding: 0.5rem 1rem;
  background: var(--bg-secondary);
  border: 1px solid var(--border-color);
  border-radius: 6px;
  color: var(--text-primary);
  transition: all 0.3s ease;
}

.language-switcher:hover {
  background: var(--bg-hover);
  border-color: var(--border-hover);
}

.language-icon {
  font-size: 1.1rem;
  color: var(--accent-color);
}

.language-text {
  font-weight: 500;
  white-space: nowrap;
}

.arrow-icon {
  font-size: 0.9rem;
  color: var(--text-secondary);
  transition: transform 0.3s ease;
}

.locale-item {
  display: flex;
  align-items: center;
  gap: 0.5rem;
  padding: 0.25rem 0;
}

.locale-flag {
  font-size: 1.1rem;
}

.locale-name {
  font-weight: 500;
}

.is-active {
  background: var(--accent-color);
  color: white;
}

.is-active .locale-name {
  color: white;
}

@media (max-width: 640px) {
  .language-text {
    display: none;
  }
  
  .language-switcher {
    padding: 0.5rem;
  }
}
</style>