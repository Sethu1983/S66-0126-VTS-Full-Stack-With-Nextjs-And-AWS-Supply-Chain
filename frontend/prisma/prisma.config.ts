const config = {
  database: {
    url: process.env.DATABASE_URL,
  },
  schema: './prisma/schema.prisma',
};

export default config;