// Minimal diagnostic endpoint to isolate the serverless crash
export default function handler(req, res) {
  res.status(200).json({
    ok: true,
    node: process.version,
    env: {
      hasDatabaseUrl: Boolean(process.env.DATABASE_URL),
      nodeEnv: process.env.NODE_ENV,
      hasVercel: Boolean(process.env.VERCEL),
    },
  });
}
