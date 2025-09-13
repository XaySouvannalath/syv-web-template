<template>
  <div class="container">
    <!-- Page Header -->
    <el-page-header @back="$router.push('/')">
      <template #content>
        <span class="text-large font-600 mr-3">{{ $t('about.title') }}</span>
      </template>
    </el-page-header>

    <div class="about-content">
      <p class="subtitle">{{ $t('about.subtitle') }}</p>

      <!-- Technology Stack -->
      <el-card class="tech-stack-card" shadow="hover">
        <template #header>
          <div class="card-header">
            <span>{{ $t('about.techStack.title') }}</span>
          </div>
        </template>
        
        <el-row :gutter="20">
          <el-col :xs="24" :sm="12" :md="8" v-for="(tech, key) in techStack" :key="key">
            <el-card class="tech-card" :body-style="{ padding: '20px' }" shadow="hover">
              <div class="tech-item">
                <el-icon class="tech-icon" :color="tech.color" size="40">
                  <component :is="tech.icon" />
                </el-icon>
                <h3>{{ $t(`about.techStack.${key}.title`) }}</h3>
                <p>{{ $t(`about.techStack.${key}.description`) }}</p>
              </div>
            </el-card>
          </el-col>
        </el-row>
      </el-card>

      <!-- Environment Information -->
      <el-card class="environment-info" shadow="hover">
        <template #header>
          <div class="card-header">
            <span>Current Environment</span>
          </div>
        </template>
        
        <el-descriptions :column="2" border>
          <el-descriptions-item label="Environment">
            <el-tag :type="getEnvTagType(config.public.nodeEnv)" size="small">
              {{ config.public.nodeEnv?.toUpperCase() }}
            </el-tag>
          </el-descriptions-item>
          
          <el-descriptions-item label="API Base">
            <el-text type="info" tag="code">{{ config.public.apiBase }}</el-text>
          </el-descriptions-item>
          
          <el-descriptions-item label="App Name">
            <el-text>{{ config.public.appName }}</el-text>
          </el-descriptions-item>
          
          <el-descriptions-item label="Build Time">
            <el-text type="success">{{ new Date().toLocaleDateString() }}</el-text>
          </el-descriptions-item>
        </el-descriptions>
      </el-card>

      <!-- Quick Actions -->
      <el-card class="actions-card" shadow="hover">
        <template #header>
          <div class="card-header">
            <span>Quick Actions</span>
          </div>
        </template>
        
        <el-row :gutter="16">
          <el-col :xs="24" :sm="8">
            <el-button type="primary" @click="$router.push('/')" size="large" class="action-button">
              <el-icon><House /></el-icon>
              {{ $t('about.backToHome') }}
            </el-button>
          </el-col>
          
          <el-col :xs="24" :sm="8">
            <el-button type="success" @click="openDocs" size="large" class="action-button">
              <el-icon><Document /></el-icon>
              View Documentation
            </el-button>
          </el-col>
          
          <el-col :xs="24" :sm="8">
            <el-button type="info" @click="openGitHub" size="large" class="action-button">
              <el-icon><Link /></el-icon>
              GitHub Repository
            </el-button>
          </el-col>
        </el-row>
      </el-card>
    </div>
  </div>
</template>

<script setup lang="ts">
import { 
  Document, 
  Setting, 
  Monitor, 
  Grid, 
  ChatLineRound, 
  Link, 
  House,
  Check,
  Files
} from '@element-plus/icons-vue'

const config = useRuntimeConfig()
const { t } = useI18n()

const techStack = {
  nuxt: { icon: Check, color: '#00dc82' },
  typescript: { icon: Document, color: '#3178c6' },
  pinia: { icon: Setting, color: '#00dc82' },
  eslint: { icon: Check, color: '#00dc82' },
  elementplus: { icon: Grid, color: '#409eff' },
  i18n: { icon: ChatLineRound, color: '#00dc82' },
  axios: { icon: Link, color: '#00dc82' }
}

const getEnvTagType = (env: string) => {
  switch (env) {
    case 'development': return 'success'
    case 'test': return 'warning'
    case 'production': return 'danger'
    default: return 'info'
  }
}

const openDocs = () => {
  window.open('https://nuxt.com/docs', '_blank')
}

const openGitHub = () => {
  window.open('https://github.com/nuxt/nuxt', '_blank')
}
</script>

<style scoped>
.about-content {
  margin-top: 24px;
}

.subtitle {
  font-size: 1.1rem;
  color: var(--el-text-color-regular);
  margin-bottom: 24px;
  text-align: center;
}

.tech-stack-card,
.environment-info,
.actions-card {
  margin-bottom: 24px;
}

.card-header {
  display: flex;
  justify-content: space-between;
  align-items: center;
  font-weight: 600;
}

.tech-card {
  height: 100%;
  transition: transform 0.2s;
}

.tech-card:hover {
  transform: translateY(-4px);
}

.tech-item {
  text-align: center;
  height: 100%;
  display: flex;
  flex-direction: column;
  align-items: center;
  gap: 12px;
}

.tech-icon {
  margin-bottom: 8px;
}

.tech-item h3 {
  margin: 0;
  color: var(--el-text-color-primary);
  font-size: 1.1rem;
}

.tech-item p {
  margin: 0;
  color: var(--el-text-color-regular);
  font-size: 0.9rem;
  line-height: 1.4;
  flex-grow: 1;
}

.action-button {
  width: 100%;
  margin-bottom: 12px;
}

@media (max-width: 768px) {
  .action-button {
    margin-bottom: 8px;
  }
}
</style>