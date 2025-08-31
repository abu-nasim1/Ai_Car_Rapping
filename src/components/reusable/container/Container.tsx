import React from "react";

type ContainerProps = {
  children: React.ReactNode;
  className?: string; 
};

const Container: React.FC<ContainerProps> = ({ children, className = "" }) => {
  return (
    <div className={`px-4 mx-auto max-w-10/12 sm:px-6 ${className}`}>
      {children}
    </div>
  );
};

export default Container;
