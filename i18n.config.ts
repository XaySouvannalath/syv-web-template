export default defineI18nConfig(() => ({
  legacy: false,
  locale: 'en',
  fallbackLocale: 'en',
  messages: {
    en: {
      nav: {
        home: "Home",
        about: "About",
        theme: "Theme"
      },
      home: {
        title: "Welcome to Nuxt 4!",
        subtitle: "This is your homepage. Start building something amazing!",
        features: {
          title: "Features",
          nuxt4: "Nuxt 4.0 with latest improvements",
          typescript: "TypeScript support",
          autoimports: "Auto-imports",
          routing: "File-based routing",
          pinia: "Pinia for state management",
          eslint: "ESLint for code quality",
          environment: "Environment configuration (DEV/UAT/PROD)",
          theme: "Light/Dark theme support",
          elementplus: "Element Plus UI framework",
          i18n: "Internationalization support",
          axios: "Axios HTTP client"
        },
        environment: {
          title: "⚙️ Environment Configuration",
          environment: "Environment:",
          apiBase: "API Base:",
          appName: "App Name:",
          logoUrl: "Logo URL:"
        },
        commands: {
          title: "🚀 Environment Commands",
          development: "Development",
          uat: "UAT",
          production: "Production",
          devDescription: "Uses .env.dev configuration",
          uatDescription: "Uses .env.uat configuration",
          prodDescription: "Uses .env.prod configuration"
        },
        links: {
          title: "Quick Links",
          aboutTitle: "About Page",
          aboutDescription: "Learn more about this project",
          docsTitle: "Documentation",
          docsDescription: "Find in-depth information about Nuxt features",
          githubTitle: "GitHub",
          githubDescription: "View the source code and contribute to the project"
        }
      },
      about: {
        title: "About This Project",
        subtitle: "This is a Nuxt 4 application template with modern development features.",
        techStack: {
          title: "Technology Stack",
          nuxt: {
            title: "Nuxt 4",
            description: "The latest version of the Nuxt framework with improved performance and developer experience."
          },
          typescript: {
            title: "TypeScript",
            description: "Type-safe development with full TypeScript support out of the box."
          },
          pinia: {
            title: "Pinia",
            description: "Modern state management that is intuitive and type-safe."
          },
          eslint: {
            title: "ESLint",
            description: "Code quality tools to maintain consistent and clean code."
          },
          elementplus: {
            title: "Element Plus",
            description: "Comprehensive Vue 3 UI framework with customizable themes."
          },
          i18n: {
            title: "Internationalization",
            description: "Multi-language support with automatic locale detection."
          },
          axios: {
            title: "Axios",
            description: "Promise-based HTTP client for API communication."
          }
        },
        backToHome: "← Back to Home"
      },
      theme: {
        light: "Light",
        dark: "Dark",
        switchTo: "Switch to {mode} mode"
      },
      language: {
        current: "Language",
        switch: "Switch Language"
      },
      footer: {
        copyright: "© 2025 Nuxt 4 App. Made with ❤️ and Nuxt."
      }
    },
    es: {
      nav: {
        home: "Inicio",
        about: "Acerca de",
        theme: "Tema"
      },
      home: {
        title: "¡Bienvenido a Nuxt 4!",
        subtitle: "Esta es tu página de inicio. ¡Comienza a construir algo increíble!",
        features: {
          title: "Características",
          nuxt4: "Nuxt 4.0 con las últimas mejoras",
          typescript: "Soporte para TypeScript",
          autoimports: "Auto-importaciones",
          routing: "Enrutamiento basado en archivos",
          pinia: "Pinia para gestión de estado",
          eslint: "ESLint para calidad de código",
          environment: "Configuración de entornos (DEV/UAT/PROD)",
          theme: "Soporte para tema claro/oscuro",
          elementplus: "Framework UI Element Plus",
          i18n: "Soporte de internacionalización",
          axios: "Cliente HTTP Axios"
        },
        environment: {
          title: "⚙️ Configuración del Entorno",
          environment: "Entorno:",
          apiBase: "Base API:",
          appName: "Nombre de App:",
          logoUrl: "URL del Logo:"
        },
        commands: {
          title: "🚀 Comandos de Entorno",
          development: "Desarrollo",
          uat: "UAT",
          production: "Producción",
          devDescription: "Usa configuración .env.dev",
          uatDescription: "Usa configuración .env.uat",
          prodDescription: "Usa configuración .env.prod"
        },
        links: {
          title: "Enlaces Rápidos",
          aboutTitle: "Página Acerca de",
          aboutDescription: "Aprende más sobre este proyecto",
          docsTitle: "Documentación",
          docsDescription: "Encuentra información detallada sobre las características de Nuxt",
          githubTitle: "GitHub",
          githubDescription: "Ve el código fuente de Nuxt y contribuye"
        }
      },
      about: {
        title: "Acerca de Este Proyecto",
        subtitle: "Esta es una plantilla de aplicación Nuxt 4 con características modernas de desarrollo.",
        techStack: {
          title: "Tecnologías Utilizadas",
          nuxt: {
            title: "Nuxt 4",
            description: "La última versión del framework Nuxt con rendimiento mejorado y experiencia de desarrollador."
          },
          typescript: {
            title: "TypeScript",
            description: "Desarrollo con tipos seguros y soporte completo de TypeScript."
          },
          pinia: {
            title: "Pinia",
            description: "Gestión de estado moderna que es intuitiva y con tipos seguros."
          },
          eslint: {
            title: "ESLint",
            description: "Herramientas de calidad de código para mantener código consistente y limpio."
          },
          elementplus: {
            title: "Element Plus",
            description: "Framework UI integral para Vue 3 con temas personalizables."
          },
          i18n: {
            title: "Internacionalización",
            description: "Soporte multi-idioma con detección automática de locale."
          },
          axios: {
            title: "Axios",
            description: "Cliente HTTP basado en promesas para comunicación con APIs."
          }
        },
        backToHome: "← Volver al Inicio"
      },
      theme: {
        light: "Claro",
        dark: "Oscuro",
        switchTo: "Cambiar a modo {mode}"
      },
      language: {
        current: "Idioma",
        switch: "Cambiar Idioma"
      },
      footer: {
        copyright: "© 2025 Nuxt 4 App. Hecho con ❤️ y Nuxt."
      }
    },
    fr: {
      nav: {
        home: "Accueil",
        about: "À propos",
        theme: "Thème"
      },
      home: {
        title: "Bienvenue dans Nuxt 4!",
        subtitle: "Ceci est votre page d'accueil. Commencez à construire quelque chose d'incroyable!",
        features: {
          title: "Fonctionnalités",
          nuxt4: "Nuxt 4.0 avec les dernières améliorations",
          typescript: "Support TypeScript",
          autoimports: "Auto-importations",
          routing: "Routage basé sur les fichiers",
          pinia: "Pinia pour la gestion d'état",
          eslint: "ESLint pour la qualité du code",
          environment: "Configuration d'environnement (DEV/UAT/PROD)",
          theme: "Support de thème clair/sombre",
          elementplus: "Framework UI Element Plus",
          i18n: "Support d'internationalisation",
          axios: "Client HTTP Axios"
        },
        environment: {
          title: "⚙️ Configuration de l'Environnement",
          environment: "Environnement:",
          apiBase: "Base API:",
          appName: "Nom de l'App:",
          logoUrl: "URL du Logo:"
        },
        commands: {
          title: "🚀 Commandes d'Environnement",
          development: "Développement",
          uat: "UAT",
          production: "Production",
          devDescription: "Utilise la configuration .env.dev",
          uatDescription: "Utilise la configuration .env.uat",
          prodDescription: "Utilise la configuration .env.prod"
        },
        links: {
          title: "Liens Rapides",
          aboutTitle: "Page À propos",
          aboutDescription: "En savoir plus sur ce projet",
          docsTitle: "Documentation",
          docsDescription: "Trouvez des informations détaillées sur les fonctionnalités de Nuxt",
          githubTitle: "GitHub",
          githubDescription: "Voir le code source et contribuer au projet"
        }
      },
      about: {
        title: "À Propos de Ce Projet",
        subtitle: "Ceci est un modèle d'application Nuxt 4 avec des fonctionnalités de développement modernes.",
        techStack: {
          title: "Pile Technologique",
          nuxt: {
            title: "Nuxt 4",
            description: "La dernière version du framework Nuxt avec des performances améliorées et une meilleure expérience développeur."
          },
          typescript: {
            title: "TypeScript",
            description: "Développement avec types sûrs et support complet de TypeScript."
          },
          pinia: {
            title: "Pinia",
            description: "Gestion d'état moderne qui est intuitive et avec types sûrs."
          },
          eslint: {
            title: "ESLint",
            description: "Outils de qualité de code pour maintenir un code cohérent et propre."
          },
          elementplus: {
            title: "Element Plus",
            description: "Framework UI complet pour Vue 3 avec des thèmes personnalisables."
          },
          i18n: {
            title: "Internationalisation",
            description: "Support multi-langues avec détection automatique de locale."
          },
          axios: {
            title: "Axios",
            description: "Client HTTP basé sur les promesses pour la communication avec les APIs."
          }
        },
        backToHome: "← Retour à l'Accueil"
      },
      theme: {
        light: "Clair",
        dark: "Sombre",
        switchTo: "Passer au mode {mode}"
      },
      language: {
        current: "Langue",
        switch: "Changer de Langue"
      },
      footer: {
        copyright: "© 2025 Nuxt 4 App. Fait avec ❤️ et Nuxt."
      }
    },
    zh: {
      nav: {
        home: "首页",
        about: "关于",
        theme: "主题"
      },
      home: {
        title: "欢迎使用 Nuxt 4!",
        subtitle: "这是您的主页。开始构建一些令人惊叹的东西！",
        features: {
          title: "功能特性",
          nuxt4: "Nuxt 4.0 最新改进",
          typescript: "TypeScript 支持",
          autoimports: "自动导入",
          routing: "基于文件的路由",
          pinia: "Pinia 状态管理",
          eslint: "ESLint 代码质量",
          environment: "环境配置 (DEV/UAT/PROD)",
          theme: "明暗主题支持",
          elementplus: "Element Plus UI 框架",
          i18n: "国际化支持",
          axios: "Axios HTTP 客户端"
        },
        environment: {
          title: "⚙️ 环境配置",
          environment: "环境:",
          apiBase: "API 基础:",
          appName: "应用名称:",
          logoUrl: "Logo URL:"
        },
        commands: {
          title: "🚀 环境命令",
          development: "开发",
          uat: "UAT",
          production: "生产",
          devDescription: "使用 .env.dev 配置",
          uatDescription: "使用 .env.uat 配置",
          prodDescription: "使用 .env.prod 配置"
        },
        links: {
          title: "快速链接",
          aboutTitle: "关于页面",
          aboutDescription: "了解更多关于这个项目",
          docsTitle: "文档",
          docsDescription: "查找有关 Nuxt 功能的详细信息",
          githubTitle: "GitHub",
          githubDescription: "查看源代码并为项目做贡献"
        }
      },
      about: {
        title: "关于这个项目",
        subtitle: "这是一个具有现代开发功能的 Nuxt 4 应用模板。",
        techStack: {
          title: "技术栈",
          nuxt: {
            title: "Nuxt 4",
            description: "最新版本的 Nuxt 框架，具有改进的性能和开发者体验。"
          },
          typescript: {
            title: "TypeScript",
            description: "类型安全的开发，完整的 TypeScript 支持。"
          },
          pinia: {
            title: "Pinia",
            description: "现代状态管理，直观且类型安全。"
          },
          eslint: {
            title: "ESLint",
            description: "代码质量工具，保持一致和干净的代码。"
          },
          elementplus: {
            title: "Element Plus",
            description: "全面的 Vue 3 UI 框架，具有可定制的主题。"
          },
          i18n: {
            title: "国际化",
            description: "多语言支持，自动区域检测。"
          },
          axios: {
            title: "Axios",
            description: "基于 Promise 的 HTTP 客户端，用于 API 通信。"
          }
        },
        backToHome: "← 返回首页"
      },
      theme: {
        light: "明亮",
        dark: "暗黑",
        switchTo: "切换到 {mode} 模式"
      },
      language: {
        current: "语言",
        switch: "切换语言"
      },
      footer: {
        copyright: "© 2025 Nuxt 4 App. 用 ❤️ 和 Nuxt 制作。"
      }
    }
  }
}))