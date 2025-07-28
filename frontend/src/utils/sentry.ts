// Sentry placeholder - install @sentry/react for error tracking
const Sentry = {
  captureException: (error: Error) => console.error('Sentry not configured:', error),
  captureMessage: (message: string) => console.log('Sentry not configured:', message),
};

export default Sentry;