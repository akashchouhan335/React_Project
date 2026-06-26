import React, { useRef } from "react";
import { useGSAP } from "@gsap/react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/all";

const Agents = () => {
  const imageDivRef = useRef(null);
  const imageRef = useRef(null);

  const imageArray = [
    "/Image/img1.jpg",
    "/Image/im2.jpg",
    "/Image/img3.jpg",
    "/Image/img4.jpg",
    "/Image/umg5.jpg",
    "/Image/img6.jpg",
    "/Image/img7.jpg",
  ];

  gsap.registerPlugin(ScrollTrigger);

  useGSAP(function () {
    gsap.to(imageDivRef.current, {
      scrollTrigger: {
        trigger: imageDivRef.current,
        markers: true,
        start: "top 18.5%",
        end: "top -100%",
        scrub: true,
        pin: true,
        onUpdate: (self) => {
          const imageIndex = Math.min(
            Math.floor(self.progress * imageArray.length),
            imageArray.length - 1,
          );

          imageRef.current.src = imageArray[imageIndex];
        },
      },
    });
  });

  return (
    <div>
      <div className="section1 ">
        <div
          ref={imageDivRef}
          className=" absolute h-[19vw] overflow-hidden rounded-3xl top-[8vw] left-[30vw] w-[15vw] bg-red-500"
        >
          <img
            ref={imageRef}
            className="object-cover"
            src="\public\Image\img1.jpg"
            alt=""
          />
        </div>
        <div className="relative flex justify-center mt-[53vh]">
          <h1 className="text-[19vw] font-[font2] leading-[16vw] text-center ">
            SEVEN7Y <br />
            TWO
          </h1>
        </div>
        <div className=" pl-[50%]">
          <p className=" text-[3vw] leading-[4vw]">
            &nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;
            We’re inquisitive and open-minded, and we make sure creativity
            crowds out ego from every corner. A brand is a living thing, with
            values, a personality and a story. If we ignore that, we can achieve
            short-term success, but not influence that goes the distance. We
            bring that perspective to every brand story we help tell.
          </p>
        </div>
      </div>
      <div className="section2"></div>
    </div>
  );
};

export default Agents;
