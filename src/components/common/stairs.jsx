// import { useGSAP } from "@gsap/react";
import { useGSAP } from "@gsap/react";
import gsap from "gsap";
import { useRef } from "react";
import { useLocation } from "react-router";


const stairs = () => {
const currentPath =  useLocation().pathname;
console.log(currentPath);


    const stairParentRef = useRef(null)
    useGSAP(function () {
    const tl = gsap.timeline();
    tl.to(stairParentRef.current, {
        display:'block'
    })
    tl.from(".stair", {
      height: 0,
      stagger: {
        amount: -0.25,
      },
    });
    tl.to(".stair", {
      y: "100%",
      stagger: {
        amount: -0.25,
      },
    });
    tl.to(stairParentRef.current,{
        display:'none'
    })
  },[currentPath]);
  return (
    <div>
        <div ref={stairParentRef} className="h-screen w-full fixed top-0 z-10 "> 
        <div className=" w-full h-screen flex">
          <div className="stair h-full w-1/5 bg-black"></div>
          <div className="stair h-full w-1/5 bg-black"></div>
          <div className="stair h-full w-1/5 bg-black"></div>
          <div className="stair h-full w-1/5 bg-black"></div>
          <div className="stair h-full w-1/5 bg-black"></div>
        </div>
      </div>
    </div>
  )
}

export default stairs