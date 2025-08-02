import React from "react";

function OtpBox({reference,onDone,onBack}) {
  return (
    <>
      <input ref={reference} onChange={(e) => {
        if (e.target.value) onDone();
      }}
      maxLength={1}
      onKeyDown={(e) => {
        if (e.key === "Backspace" && !e.target.value && onBack) {
          onBack();
        }
      }}
        className="w-[40px] h-[50px] outline-none text-white bg-blue-300 rounded-md p-4 mr-3"
        type="text"
      />
    </>
  );
}

export default OtpBox;
