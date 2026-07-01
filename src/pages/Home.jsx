import React from "react";
import Video from "../components/Video";
import HomeHeroText from '../components/HomeHeroText'
import HomeBottomText from '../components/HomeBottomText'
import HeroMiddleContent from "../components/HeroMiddleContent";

const Home = () => {
  return (
    <div >
      <div className="h-screen w-screen fixed text-white">
        <Video />
      </div>
      <div className=" h-screen w-screen relative flex flex-col justify-between">
        <HomeHeroText />
        <HeroMiddleContent />
        <HomeBottomText />
      </div>
    </div>
  );
};

export default Home;
