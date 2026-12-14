import React from "react";
import ContactUsForm from "./components/ContactUsForm";
import Maps from "./components/Maps";

const ContactUs = () => {
  return (
    <>
      <div className="w-4xl mx-auto">
        <ContactUsForm />
        <Maps />
      </div>
    </>
  );
};

export default ContactUs;
