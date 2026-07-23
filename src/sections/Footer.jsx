import { mySocials } from "../constants";

const Footer = () => {
  return (
    <section className="flex flex-wrap items-center justify-between gap-5 pb-4 text-md text-neutral-400 c-space md:mt-10">
      <div className="bg-linear-to-r from-transparent via-neutral-700 to-transparent h-0.5 w-full" />
      <div className="flex flex-col text-center md:flex-row md:gap-3">
        <p>&copy; {new Date().getFullYear()} All rights reserved</p>
        <p className="hidden md:block">|</p>
        <p>Lost Programmer - Built with ❤️ by Suraj Kumar</p>
      </div>
      <div className="hidden md:flex md:gap-4 md:visible">
        {mySocials.map((social, index) => (
          <a
            href={social.href}
            key={index}
            target="_blank"
            rel="noopener noreferrer"
          >
            <img
              src={social.icon}
              className="w-6 h-6 hover-animation"
              alt={social.name}
            />
          </a>
        ))}
      </div>
    </section>
  );
};

export default Footer;
