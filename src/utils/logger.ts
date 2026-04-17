export const logger = {
  info: (message: string, meta?: any) => {
    console.log(
      JSON.stringify({
        level: "INFO",
        time: new Date().toISOString(),
        message,
        meta: meta || {},
      })
    );
  },

  error: (message: string, error?: any) => {
    console.error(
      JSON.stringify({
        level: "ERROR",
        time: new Date().toISOString(),
        message,
        error: error?.message || error,
        stack: error?.stack || null,
      })
    );
  },

  warn: (message: string, meta?: any) => {
    console.warn(
      JSON.stringify({
        level: "WARN",
        time: new Date().toISOString(),
        message,
        meta: meta || {},
      })
    );
  },
};