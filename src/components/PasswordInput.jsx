"use client";

import { useState } from "react";
import { FiEye, FiEyeOff } from "react-icons/fi";

export default function PasswordInput(props) {
  const [show, setShow] = useState(false);

  return (
    <div className="password-input-wrap">
      <input {...props} type={show ? "text" : "password"} />
      <button
        type="button"
        className="password-eye-btn"
        aria-label={show ? "Hide password" : "Show password"}
        onClick={() => setShow((prev) => !prev)}
        tabIndex={-1}
      >
        {show ? <FiEyeOff size={16} /> : <FiEye size={16} />}
      </button>
    </div>
  );
}
