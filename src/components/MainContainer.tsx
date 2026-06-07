import { lazy, PropsWithChildren, Suspense, useEffect, useLayoutEffect, useState } from "react";
import About from "./About";
import Career from "./Career";
import Contact from "./Contact";
import Cursor from "./Cursor";
import Landing from "./Landing";
import Navbar, { setSmoother } from "./Navbar";
import SocialIcons from "./SocialIcons";
import WhatIDo from "./WhatIDo";
import Work from "./Work";
import setSplitText from "./utils/splitText";
import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { ScrollSmoother } from "gsap-trial/ScrollSmoother";

gsap.registerPlugin(ScrollTrigger, ScrollSmoother);

const TechStack = lazy(() => import("./TechStack"));

const MainContainer = ({ children }: PropsWithChildren) => {
  const [isDesktopView, setIsDesktopView] = useState<boolean>(
    window.innerWidth > 1024
  );
  const [smootherReady, setSmootherReady] = useState<boolean>(false);

  useLayoutEffect(() => {
    const instance = ScrollSmoother.create({
      wrapper: "#smooth-wrapper",
      content: "#smooth-content",
      smooth: 1.7,
      speed: 1.7,
      effects: true,
      autoResize: true,
      ignoreMobileResize: true,
    });

    instance.scrollTop(0);
    instance.paused(true);

    setSmoother(instance);
    setSmootherReady(true);
  }, []);

  useEffect(() => {
    const resizeHandler = () => {
      if (smootherReady) {
        setSplitText();
      }
      setIsDesktopView(window.innerWidth > 1024);
    };
    if (smootherReady) {
      resizeHandler();
    }
    window.addEventListener("resize", resizeHandler);
    return () => {
      window.removeEventListener("resize", resizeHandler);
    };
  }, [isDesktopView, smootherReady]);

  return (
    <div className="container-main">
      <Cursor />
      <Navbar />
      <SocialIcons />
      {isDesktopView && children}
      <div id="smooth-wrapper">
        <div id="smooth-content">
          <div className="container-main">
            {smootherReady && (
              <>
                <Landing>{!isDesktopView && children}</Landing>
                <About />
                <WhatIDo />
                <Career />
                <Work />
                {isDesktopView && (
                  <Suspense fallback={<div>Loading....</div>}>
                    <TechStack />
                  </Suspense>
                )}
                <Contact />
              </>
            )}
          </div>
        </div>
      </div>
    </div>
  );
};

export default MainContainer;
