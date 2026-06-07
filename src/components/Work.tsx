import "./styles/Work.css";
import WorkImage from "./WorkImage";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { useGSAP } from "@gsap/react";

gsap.registerPlugin(ScrollTrigger, useGSAP);

const Work = () => {
  useGSAP(() => {
    const getTranslateX = () => {
      const box = document.getElementsByClassName("work-box");
      if (!box || box.length === 0) return 0;
      const workContainer = document.querySelector(".work-container");
      if (!workContainer) return 0;
      const rectLeft = workContainer.getBoundingClientRect().left;
      const rect = box[0].getBoundingClientRect();
      const parentWidth = box[0].parentElement!.getBoundingClientRect().width;
      let padding: number =
        parseInt(window.getComputedStyle(box[0]).padding) / 2;
      return rect.width * box.length - (rectLeft + parentWidth) + padding;
    };

    let timeline = gsap.timeline({
      scrollTrigger: {
        trigger: ".work-section",
        start: "top top",
        end: () => `+=${getTranslateX()}`, // Use actual scroll width dynamically
        scrub: true,
        pin: true,
        id: "work",
        invalidateOnRefresh: true,
      },
    });

    timeline.to(".work-flex", {
      x: () => -getTranslateX(),
      ease: "none",
    });
  }, []);
  return (
    <div className="work-section" id="work">
      <div className="work-container section-container">
        <h2>
          My <span>Work</span>
        </h2>
        <div className="work-flex">
          {[
            {
              name: "AI Interview Buddy",
              category: "AI Platform / Web Application",
              tools: "Lovable AI, React, TypeScript, Supabase, Tailwind CSS",
              image: "/images/ai_interview_buddy.png",
              link: "https://ai-interview-buddy-04.lovable.app/",
            },
            {
              name: "Smart Doctor Appointment Platform",
              category: "Web Application / AI",
              tools: "ReactJS, Spring Boot, SQL, DBMS",
              image: "/images/doc_appointment.png",
            },
            {
              name: "AI Powered Digital Epidemiologist",
              category: "AI",
              tools: "LSTM, XGBOOST, CNN",
              image: "/images/ai_epidemiologist.png",
            },
            {
              name: "Plant Diseases Prediction",
              category: "Deep Learning",
              tools: "Python, TensorFlow, OpenCV, NumPy",
              image: "/images/plant_disease.png",
            },
            {
              name: "Self Driving Car",
              category: "Machine Learning",
              tools: "OpenCV, CNN, Raspberry Pi, Python",
              image: "/images/self_driving.png",
            }
          ].map((project, index) => (
            <div className="work-box" key={index}>
              <div className="work-info">
                <div className="work-title">
                  <h3>0{index + 1}</h3>

                  <div>
                    <h4>{project.name}</h4>
                    <p>{project.category}</p>
                  </div>
                </div>
                <h4>Tools and features</h4>
                <p>{project.tools}</p>
              </div>
              <WorkImage image={project.image} alt={project.name} link={project.link} />
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};

export default Work;
