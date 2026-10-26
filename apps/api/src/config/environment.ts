const requiredInProduction = [
  "DATABASE_URL",
  "JWT_SECRET",
  "CORS_ORIGIN",
] as const;

export function validateEnvironment(config: Record<string, unknown>) {
  const environment = String(config.NODE_ENV ?? "development");

  if (environment === "production") {
    for (const key of requiredInProduction) {
      if (!String(config[key] ?? "").trim()) {
        throw new Error(`${key} is required in production.`);
      }
    }
  }

  const databaseUrl = String(config.DATABASE_URL ?? "");
  if (databaseUrl && !/^postgres(?:ql)?:\/\//.test(databaseUrl)) {
    throw new Error("DATABASE_URL must be a PostgreSQL connection URL.");
  }

  const jwtSecret = String(config.JWT_SECRET ?? "");
  if (jwtSecret && jwtSecret.length < 32) {
    throw new Error("JWT_SECRET must contain at least 32 characters.");
  }

  const corsOrigins = String(config.CORS_ORIGIN ?? "")
    .split(",")
    .map((origin) => origin.trim())
    .filter(Boolean);
  for (const origin of corsOrigins) {
    try {
      const url = new URL(origin);
      if (!["http:", "https:"].includes(url.protocol) || url.origin !== origin)
        throw new Error();
    } catch {
      throw new Error(`CORS_ORIGIN contains an invalid origin: ${origin}`);
    }
  }

  const smtpValues = ["SMTP_HOST", "SMTP_USER", "SMTP_PASS"].map((key) =>
    String(config[key] ?? "").trim(),
  );
  if (smtpValues.some(Boolean) && !smtpValues.every(Boolean)) {
    throw new Error(
      "SMTP_HOST, SMTP_USER, and SMTP_PASS must be configured together.",
    );
  }

  const cloudinaryValues = [
    "CLOUDINARY_CLOUD_NAME",
    "CLOUDINARY_API_KEY",
    "CLOUDINARY_API_SECRET",
  ].map((key) => String(config[key] ?? "").trim());
  if (cloudinaryValues.some(Boolean) && !cloudinaryValues.every(Boolean)) {
    throw new Error("All CLOUDINARY_* variables must be configured together.");
  }

  return config;
}
