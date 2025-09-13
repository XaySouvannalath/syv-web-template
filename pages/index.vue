<template>
  <div class="container">
    <!-- Environment Indicator -->
    <el-tag 
      :type="getEnvTagType(config.public.nodeEnv)"
      class="env-indicator"
      size="small"
    >
      {{ config.public.nodeEnv?.toUpperCase() }}
    </el-tag>

    <header class="app-header">
      <img 
        v-if="config.public.logoUrl" 
        :src="config.public.logoUrl" 
        alt="App Logo" 
        class="app-logo"
      />
      <h1>{{ $t('home.title') }}</h1>
    </header>
    
    <p class="subtitle">{{ $t('home.subtitle') }}</p>

    <!-- Environment Configuration Display -->
    <el-card class="env-config" shadow="hover">
      <template #header>
        <div class="card-header">
          <span>{{ $t('home.environment.title') }}</span>
        </div>
      </template>
      
      <el-descriptions :column="1" border>
        <el-descriptions-item :label="$t('home.environment.environment')">
          <el-tag :type="getEnvTagType(config.public.nodeEnv)" size="small">
            {{ config.public.nodeEnv }}
          </el-tag>
        </el-descriptions-item>
        
        <el-descriptions-item :label="$t('home.environment.apiBase')">
          <el-text type="info" tag="code">{{ config.public.apiBase }}</el-text>
        </el-descriptions-item>
        
        <el-descriptions-item :label="$t('home.environment.appName')">
          <el-text>{{ config.public.appName }}</el-text>
        </el-descriptions-item>
        
        <el-descriptions-item :label="$t('home.environment.logoUrl')">
          <el-text type="info" tag="code">{{ config.public.logoUrl }}</el-text>
        </el-descriptions-item>
      </el-descriptions>
    </el-card>
    
    <!-- Features Section -->
    <el-card class="features-card" shadow="hover">
      <template #header>
        <div class="card-header">
          <span>{{ $t('home.features.title') }}</span>
        </div>
      </template>
      
      <el-row :gutter="16">
        <el-col :xs="24" :sm="12" :md="8" v-for="(feature, index) in features" :key="index">
          <div class="feature-item">
            <el-icon class="feature-icon" :color="feature.color">
              <component :is="feature.icon" />
            </el-icon>
            <span>{{ feature.text }}</span>
          </div>
        </el-col>
      </el-row>
    </el-card>

    <!-- Environment Commands -->
    <el-card class="commands-card" shadow="hover">
      <template #header>
        <div class="card-header">
          <span>{{ $t('home.commands.title') }}</span>
        </div>
      </template>
      
      <el-row :gutter="16">
        <el-col :xs="24" :sm="8" v-for="command in commands" :key="command.env">
          <el-card class="command-card" :body-style="{ padding: '16px' }">
            <h3>{{ command.title }}</h3>
            <el-text type="info" tag="code" class="command-code">
              {{ command.command }}
            </el-text>
            <p class="command-description">{{ command.description }}</p>
          </el-card>
        </el-col>
      </el-row>
    </el-card>

    <!-- Quick Links -->
    <el-card class="links-card" shadow="hover">
      <template #header>
        <div class="card-header">
          <span>{{ $t('home.links.title') }}</span>
        </div>
      </template>
      
      <el-row :gutter="16">
        <el-col :xs="24" :sm="8">
          <NuxtLink to="/about" class="link-card-item">
            <el-card class="link-card" :body-style="{ padding: '20px' }" shadow="hover">
              <h3>{{ $t('home.links.aboutTitle') }}</h3>
              <p>{{ $t('home.links.aboutDescription') }}</p>
            </el-card>
          </NuxtLink>
        </el-col>
        
        <el-col :xs="24" :sm="8">
          <a href="https://nuxt.com/docs" target="_blank" class="link-card-item">
            <el-card class="link-card" :body-style="{ padding: '20px' }" shadow="hover">
              <h3>{{ $t('home.links.docsTitle') }}</h3>
              <p>{{ $t('home.links.docsDescription') }}</p>
            </el-card>
          </a>
        </el-col>
        
        <el-col :xs="24" :sm="8">
          <a href="https://github.com/nuxt/nuxt" target="_blank" class="link-card-item">
            <el-card class="link-card" :body-style="{ padding: '20px' }" shadow="hover">
              <h3>{{ $t('home.links.githubTitle') }}</h3>
              <p>{{ $t('home.links.githubDescription') }}</p>
            </el-card>
          </a>
        </el-col>
      </el-row>
    </el-card>
  </div>
