import Image from "next/image";
import React from "react";

export const listing: React.FC<any> = ({task}) => {
  return (
      <div>
        <p>{task}</p>
      </div>
  );
};
