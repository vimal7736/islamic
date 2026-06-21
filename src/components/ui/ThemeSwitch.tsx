"use client";

import React, { useState } from "react";
import styles from "./ThemeSwitch.module.css";

export default function ThemeSwitch({
  checked,
  onChange,
}: {
  checked?: boolean;
  onChange?: (checked: boolean) => void;
}) {
  const [internalChecked, setInternalChecked] = useState(checked || false);

  const handleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const val = e.target.checked;
    setInternalChecked(val);
    if (onChange) onChange(val);
  };

  return (
    <div className="relative inline-flex items-center text-[10px] sm:text-[14px]">
      <input
        id="theme-check"
        type="checkbox"
        className={styles.check}
        checked={internalChecked}
        onChange={handleChange}
      />
      <label className={styles.switch} htmlFor="theme-check">
        <svg viewBox="0 0 212.4992 84.4688" overflow="visible">
          <path
            pathLength="360"
            fill="none"
            stroke="currentColor"
            d="M 42.2496 0 A 42.24 42.24 90 0 0 0 42.2496 A 42.24 42.24 90 0 0 42.2496 84.4688 A 42.24 42.24 90 0 0 84.4992 42.2496 A 42.24 42.24 90 0 0 42.2496 0 A 42.24 42.24 90 0 0 0 42.2496 A 42.24 42.24 90 0 0 42.2496 84.4688 L 170.2496 84.4688 A 42.24 42.24 90 0 0 212.4992 42.2496 A 42.24 42.24 90 0 0 170.2496 0 A 42.24 42.24 90 0 0 128 42.2496 A 42.24 42.24 90 0 0 170.2496 84.4688 A 42.24 42.24 90 0 0 212.4992 42.2496 A 42.24 42.24 90 0 0 170.2496 0 L 42.2496 0"
          ></path>
        </svg>
      </label>
    </div>
  );
}
