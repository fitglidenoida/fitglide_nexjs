module.exports = {
  apps: [
    {
      name: 'fitglide-nextjs',
      script: 'npm',
      args: 'start',
      cwd: '/home/fitglide-nextjs',
      env: {
        PORT: 3001,
        NODE_ENV: 'production',
        HOSTNAME: '0.0.0.0'
      }
    }
  ]
}




