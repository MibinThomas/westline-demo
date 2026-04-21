module.exports = {
  apps: [
    {
      name: "westline-technical",
      script: "server.js", // Next.js standalone outputs a 'server.js' file
      cwd: "./.next/standalone",
      instances: "max", // Or a specific number of instances to run
      exec_mode: "cluster", // Enables PM2's cluster mode to utilize multiple CPU cores
      watch: true,
      env: {
        NODE_ENV: "production",
        PORT: 3000,
      },
      env_production: {
        NODE_ENV: "production",
        PORT: 3000, // Optional: the port you want PM2 to run your app on. If you're using Nginx reverse proxy or Hostinger's assigned port, adjust this.
      },
    },
  ],
};
