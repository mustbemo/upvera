import { defineConfig } from "@neon/config/v1";

export default defineConfig({
  preview: {
    buckets: {
      "upvera-assets": { access: "public_read" },
    },
  },
});
