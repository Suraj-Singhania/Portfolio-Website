import LCScoreMeter from "../components/LCScoreMeter";
import CFScoreMeter from "../components/CFScoreMeter";

const CodingProfile = () => {
  return (
    <section id="profile" className="w-full c-space section-spacing">
      <h2 className="text-heading relative mb-30">Coding Profiles</h2>
      <div className="flex gap-4 flex-col md:flex-row">
        <LCScoreMeter />
        <CFScoreMeter />
      </div>
    </section>
  );
};

export default CodingProfile;
