const DEFAULT_ALLOWED_ORIGINS = ['http://localhost:5173'];

const getAllowedOrigins = () => {
  const raw = process.env.CORS_ORIGIN;
  if (!raw || raw.trim() === '') {
    return DEFAULT_ALLOWED_ORIGINS;
  }
  return raw
    .split(',')
    .map((origin) => origin.trim())
    .filter(Boolean);
};

export const corsMiddleware = (req, res, next) => {
  const allowedOrigins = getAllowedOrigins();
  const requestOrigin = req.headers?.origin;

  if (requestOrigin && (allowedOrigins.includes('*') || allowedOrigins.includes(requestOrigin))) {
    res.setHeader('Access-Control-Allow-Origin', requestOrigin);
    res.setHeader('Vary', 'Origin');
  }

  res.setHeader('Access-Control-Allow-Methods', 'GET,POST,PUT,DELETE,OPTIONS');
  res.setHeader('Access-Control-Allow-Headers', 'Content-Type,X-Token');
  res.setHeader('Access-Control-Allow-Credentials', 'true');

  if (req.method === 'OPTIONS') {
    return res.status(204).end();
  }

  return next();
};

export default corsMiddleware;
