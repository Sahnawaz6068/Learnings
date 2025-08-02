import React, { useRef, useState } from "react";
import Button from "./Button";
import OtpBox from "./OtpBox";

const Otp = () => {
  const ref1 = useRef();
  const ref2 = useRef();
  const ref3 = useRef();
  const ref4 = useRef();
  const [disabled, setDisabled] = useState(true);
  return (
    <>
      <div className="bg-blue-950 h-screen w-full flex justify-center ">
        <div>
          <div className=" ml-28 mt-18">
            <img
              className="h-26 w-26 p-3.5 ml-12 rounded-full"
              src="data:image/png;base64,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"
              alt=""
            />
            <h1 className="text-3xl font-bold text-blue-300  ml-4">
              {" "}
              Webinar.gg
            </h1>
          </div>
          <div className="text-3xl font-semibold text-white">
            Check Your email and For a code
          </div>
          <div className="mt-5">
            <p className="text-gray-400">
              Plese enter your varification code sent to your emailid
              jhonweek@gmail.com
            </p>
          </div>

          <div  className="ml-28  mt-5  ">
            <OtpBox
              reference={ref1}
              onDone={() => {
                ref2.current.focus();
              }}
            ></OtpBox>
            <OtpBox
              reference={ref2}
              onDone={() => {
                ref3.current.focus();
              }}
              onBack={() => {
                ref1.current.focus();
              }}
            ></OtpBox>
            <OtpBox
              reference={ref3}
              onDone={() => {
                ref4.current.focus();
              }}
              onBack={() => {
                ref2.current.focus();
              }}
            ></OtpBox>
            <OtpBox
              reference={ref4}
              onDone={() => {
                setDisabled(false);
              }}
              onBack={() => {
                ref3.current.focus();
                setDisabled(true);
              }}
            ></OtpBox>
          </div>

          <div className="ml-8">
            <Button disabled={disabled} name={"Varify"}></Button>
          </div>
        </div>
      </div>
    </>
  );
};

export default Otp;
