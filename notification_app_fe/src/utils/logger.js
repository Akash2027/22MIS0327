export const log = (level, message, data = null) => {
  const logObj = {
    level,
    message,
    data,
    timestamp: new Date().toISOString()
  };

  // Simulating logging middleware (replace with API if required)
  console.log("LOG:", logObj);
};