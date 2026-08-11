module.exports = {
  apps: [
    {
      name: "upvera",
      script: "npm",
      args: "run start",
      cwd: "/var/www/upvera",
      env: {
        NODE_ENV: "production"
      }
    }
  ]
};
