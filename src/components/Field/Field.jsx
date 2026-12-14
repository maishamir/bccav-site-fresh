import React, { useId } from "react";
import "./Field.scss";

function Field({
  placeholder = "placeholder",
  labelText = "Label",
  type = "text",
  name,
}) {
  const fieldId = useId();

  return (
    <div className="field">
      <label className="field__label" htmlFor={fieldId}>
        {labelText}
      </label>
      <input
        className="field__input"
        type={type}
        name={name}
        id={fieldId}
        placeholder={placeholder}
      />
    </div>
  );
}

export default Field;