</template>

<script setup lang="ts">
import { 
  Check, 
  Document, 
  Files, 
  Setting, 
  Monitor, 
  Sunny, 
  Grid, 
  ChatLineRound, 
  Link 
} from '@element-plus/icons-vue'

// Access runtime config for environment variables
const config = useRuntimeConfig()
const { t } = useI18n()

const features = computed(() => [
  { text: t('home.features.nuxt4'), icon: Check, color: '#00dc82' },
  { text: t('home.features.typescript'), icon: Document, color: '#3178c6' },
  { text: t('home.features.autoimports'), icon: Files, color: '#00dc82' },
  { text: t('home.features.routing'), icon: Files, color: '#00dc82' },
  { text: t('home.features.pinia'), icon: Setting, color: '#00dc82' },
  { text: t('home.features.eslint'), icon: Check, color: '#00dc82' },
  { text: t('home.features.environment'), icon: Setting, color: '#00dc82' },
  { text: t('home.features.theme'), icon: Sunny, color: '#00dc82' },
  { text: t('home.features.elementplus'), icon: Grid, color: '#409eff' },
  { text: t('home.features.i18n'), icon: ChatLineRound, color: '#00dc82' },
  { text: t('home.features.axios'), icon: Link, color: '#00dc82' }
])

const commands = computed(() => [
  {
    env: 'dev',
    title: t('home.commands.development'),
    command: 'npm run dev',
    description: t('home.commands.devDescription')
  },
  {
    env: 'uat',
    title: t('home.commands.uat'),
    command: 'npm run dev:uat',
    description: t('home.commands.uatDescription')
  },
  {
    env: 'prod',
    title: t('home.commands.production'),
    command: 'npm run dev:prod',
    description: t('home.commands.prodDescription')
  }
])

const getEnvTagType = (env: string) => {
  switch (env) {
    case 'development': return 'success'
    case 'test': return 'warning'
    case 'production': return 'danger'
    default: return 'info'
  }
}
</script>

<style scoped>
.container {
  max-width: 800px;
  margin: 0 auto;
  padding: 2rem;
  font-family: -apple-system, BlinkMacSystemFont, 'Segoe UI', Roboto, sans-serif;
}

.app-header {
  text-align: center;
  margin-bottom: 2rem;
}

.app-logo {
  width: 64px;
  height: 64px;
  margin-bottom: 1rem;
}

h1 {
  color: var(--accent-color);
  font-size: 3rem;
  margin-bottom: 1rem;
  transition: color 0.3s ease;
}

p {
  font-size: 1.2rem;
  color: var(--text-secondary);
  text-align: center;
  margin-bottom: 2rem;
  transition: color 0.3s ease;
}

.env-config {
  margin: 2rem 0;
  padding: 1.5rem;
  background: var(--bg-secondary);
  border-radius: 8px;
  border-left: 4px solid var(--accent-color);
  box-shadow: var(--shadow-sm);
  transition: all 0.3s ease;
}

.env-config h2 {
  margin-top: 0;
  color: var(--text-primary);
  transition: color 0.3s ease;
}

.config-grid {
  display: grid;
  gap: 1rem;
}

.config-item {
  display: flex;
  justify-content: space-between;
  align-items: center;
  padding: 0.5rem 0;
  border-bottom: 1px solid var(--border-color);
  transition: border-color 0.3s ease;
}

