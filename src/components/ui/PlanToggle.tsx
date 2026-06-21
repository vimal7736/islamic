"use client";

import React, { useState } from "react";
import styles from "./PlanToggle.module.css";

export default function PlanToggle({
  isAnnual,
  onChange,
}: {
  isAnnual?: boolean;
  onChange?: (val: boolean) => void;
}) {
  const [internalChecked, setInternalChecked] = useState(isAnnual || false);

  const handleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const val = e.target.checked;
    setInternalChecked(val);
    if (onChange) onChange(val);
  };

  return (
    <div className={styles.container}>
      <input
        hidden
        id="plan-check"
        className={styles.check}
        type="checkbox"
        checked={internalChecked}
        onChange={handleChange}
      />
      <label className={styles.toggle} htmlFor="plan-check">
        <div className={styles.toggle__circle}></div>
      </label>
      <div className={styles.toggle_text}>
        <span className="text-[2rem] leading-none mb-4">A</span>
        <span className="text-[2rem] leading-none">M</span>
      </div>
    </div>
  );
}
