import i18n from "i18next";
import { initReactI18next } from "react-i18next";

// Translation resources
const resources = {
  en: {
    translation: {
      // Navigation
      dashboard: "Dashboard",
      campaigns: "Campaigns",
      team: "Team",
      reports: "Reports",
      settings: "Settings",
      logout: "Logout",

      // Language notifications
      languageChangedTo: "Language changed to {{language}}",
      languageName: {
        en: "English",
        es: "Spanish",
        fr: "French",
      },

      // Dashboard
      totalCampaigns: "Total Campaigns",
      activeUsers: "Active Users",
      totalReach: "Total Reach",
      conversionRate: "Conversion Rate",
      weeklyStatistics: "Weekly Statistics",
      campaignStatus: "Campaign Status",
      recentCampaigns: "Recent Campaigns",
      viewDetails: "View Details",

      // Chart labels
      impressions: "Impressions",
      engagements: "Engagements",
      active: "Active",
      completed: "Completed",
      planning: "Planning",

      // Table headers
      campaign: "Campaign",
      reach: "Reach",
      clicks: "Clicks",
      ctr: "CTR",
      status: "Status",

      // Modal specific translations
      keyMetrics: "Key Metrics",
      totalClicks: "Total Clicks",
      clickThroughRate: "Click Through Rate",
      engagementRate: "Engagement Rate",
      performanceOverview: "Performance Overview",
      roi: "ROI",
      costPerClick: "Cost Per Click",
      below_average: "Below average",
      above_industry: "Above industry standard",
      campaignTimeline: "Campaign Timeline",
      created: "Created",
      launched: "Launched",
      optimized: "Optimized",
      campaignSetup: "Campaign setup completed",
      campaignLive: "Campaign went live",
      performanceTuning: "Performance tuning applied",
      close: "Close",
      editCampaign: "Edit Campaign",
      viewAnalytics: "View Analytics",
      trending: "Trending Up",

      // Report Modal specific translations
      fileSize: "File Size",
      ageDistribution: "Age Distribution",
      genderSplit: "Gender Split",
      male: "Male",
      female: "Female",
      other: "Other",
      topPerformingContent: "Top Performing Content",
      exportData: "Export Data",
      high: "High",
      medium: "Medium",
      low: "Low",

      // Common
      moreLastMonth: "more than last month",
      increase: "increase",
      growth: "growth",
      improvement: "improvement",

      // Team Chat
      teamChat: "Team Chat",
      healthcareMarketingTeam: "Healthcare Marketing Team",
      typeMessage: "Type your message...",
      addEmoji: "Add Emoji",
      attachFile: "Attach File",
      membersOnline: "4 members online",
      you: "You",
      simulatedChatNote: "Simulated chat for prototype",

      // Reports
      campaignReports: "Campaign Reports",
      generateDownloadReports:
        "Generate and download detailed campaign performance reports",
      generatePdfReport: "Generate PDF Report",
      downloadReport: "Download Report",
      recentReports: "Recent Reports",
      dateRange: "Date Range",
      reportType: "Report Type",
      generating: "Generating",
      loadingReports: "Loading reports",

      // Report options
      allCampaigns: "All Campaigns",
      last7Days: "Last 7 Days",
      last30Days: "Last 30 Days",
      last90Days: "Last 90 Days",
      yearToDate: "Year to Date",
      lastYear: "Last Year",
      customRange: "Custom Range",

      // Report types
      performanceSummary: "Performance Summary",
      engagementAnalysis: "Engagement Analysis",
      conversionReport: "Conversion Report",
      roiAnalysis: "ROI Analysis",
      demographicBreakdown: "Demographic Breakdown",
      timeSeriesAnalysis: "Time Series Analysis",

      // Table headers
      reportName: "Report Name",
      generated: "Generated",
      format: "Format",
      actions: "Actions",
      viewReport: "View Report",
      noReportsAvailable: "No reports available",
      downloading: "Downloading",
      viewing: "Viewing",

      // Report descriptions
      comprehensiveQuarterlyAnalysis:
        "Comprehensive quarterly performance analysis",
      campaignAnalysis: "Campaign Analysis",
      detailedEngagementMetrics:
        "Detailed engagement metrics and user behavior",
      roiAnalysisWithProjections:
        "Return on investment analysis with projections",
      conversionFunnelAnalysis:
        "Conversion funnel analysis and optimization recommendations",
      demographicBreakdownInsights:
        "Demographic breakdown and audience insights",
      timeBasedPerformanceTrends:
        "Time-based performance trends and seasonal patterns",
      weeklyReport: "Weekly Report",
      weeklyPerformanceMetrics:
        "Weekly performance metrics for fitness campaigns",
      multiCampaignComparison: "Multi-Campaign Comparison",
      comparativeAnalysisAllCampaigns:
        "Comparative analysis across all active campaigns",

      // Error messages
      failedToFetchReports: "Failed to fetch reports",
      failedToGenerateReport: "Failed to generate report",

      // File size units
      bytes: "Bytes",
      kb: "KB",
      mb: "MB",
      gb: "GB",

      // Report content translations
      executiveSummary: "Executive Summary",
      reportInsightsDescription:
        "This report provides comprehensive insights into campaign performance for the specified parameters.",
      keyPerformanceIndicators: "Key Performance Indicators",
      totalImpressions: "Total Impressions",
      uniqueReach: "Unique Reach",
      costPerAcquisition: "Cost Per Acquisition",
      returnOnInvestment: "Return on Investment",
      performanceAnalysis: "Performance Analysis",
      engagementQuality: "Engagement Quality",
      conversionEfficiency: "Conversion Efficiency",
      recommendations: "Recommendations",
      optimizeTargeting:
        "Optimize targeting for highest-performing demographics",
      adjustMessaging: "Adjust messaging based on engagement patterns",
      reallocateBudget:
        "Consider budget reallocation to top-performing channels",
      implementTesting: "Implement A/B testing for creative variations",
      generatedBy: "Generated by",
      allRightsReserved: "All rights reserved",
      generatedReportFor: "Generated report for",

      // Performance levels
      excellent: "Excellent",
      good: "Good",
      average: "Average",
      aboveAverage: "Above Average",
      belowAverage: "Below Average",

      // Table enhancements
      noReportsFound: "No Reports Found",
      noReportsDescription:
        "There are no reports available at the moment. Generate your first report using the form above.",
      view: "View",
      download: "Download",
      showing: "Showing",
      of: "of",
      showingReports: "showing reports",
      pdfFormat: "PDF Document",
      excelFormat: "Excel Spreadsheet",
      textFormat: "Text File",

      // Settings
      accountSettings: "Account Settings",
      fullName: "Full Name",
      emailAddress: "Email Address",
      role: "Role",
      team: "Team",
      appearance: "Appearance",
      darkMode: "Dark Mode",
      language: "Language",
      notifications: "Notifications",
      defaultLanguage: "Default Language",
      toggleDarkMode: "Toggle between light and dark themes",
      emailNotifications: "Email Notifications",
      receiveEmailDesc: "Receive notifications via email",
      browserNotifications: "Browser Notifications",
      receiveBrowserDesc: "Receive push notifications in browser",
      mobileNotifications: "Mobile Push Notifications",
      receiveMobileDesc: "Receive push notifications on mobile device",
      marketingNotifications: "Marketing Updates",
      receiveMarketingDesc: "Receive updates about new campaigns and features",
      securityNotifications: "Security Alerts",
      receiveSecurityDesc: "Receive important security and account alerts",
      saveChanges: "Save Changes",
      settingsSaved: "Settings saved successfully!",
      resetToDefaults: "Reset to Defaults",
      saving: "Saving",
      manageAccountPreferences:
        "Manage your account and application preferences",
      failedToLoadUserData: "Failed to load user data",
      failedToSaveSettings: "Failed to save settings",
      marketingDirector: "Marketing Director",
      campaignPerformance: "Campaign Performance",
      newCampaign: "New Campaign",
    },
  },
  es: {
    translation: {
      // Navigation
      dashboard: "Panel",
      campaigns: "Campañas",
      team: "Equipo",
      reports: "Informes",
      settings: "Configuración",
      logout: "Cerrar Sesión",

      // Language notifications
      languageChangedTo: "Idioma cambiado a {{language}}",
      languageName: {
        en: "Inglés",
        es: "Español",
        fr: "Francés",
      },

      // Dashboard
      totalCampaigns: "Total de Campañas",
      activeUsers: "Usuarios Activos",
      totalReach: "Alcance Total",
      conversionRate: "Tasa de Conversión",
      weeklyStatistics: "Estadísticas Semanales",
      campaignStatus: "Estado de Campañas",
      recentCampaigns: "Campañas Recientes",
      viewDetails: "Ver Detalles",

      // Chart labels
      impressions: "Impresiones",
      engagements: "Interacciones",
      active: "Activo",
      completed: "Completado",
      planning: "Planificación",
      campaignPerformance: "Rendimiento de Campañas",
      newCampaign: "Nueva Campaña",

      // Table headers
      campaign: "Campaña",
      reach: "Alcance",
      clicks: "Clics",
      ctr: "CTR",
      status: "Estado",

      // Modal specific translations
      keyMetrics: "Métricas Clave",
      totalClicks: "Total de Clics",
      clickThroughRate: "Tasa de Clics",
      engagementRate: "Tasa de Participación",
      performanceOverview: "Resumen de Rendimiento",
      roi: "ROI",
      costPerClick: "Costo por Clic",
      below_average: "Por debajo del promedio",
      above_industry: "Por encima del estándar de la industria",
      campaignTimeline: "Cronología de Campaña",
      created: "Creado",
      launched: "Lanzado",
      optimized: "Optimizado",
      campaignSetup: "Configuración de campaña completada",
      campaignLive: "Campaña en vivo",
      performanceTuning: "Ajuste de rendimiento aplicado",
      close: "Cerrar",
      editCampaign: "Editar Campaña",
      viewAnalytics: "Ver Análisis",
      trending: "Tendencia Alcista",

      // Report Modal specific translations
      fileSize: "Tamaño de Archivo",
      ageDistribution: "Distribución por Edad",
      genderSplit: "División por Género",
      male: "Masculino",
      female: "Femenino",
      other: "Otro",
      topPerformingContent: "Contenido de Mayor Rendimiento",
      exportData: "Exportar Datos",
      high: "Alto",
      medium: "Medio",
      low: "Bajo",

      // Common
      moreLastMonth: "más que el mes pasado",
      increase: "aumento",
      growth: "crecimiento",
      improvement: "mejora",

      // Team Chat
      teamChat: "Chat de Equipo",
      healthcareMarketingTeam: "Equipo de Marketing de Salud",
      typeMessage: "Escribe tu mensaje...",
      addEmoji: "Añadir Emoji",
      attachFile: "Adjuntar Archivo",
      membersOnline: "4 miembros en línea",
      you: "Tú",
      simulatedChatNote: "Chat simulado para prototipo",

      // Reports
      campaignReports: "Informes de Campañas",
      generateDownloadReports:
        "Generar y descargar informes detallados de rendimiento de campañas",
      generatePdfReport: "Generar Informe PDF",
      downloadReport: "Descargar Informe",
      recentReports: "Informes Recientes",
      dateRange: "Rango de Fechas",
      reportType: "Tipo de Informe",
      generating: "Generando",
      loadingReports: "Cargando informes",

      // Report options
      allCampaigns: "Todas las Campañas",
      last7Days: "Últimos 7 Días",
      last30Days: "Últimos 30 Días",
      last90Days: "Últimos 90 Días",
      yearToDate: "Año hasta la Fecha",
      lastYear: "Año Pasado",
      customRange: "Rango Personalizado",

      // Report types
      performanceSummary: "Resumen de Rendimiento",
      engagementAnalysis: "Análisis de Participación",
      conversionReport: "Informe de Conversión",
      roiAnalysis: "Análisis de ROI",
      demographicBreakdown: "Desglose Demográfico",
      timeSeriesAnalysis: "Análisis de Series Temporales",

      // Table headers
      reportName: "Nombre del Informe",
      generated: "Generado",
      format: "Formato",
      actions: "Acciones",
      viewReport: "Ver Informe",
      noReportsAvailable: "No hay informes disponibles",
      downloading: "Descargando",
      viewing: "Viendo",

      // Report descriptions
      comprehensiveQuarterlyAnalysis:
        "Análisis integral de rendimiento trimestral",
      campaignAnalysis: "Análisis de Campaña",
      detailedEngagementMetrics:
        "Métricas detalladas de participación y comportamiento del usuario",
      roiAnalysisWithProjections:
        "Análisis de retorno de inversión con proyecciones",
      conversionFunnelAnalysis:
        "Análisis del embudo de conversión y recomendaciones de optimización",
      demographicBreakdownInsights:
        "Desglose demográfico e insights de audiencia",
      timeBasedPerformanceTrends:
        "Tendencias de rendimiento basadas en el tiempo y patrones estacionales",
      weeklyReport: "Informe Semanal",
      weeklyPerformanceMetrics:
        "Métricas de rendimiento semanal para campañas de fitness",
      multiCampaignComparison: "Comparación Multi-Campaña",
      comparativeAnalysisAllCampaigns:
        "Análisis comparativo de todas las campañas activas",

      // Error messages
      failedToFetchReports: "Error al obtener informes",
      failedToGenerateReport: "Error al generar informe",

      // File size units
      bytes: "Bytes",
      kb: "KB",
      mb: "MB",
      gb: "GB",

      // Report content translations
      executiveSummary: "Resumen Ejecutivo",
      reportInsightsDescription:
        "Este informe proporciona información integral sobre el rendimiento de la campaña para los parámetros especificados.",
      keyPerformanceIndicators: "Indicadores Clave de Rendimiento",
      totalImpressions: "Impresiones Totales",
      uniqueReach: "Alcance Único",
      costPerAcquisition: "Costo por Adquisición",
      returnOnInvestment: "Retorno de Inversión",
      performanceAnalysis: "Análisis de Rendimiento",
      engagementQuality: "Calidad de Participación",
      conversionEfficiency: "Eficiencia de Conversión",
      recommendations: "Recomendaciones",
      optimizeTargeting:
        "Optimizar segmentación para demografías de mayor rendimiento",
      adjustMessaging: "Ajustar mensajería basada en patrones de participación",
      reallocateBudget:
        "Considerar reasignación de presupuesto a canales de mejor rendimiento",
      implementTesting: "Implementar pruebas A/B para variaciones creativas",
      generatedBy: "Generado por",
      allRightsReserved: "Todos los derechos reservados",
      generatedReportFor: "Informe generado para",

      // Performance levels
      excellent: "Excelente",
      good: "Bueno",
      average: "Promedio",
      aboveAverage: "Sobre el Promedio",
      belowAverage: "Bajo el Promedio",

      // Table enhancements
      noReportsFound: "No se Encontraron Informes",
      noReportsDescription:
        "No hay informes disponibles en este momento. Genera tu primer informe usando el formulario de arriba.",
      view: "Ver",
      download: "Descargar",
      showing: "Mostrando",
      of: "de",
      showingReports: "mostrando informes",
      pdfFormat: "Documento PDF",
      excelFormat: "Hoja de Cálculo Excel",
      textFormat: "Archivo de Texto",

      // Settings
      accountSettings: "Configuración de Cuenta",
      fullName: "Nombre Completo",
      emailAddress: "Dirección de Email",
      role: "Rol",
      team: "Equipo",
      appearance: "Apariencia",
      darkMode: "Modo Oscuro",
      language: "Idioma",
      notifications: "Notificaciones",
      defaultLanguage: "Idioma Predeterminado",
      toggleDarkMode: "Alternar entre temas claro y oscuro",
      emailNotifications: "Notificaciones por Email",
      receiveEmailDesc: "Recibir notificaciones por correo electrónico",
      browserNotifications: "Notificaciones del Navegador",
      receiveBrowserDesc: "Recibir notificaciones push en el navegador",
      mobileNotifications: "Notificaciones Push Móviles",
      receiveMobileDesc: "Recibir notificaciones push en dispositivo móvil",
      marketingNotifications: "Actualizaciones de Marketing",
      receiveMarketingDesc:
        "Recibir actualizaciones sobre nuevas campañas y funciones",
      securityNotifications: "Alertas de Seguridad",
      receiveSecurityDesc: "Recibir alertas importantes de seguridad y cuenta",
      saveChanges: "Guardar Cambios",
      settingsSaved: "¡Configuración guardada exitosamente!",
      resetToDefaults: "Restablecer Predeterminados",
      saving: "Guardando",
      manageAccountPreferences:
        "Gestiona tu cuenta y preferencias de aplicación",
      failedToLoadUserData: "Error al cargar datos del usuario",
      failedToSaveSettings: "Error al guardar configuración",
      marketingDirector: "Director de Marketing",
    },
  },
  fr: {
    translation: {
      // Navigation
      dashboard: "Tableau de Bord",
      campaigns: "Campagnes",
      team: "Équipe",
      reports: "Rapports",
      settings: "Paramètres",
      logout: "Déconnexion",

      // Language notifications
      languageChangedTo: "Langue changée en {{language}}",
      languageName: {
        en: "Anglais",
        es: "Espagnol",
        fr: "Français",
      },

      // Dashboard
      totalCampaigns: "Total des Campagnes",
      activeUsers: "Utilisateurs Actifs",
      totalReach: "Portée Totale",
      conversionRate: "Taux de Conversion",
      weeklyStatistics: "Statistiques Hebdomadaires",
      campaignStatus: "Statut des Campagnes",
      recentCampaigns: "Campagnes Récentes",
      viewDetails: "Voir Détails",

      // Chart labels
      impressions: "Impressions",
      engagements: "Engagements",
      active: "Actif",
      completed: "Terminé",
      planning: "Planification",
      campaignPerformance: "Performance des Campagnes",
      newCampaign: "Nouvelle Campagne",

      // Table headers
      campaign: "Campagne",
      reach: "Portée",
      clicks: "Clics",
      ctr: "CTR",
      status: "Statut",

      // Modal specific translations
      keyMetrics: "Métriques Clés",
      totalClicks: "Total des Clics",
      clickThroughRate: "Taux de Clic",
      engagementRate: "Taux d'Engagement",
      performanceOverview: "Aperçu des Performances",
      roi: "ROI",
      costPerClick: "Coût par Clic",
      below_average: "En dessous de la moyenne",
      above_industry: "Au-dessus du standard de l'industrie",
      campaignTimeline: "Chronologie de Campagne",
      created: "Créé",
      launched: "Lancé",
      optimized: "Optimisé",
      campaignSetup: "Configuration de campagne terminée",
      campaignLive: "Campagne en direct",
      performanceTuning: "Réglage de performance appliqué",
      close: "Fermer",
      editCampaign: "Modifier Campagne",
      viewAnalytics: "Voir Analyses",
      trending: "Tendance Haussière",

      // Report Modal specific translations
      fileSize: "Taille du Fichier",
      ageDistribution: "Distribution par Âge",
      genderSplit: "Répartition par Genre",
      male: "Masculin",
      female: "Féminin",
      other: "Autre",
      topPerformingContent: "Contenu le Plus Performant",
      exportData: "Exporter Données",
      high: "Élevé",
      medium: "Moyen",
      low: "Faible",

      // Common
      moreLastMonth: "de plus que le mois dernier",
      increase: "augmentation",
      growth: "croissance",
      improvement: "amélioration",

      // Team Chat
      teamChat: "Chat d'Équipe",
      healthcareMarketingTeam: "Équipe Marketing de Santé",
      typeMessage: "Tapez votre message...",
      addEmoji: "Ajouter un Emoji",
      attachFile: "Joindre un Fichier",
      membersOnline: "4 membres en ligne",
      you: "Vous",
      simulatedChatNote: "Chat simulé pour prototype",

      // Reports
      campaignReports: "Rapports de Campagnes",
      generateDownloadReports:
        "Générer et télécharger des rapports détaillés de performance de campagne",
      generatePdfReport: "Générer un Rapport PDF",
      downloadReport: "Télécharger le Rapport",
      recentReports: "Rapports Récents",
      dateRange: "Plage de Dates",
      reportType: "Type de Rapport",
      generating: "Génération en cours",
      loadingReports: "Chargement des rapports",

      // Report options
      allCampaigns: "Toutes les Campagnes",
      last7Days: "7 Derniers Jours",
      last30Days: "30 Derniers Jours",
      last90Days: "90 Derniers Jours",
      yearToDate: "Année en Cours",
      lastYear: "Année Dernière",
      customRange: "Plage Personnalisée",

      // Report types
      performanceSummary: "Résumé de Performance",
      engagementAnalysis: "Analyse d'Engagement",
      conversionReport: "Rapport de Conversion",
      roiAnalysis: "Analyse ROI",
      demographicBreakdown: "Répartition Démographique",
      timeSeriesAnalysis: "Analyse de Séries Temporelles",

      // Table headers
      reportName: "Nom du Rapport",
      generated: "Généré",
      format: "Format",
      actions: "Actions",
      viewReport: "Voir le Rapport",
      noReportsAvailable: "Aucun rapport disponible",
      downloading: "Téléchargement",
      viewing: "Visualisation",

      // Report descriptions
      comprehensiveQuarterlyAnalysis:
        "Analyse complète des performances trimestrielles",
      campaignAnalysis: "Analyse de Campagne",
      detailedEngagementMetrics:
        "Métriques détaillées d'engagement et comportement utilisateur",
      roiAnalysisWithProjections:
        "Analyse du retour sur investissement avec projections",
      conversionFunnelAnalysis:
        "Analyse de l'entonnoir de conversion et recommandations d'optimisation",
      demographicBreakdownInsights:
        "Répartition démographique et insights d'audience",
      timeBasedPerformanceTrends:
        "Tendances de performance basées sur le temps et modèles saisonniers",
      weeklyReport: "Rapport Hebdomadaire",
      weeklyPerformanceMetrics:
        "Métriques de performance hebdomadaires pour campagnes fitness",
      multiCampaignComparison: "Comparaison Multi-Campagnes",
      comparativeAnalysisAllCampaigns:
        "Analyse comparative de toutes les campagnes actives",

      // Error messages
      failedToFetchReports: "Échec de récupération des rapports",
      failedToGenerateReport: "Échec de génération du rapport",

      // File size units
      bytes: "Octets",
      kb: "Ko",
      mb: "Mo",
      gb: "Go",

      // Report content translations
      executiveSummary: "Résumé Exécutif",
      reportInsightsDescription:
        "Ce rapport fournit des insights complets sur la performance de campagne pour les paramètres spécifiés.",
      keyPerformanceIndicators: "Indicateurs Clés de Performance",
      totalImpressions: "Impressions Totales",
      uniqueReach: "Portée Unique",
      costPerAcquisition: "Coût par Acquisition",
      returnOnInvestment: "Retour sur Investissement",
      performanceAnalysis: "Analyse de Performance",
      engagementQuality: "Qualité d'Engagement",
      conversionEfficiency: "Efficacité de Conversion",
      recommendations: "Recommandations",
      optimizeTargeting:
        "Optimiser le ciblage pour les démographies les plus performantes",
      adjustMessaging: "Ajuster les messages selon les modèles d'engagement",
      reallocateBudget:
        "Considérer la réallocation budgétaire vers les canaux les plus performants",
      implementTesting:
        "Implémenter des tests A/B pour les variations créatives",
      generatedBy: "Généré par",
      allRightsReserved: "Tous droits réservés",
      generatedReportFor: "Rapport généré pour",

      // Performance levels
      excellent: "Excellent",
      good: "Bon",
      average: "Moyen",
      aboveAverage: "Au-dessus de la Moyenne",
      belowAverage: "En-dessous de la Moyenne",

      // Table enhancements
      noReportsFound: "Aucun Rapport Trouvé",
      noReportsDescription:
        "Il n'y a aucun rapport disponible pour le moment. Générez votre premier rapport en utilisant le formulaire ci-dessus.",
      view: "Voir",
      download: "Télécharger",
      showing: "Affichage",
      of: "de",
      showingReports: "affichage des rapports",
      pdfFormat: "Document PDF",
      excelFormat: "Feuille de Calcul Excel",
      textFormat: "Fichier Texte",

      // Settings
      accountSettings: "Paramètres de Compte",
      fullName: "Nom Complet",
      emailAddress: "Adresse Email",
      role: "Rôle",
      team: "Équipe",
      appearance: "Apparence",
      darkMode: "Mode Sombre",
      language: "Langue",
      notifications: "Notifications",
      defaultLanguage: "Langue par Défaut",
      toggleDarkMode: "Basculer entre les thèmes clair et sombre",
      emailNotifications: "Notifications Email",
      receiveEmailDesc: "Recevoir des notifications par email",
      browserNotifications: "Notifications du Navigateur",
      receiveBrowserDesc: "Recevoir des notifications push dans le navigateur",
      mobileNotifications: "Notifications Push Mobiles",
      receiveMobileDesc: "Recevoir des notifications push sur appareil mobile",
      marketingNotifications: "Mises à Jour Marketing",
      receiveMarketingDesc:
        "Recevoir des mises à jour sur les nouvelles campagnes et fonctionnalités",
      securityNotifications: "Alertes de Sécurité",
      receiveSecurityDesc:
        "Recevoir des alertes importantes de sécurité et de compte",
      saveChanges: "Sauvegarder les Modifications",
      settingsSaved: "Paramètres sauvegardés avec succès !",
      resetToDefaults: "Réinitialiser aux Valeurs par Défaut",
      saving: "Sauvegarde",
      manageAccountPreferences:
        "Gérez votre compte et les préférences d'application",
      failedToLoadUserData: "Échec du chargement des données utilisateur",
      failedToSaveSettings: "Échec de la sauvegarde des paramètres",
      marketingDirector: "Directeur Marketing",
    },
  },
};

// Language options
export const languageOptions = {
  en: "English",
  es: "Español",
  fr: "Français",
};

i18n.use(initReactI18next).init({
  resources,
  lng: localStorage.getItem("language") || "en",
  fallbackLng: "en",
  debug: false,

  interpolation: {
    escapeValue: false,
  },
});

export default i18n;
