import React, { useState } from "react";

const DynamicForm = ({ fields, onSubmit }) => {
  const initialState = fields.reduce((acc, field) => {
    acc[field.name] =
      field.defaultValue || (field.type === "checkbox" ? false : "");
    return acc;
  }, {});

  const [formData, setFormData] = useState(initialState);

  const handleChange = (e, field) => {
    const value =
      field.type === "checkbox" ? e.target.checked : e.target.value;

    setFormData((prev) => ({
      ...prev,
      [field.name]: value,
    }));
  };

  const baseInput =
    "border rounded-lg px-3 py-2 focus:outline-none focus:ring-2 focus:ring-blue-500";

  const renderField = (field) => {
    switch (field.type) {
      case "textarea":
        return (
          <textarea
            name={field.name}
            value={formData[field.name]}
            onChange={(e) => handleChange(e, field)}
            className={baseInput}
          />
        );

      case "select":
        return (
          <select
            name={field.name}
            value={formData[field.name]}
            onChange={(e) => handleChange(e, field)}
            className={baseInput}
          >
            {field.options?.map((opt) => (
              <option key={opt.value} value={opt.value}>
                {opt.label}
              </option>
            ))}
          </select>
        );

      case "checkbox":
        return (
          <input
            type="checkbox"
            checked={formData[field.name]}
            onChange={(e) => handleChange(e, field)}
            className="h-4 w-4"
          />
        );

      default:
        return (
          <input
            type={field.type || "text"}
            name={field.name}
            value={formData[field.name]}
            onChange={(e) => handleChange(e, field)}
            className={baseInput}
          />
        );
    }
  };

  return (
    <form
      onSubmit={(e) => {
        e.preventDefault();
        onSubmit(formData);
      }}
      className="space-y-4"
    >
      {fields.map((field) => (
        <div key={field.name} className="flex flex-col gap-1">
          {field.type !== "checkbox" && (
            <label className="text-sm font-medium text-gray-700">
              {field.label}
            </label>
          )}

          {field.type === "checkbox" ? (
            <div className="flex items-center gap-2">
              {renderField(field)}
              <span className="text-sm text-gray-600">{field.label}</span>
            </div>
          ) : (
            renderField(field)
          )}
        </div>
      ))}

      <button
        type="submit"
        className="w-full bg-blue-600 text-white py-2 rounded-lg hover:bg-blue-700 transition"
      >
        Submit
      </button>
    </form>
  );
};

export default DynamicForm;