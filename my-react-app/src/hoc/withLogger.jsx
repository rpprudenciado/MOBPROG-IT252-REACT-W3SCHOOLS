import { useEffect } from 'react';

const withLogger = (WrappedComponent, componentName) => {
  const LoggedComponent = (props) => {
    useEffect(() => {
      if (import.meta.env.DEV) {
        console.debug(`[Portfolio Trace] Mounted: ${componentName}`);
      }
    }, []);

    return <WrappedComponent {...props} />;
  };

  LoggedComponent.displayName = `withLogger(${componentName})`;
  return LoggedComponent;
};

export default withLogger;
