"use client";
import React from "react";
import PopupForm from "./PopupForm";

const CallToAction = () => {
  const [showModal, setShowModal] = React.useState(false);
  return (
    <>
      <button
        className="bg-[#fd5c01] hover:text-[#fd5c01] hover:bg-white border border-[#fd5c01] hover:scale-x-105 transition ease-in-out duration-300 text-white py-2 px-4 rounded-md w-fit mx-auto"
        onClick={() => setShowModal(true)}
      >
        Contact Us
      </button>
      {showModal && (
        <PopupForm setShowModal={setShowModal} showModal={showModal} />
      )}
    </>
  );
};

export default CallToAction;
