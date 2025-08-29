module.exports = {
  apps: [
    {
      name: 'automate-landing',
      script: 'npm',
      args: 'run dev',
      cwd: '/home/user/webapp',
      env: {
        NODE_ENV: 'development',
        PORT: 3000
      },
      watch: false,
      instances: 1,
      exec_mode: 'fork',
      max_restarts: 10,
      min_uptime: '10s'
    }
  ]
}