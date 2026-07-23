import { memo, useRef } from "react";
import Card from "../components/Card";
import { Globe } from "../components/Globe";
import LinkedlnBtn from "../components/LinkedlnBtn";
const About = () => {
  const grid2Container = useRef();
  const grid5Container = useRef();
  return (
    <section id="about" className="c-space section-spacing">
      <h2 className="text-heading">About Me</h2>
      <div className="grid grid-cols-1 gap-4 md:grid-cols-6 md:auto-rows-72 mt-12">
        {/* Grid 1 */}
        <div className="flex items-end grid-default-color grid-1">
          <img
            src="./public/assets/coding-pov.png"
            className="absolute scale-[1.75] -right-20 -top-4 
            md:scale-[3] md:left-50 md:inset-y-10 lg:scale-[2.5]"
          />
          <div className="z-10">
            <p className="headtext font-black">I'm Suraj Kumar</p>
            <p className="subtext">
              Computer Science & Engineering undergraduate building impactful
              software and web applications, driven by a passion for clean code,
              problem-solving and continuous learning.
            </p>
          </div>
          <div
            className="absolute inset-x-0 pointer-events-none -bottom-4 h-1/2 
          sm:h-1/3 bg-linear-to-t from-indigo"
          />
        </div>
        {/* Grid 2 */}
        <div className="grid-default1-color grid-2">
          <div
            ref={grid2Container}
            className="flex items-center justify-center w-full h-full"
          >
            <div className="flex h-full w-full items-end justify-center text-3xl font-bold text-gray-400 mb-4 md:text-4xl md:tracking-widest">
              CS FUNDAMENTALS
            </div>
            {/* Base Class */}
            <Card
              style={{ rotate: "0deg", left: "5%", top: "60%" }}
              text="Data Structures"
              containerRef={grid2Container}
            />
            <Card
              style={{ rotate: "0deg", left: "46%", top: "60%" }}
              text="Computer Networks"
              containerRef={grid2Container}
            />

            {/* Upper Class 1 */}
            <Card
              style={{ rotate: "0deg", left: "5%", top: "35%" }}
              text="Algorithms"
              containerRef={grid2Container}
            />
            <Card
              style={{ rotate: "0deg", left: "35%", top: "35%" }}
              text="OOP"
              containerRef={grid2Container}
            />
            <Card
              style={{ rotate: "0deg", left: "53%", top: "35%" }}
              text="Operating System"
              containerRef={grid2Container}
            />
            {/* Upper Class 2 */}
            <Card
              style={{ rotate: "0deg", left: "11%", top: "10%" }}
              text="RDBMS"
              containerRef={grid2Container}
            />
            <Card
              style={{ rotate: "0deg", left: "38%", top: "10%" }}
              text="Software Engineering"
              containerRef={grid2Container}
            />
          </div>
        </div>
        {/* Grid 3 */}
        <div className="grid-black-color grid-3">
          <div className="z-10">
            <p className="headtext">Location & Availability </p>
            <p className="subtext">
              I'm based in India. Open to SDE/SWE and <br />
              Frontend Developer internship <br />
              opportunities across India and <br /> remote roles worldwide.
            </p>
          </div>
          <figure className="absolute left-[30%] top-[10%]">
            <Globe />
          </figure>
        </div>
        {/* Grid 4 */}
        <div className="grid-special-color grid-4">
          <div className="flex flex-col items-center justify-center gap-4 size-full">
            <p className="text-center headtext1">
              Do you want to start a project together ?
            </p>
            <LinkedlnBtn />
          </div>
        </div>
        {/* Grid 5 */}
        <div className="grid-default-color grid-5">
          <div
            ref={grid5Container}
            className="flex items-center justify-center w-full h-full"
          >
            <div className="flex items-start text-[29px] text-gray-400 font-bold tracking-tighter md:text-4xl md:tracking-wide">
              CODE IS SIMPLY LOGIC
              <span className="hidden md:flex md:ml-2.5">IN ACTION</span>
            </div>

            {/* Base Class */}
            <Card
              style={{ rotate: "0deg", left: "7%", top: "70%" }}
              image="assets/logos/cpp.svg"
              containerRef={grid5Container}
            />
            <Card
              style={{ rotate: "0deg", left: "22%", top: "70%" }}
              image="assets/logos/html5.svg"
              containerRef={grid5Container}
            />
            <Card
              style={{ rotate: "0deg", left: "40%", top: "70%" }}
              image="assets/logos/css3.svg"
              containerRef={grid5Container}
            />
            <Card
              style={{ rotate: "0deg", left: "57%", top: "71%" }}
              image="assets/logos/javascript.svg"
              containerRef={grid5Container}
            />
            <Card
              style={{ rotate: "0deg", left: "70%", top: "70%" }}
              image="assets/logos/mongo.svg"
              containerRef={grid5Container}
            />
            <Card
              style={{ rotate: "0deg", left: "82%", top: "70%" }}
              image="assets/logos/vscode.svg"
              containerRef={grid5Container}
            />

            {/* Upper Class */}
            <Card
              style={{ rotate: "0deg", left: "7%", top: "10%" }}
              image="assets/logos/python1.svg"
              containerRef={grid5Container}
            />
            <Card
              style={{ rotate: "0deg", left: "21%", top: "13%" }}
              image="assets/logos/tailwindcss.svg"
              containerRef={grid5Container}
            />
            <Card
              style={{ rotate: "0deg", left: "36%", top: "10%" }}
              image="assets/logos/react.svg"
              containerRef={grid5Container}
            />
            <Card
              style={{ rotate: "0deg", left: "53%", top: "10%" }}
              image="assets/logos/nodejs-icon.svg"
              containerRef={grid5Container}
            />
            <Card
              style={{ rotate: "0deg", left: "68%", top: "10%" }}
              image="assets/logos/express.svg"
              containerRef={grid5Container}
            />
            <Card
              style={{ rotate: "0deg", left: "83%", top: "10%" }}
              image="assets/logos/github.svg"
              containerRef={grid5Container}
            />
          </div>
        </div>
      </div>
    </section>
  );
};

export default memo(About);