.config-item:last-child {
  border-bottom: none;
}

.config-item strong {
  color: var(--text-primary);
  min-width: 120px;
  transition: color 0.3s ease;
}

.config-item code {
  background: var(--bg-tertiary);
  color: var(--text-primary);
  padding: 2px 6px;
  border-radius: 4px;
  font-family: 'Monaco', 'Courier New', monospace;
  font-size: 0.9rem;
  transition: all 0.3s ease;
}

.env-badge {
  padding: 2px 8px;
  border-radius: 12px;
  font-size: 0.8rem;
  font-weight: bold;
  text-transform: uppercase;
}

.env-badge.development {
  background: var(--env-development);
  color: white;
}

.env-badge.test {
  background: var(--env-test);
  color: white;
}

.env-badge.production {
  background: var(--env-production);
  color: white;
}

.env-commands {
  margin: 3rem 0;
}

.env-commands h2 {
  color: var(--text-primary);
  margin-bottom: 1.5rem;
  transition: color 0.3s ease;
}

.command-grid {
  display: grid;
  grid-template-columns: repeat(auto-fit, minmax(200px, 1fr));
  gap: 1rem;
}

.command-card {
  padding: 1.5rem;
  background: var(--bg-secondary);
  border: 1px solid var(--border-color);
  border-radius: 8px;
  box-shadow: var(--shadow-sm);
  transition: all 0.3s ease;
}

.command-card:hover {
  border-color: var(--border-hover);
  box-shadow: var(--shadow-md);
  transform: translateY(-2px);
}

.command-card h3 {
  margin: 0 0 0.5rem 0;
  color: var(--text-primary);
  transition: color 0.3s ease;
}

.command-card code {
  display: block;
  background: var(--bg-primary);
  color: var(--accent-color);
  padding: 0.5rem;
  border-radius: 4px;
  font-family: 'Monaco', 'Courier New', monospace;
  margin: 0.5rem 0;
  border: 1px solid var(--border-color);
  transition: all 0.3s ease;
}

.command-card p {
  margin: 0.5rem 0 0 0;
  font-size: 0.9rem;
  color: var(--text-secondary);
  text-align: left;
  transition: color 0.3s ease;
}

.features {
  margin: 3rem 0;
}

.features h2 {
  color: var(--text-primary);
  margin-bottom: 1rem;
  transition: color 0.3s ease;
}

.features ul {
  list-style: none;
  padding: 0;
}

.features li {
  padding: 0.5rem 0;
  font-size: 1.1rem;
  color: var(--text-primary);
  transition: color 0.3s ease;
}

.links {
  margin: 3rem 0;
}

.links h2 {
  color: var(--text-primary);
  margin-bottom: 1rem;
  transition: color 0.3s ease;
}

.link-grid {
  display: grid;
  grid-template-columns: repeat(auto-fit, minmax(250px, 1fr));
  gap: 1rem;
  margin-top: 1rem;
}

.link-card {
  display: block;
  padding: 1.5rem;
  background: var(--bg-secondary);
  border: 1px solid var(--border-color);
  border-radius: 8px;
  text-decoration: none;
  color: inherit;
  box-shadow: var(--shadow-sm);
  transition: all 0.3s ease;
}

.link-card:hover {
  border-color: var(--accent-color);
  transform: translateY(-2px);
  box-shadow: var(--shadow-md);
}

.link-card h3 {
  margin: 0 0 0.5rem 0;
  color: var(--text-primary);
  font-size: 1.2rem;
  transition: color 0.3s ease;
}

.link-card p {
  margin: 0;
  color: var(--text-secondary);
  font-size: 0.9rem;
  text-align: left;
  transition: color 0.3s ease;
}

/* Dark mode specific adjustments */
:global(.dark) .env-config {
  background: var(--bg-tertiary);
}

:global(.dark) .command-card code {
  background: var(--bg-tertiary);
}
</style>