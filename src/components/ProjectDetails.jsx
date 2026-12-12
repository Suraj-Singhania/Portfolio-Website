import { motion } from "motion/react";

const ProjectDetails = ({
  title,
  description,
  subDescription,
  href,
  image,
  tags,
  closeCard,
}) => {
  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center w-full h-full overflow-hidden backdrop-blur-sm">
      <motion.div
        className="relative max-w-2xl border shadow-sm rounded-2xl bg-linear-to-l from-midnight to-navy border-white/10"
        initial={{ opacity: 0, scale: 0.5 }}
        animate={{ opacity: 1, scale: 1 }}
      >
        <button
          onClick={closeCard}
          className="absolute p-1 rounded-sm top-5 right-5 bg-midnight hover:bg-gray-700"
        >
          <img src="assets/close.svg" className="w-6 h-6" />
        </button>
        <img src={image} alt={title} className="w-full h-[75%] rounded-t-2xl" />
        <div className="p-4">
          <h5 className="headtext font-bold">{title}</h5>
          <p className="mb-3 font-normal text-neutral-400">{description}</p>
          <ul className="mb-3 font-normal text-neutral-400 list-disc list-inside">
            {subDescription.map((subDes, index) => (
              <li key={index}>{subDes}</li>
            ))}
          </ul>
          <div className="flex items-center justify-between mt-4">
            <div className="flex gap-3">
              {tags.map((tag) => (
                <img
                  key={tag.id}
                  src={tag.path}
                  alt={tag.name}
                  className="rounded-lg size-10 hover-animation"
                />
              ))}
            </div>
            <a
              href={href}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-1 font-medium hover-animation"
            >
              View Project
              <img src="assets/arrow-up.svg" alt="" />
            </a>
          </div>
        </div>
      </motion.div>
    </div>
  );
};

export default ProjectDetails;
