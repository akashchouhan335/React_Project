import React from "react";

const Video = ({ className = "" }) => {
  return (
    <video className={` w-full h-full object-cover ${className} `} autoPlay loop muted 
    src ="/Video/69496b2d.mp4"/>
  );
};

export default Video;
