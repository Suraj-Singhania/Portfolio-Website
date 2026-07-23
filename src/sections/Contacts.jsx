import { useState } from "react";
import emailjs from "@emailjs/browser";
import Alert from "../components/Alert";
import { Particles } from "../components/Particles";

const Contacts = () => {
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    message: "",
  });
  const [isLoading, setIsLoading] = useState(false);
  const [submitMessage, setSubmitMessage] = useState("");
  const [showAlert, setShowAlert] = useState(false);
  const [alertType, setAlertType] = useState("Success");
  const [alertMessage, setAlertMessage] = useState("");
  const showAlertMessage = (type, message) => {
    setAlertType(type);
    setAlertMessage(message);
    setShowAlert(true);
    setTimeout(() => {
      setShowAlert(false);
    }, 5000);
  };
  const handleChange = (e) => {
    if (submitMessage) {
      setSubmitMessage("");
    }

    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setIsLoading(true);
    try {
      console.log("Form Submitted:", formData);
      await emailjs.send(
        "service_50swg8f",
        "template_prou2eh",
        {
          name: formData.name,
          reply_to: formData.email,
          message: formData.message,
        },
        "7urnVmPkL-mEUQlA7",
      );
      setIsLoading(false);
      setFormData({
        name: "",
        email: "",
        message: "",
      });
      showAlertMessage("Success", "You're message has been sent !");
    } catch (error) {
      console.log(error);
      showAlertMessage("Failed", "Try again after sometime !!");
    }
    // publicKey = "7urnVmPkL-mEUQlA7"
    // const serviceID = "service_50swg8f";
    // const templateID = "template_prou2eh";
  };

  return (
    <section id="contact" className="relative flex items-center mt-30 md:mt-0">
      <Particles
        className="absolute inset-0 -z-20"
        quantity={200}
        ease={50}
        color="#ffffff"
        refresh
      />
      {showAlert && <Alert type={alertType} text={alertMessage} />}
      <div className="flex flex-col items-center justify-center ml-7 w-[85%] md:max-w-sm md:mx-auto border border-white/10 rounded-2xl bg-primary p-2 sm:p-5">
        <div className="flex flex-col item-start w-full gap-5 mb-10">
          <h2 className="text-heading text-center">Let's Talk</h2>
          <p className="font-normal text-neutral-400">
            Thanks for stopping by! Whether it's a project, internship,
            collaboration, or just a tech conversation, my inbox is always open.
            I'll get back to you asap.
          </p>
        </div>
        <form className="w-full" onSubmit={handleSubmit}>
          <div className="mb-5">
            <label htmlFor="name" className="field-label">
              Full Name
            </label>
            <input
              id="name"
              name="name"
              type="text"
              className="field-input field-input-focus"
              placeholder="Suraj Singhania"
              autoComplete="name"
              value={formData.name}
              onChange={handleChange}
              required
            />
          </div>
          <div className="mb-5">
            <label htmlFor="email" className="field-label">
              Email
            </label>
            <input
              id="email"
              name="email"
              type="email"
              className="field-input field-input-focus"
              placeholder="surajsinghania404@gmail.com"
              autoComplete="email"
              value={formData.email}
              onChange={handleChange}
              required
            />
          </div>
          <div className="mb-5">
            <label htmlFor="message" className="field-label">
              Message
            </label>
            <textarea
              id="message"
              name="message"
              type="text"
              rows="4"
              className="field-input field-input-focus"
              placeholder="Share your thoughts..."
              autoComplete="message"
              value={formData.message}
              onChange={handleChange}
              required
            />
          </div>
          <button
            type="submit"
            className="w-full! px-1 py-3 text-lg! text-center rounded-md cursor-pointer hover-animation liquid-glass-button"
          >
            {!isLoading ? "Send" : "Sending..."}
          </button>
        </form>
      </div>
    </section>
  );
};

export default Contacts;
