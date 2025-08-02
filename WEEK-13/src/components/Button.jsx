import React, { useState } from "react";

function Button({name,disabled}) {

  return (
    <div>
      <button  className={`px-28 w-  py-2 rounded-md mt-6 ml-12 text-white font-semibold ${disabled?"bg-gray-400":"bg-green-200"}`}>{name}</button>
    </div>
  );
}

export default Button;
