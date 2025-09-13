// Health check endpoint for Docker container
export default defineEventHandler(async (event) => {
  try {
    // Basic health check
    const health = {
      status: 'healthy',
      timestamp: new Date().toISOString(),
      uptime: process.uptime(),
      version: process.env.npm_package_version || '1.0.0',
      node_version: process.version,
      memory: {
        used: Math.round(process.memoryUsage().heapUsed / 1024 / 1024),
        total: Math.round(process.memoryUsage().heapTotal / 1024 / 1024),
        external: Math.round(process.memoryUsage().external / 1024 / 1024),
        rss: Math.round(process.memoryUsage().rss / 1024 / 1024)
      },
      environment: process.env.NODE_ENV || 'development'
    }

    // Optional: Add database connectivity check if DATABASE_URL is configured
    if (process.env.DATABASE_URL) {
      health.database = {
        connected: true, // You would implement actual DB ping here
        url: process.env.DATABASE_URL.replace(/:[^:@]*@/, ':***@') // Hide password
      }
    }

    return health
  } catch (error) {
    // Return error status
    throw createError({
      statusCode: 503,
      statusMessage: 'Service Unavailable',
      data: {
        status: 'unhealthy',
        error: error.message,
        timestamp: new Date().toISOString()
      }
    })
  }
})