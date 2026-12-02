import React, { useEffect } from 'react';

const withLogger = (WrappedComponent, componentName) => {
  return (props) => {
    useEffect(() => {
      console.log(`Visitor viewed: ${componentName}`);
    }, []);

    return <WrappedComponent {...props} />;
  };
};

export default withLogger;
