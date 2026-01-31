import { GraduationCap, Plus, Trash2 } from "lucide-react";
import React from "react";

const EducationForm = ({ data, onChange }) => {

  const addEducation = () => {
    onChange([
      ...data,
      {
        institution: "",
        degree: "",
        field: "",
        graduation_date: "",
        gpa: "",
      },
    ]);
  };

  const removeEducation = (index) => {
    onChange(data.filter((_, i) => i !== index));
  };

  const updateEducation = (index, field, value) => {
    const updated = [...data];
    updated[index] = { ...updated[index], [field]: value };
    onChange(updated);
  };

  // 🔥 last 50 years
  const currentYear = new Date().getFullYear();
  const years = Array.from({ length: 50 }, (_, i) => currentYear - i);

  const months = [
    { label: "January", value: "01" },
    { label: "February", value: "02" },
    { label: "March", value: "03" },
    { label: "April", value: "04" },
    { label: "May", value: "05" },
    { label: "June", value: "06" },
    { label: "July", value: "07" },
    { label: "August", value: "08" },
    { label: "September", value: "09" },
    { label: "October", value: "10" },
    { label: "November", value: "11" },
    { label: "December", value: "12" },
  ];

  return (
    <div className="space-y-6">
      <div className="flex justify-between items-center">
        <h3 className="text-lg font-semibold">Education</h3>
        <button
          onClick={addEducation}
          className="flex items-center gap-2 px-3 py-1 text-sm bg-green-100 text-green-700 rounded-lg"
        >
          <Plus className="size-4" /> Add Education
        </button>
      </div>

      {data.map((education, index) => {
        const [year, month] = education.graduation_date
          ? education.graduation_date.split("-")
          : ["", ""];

        return (
          <div
            key={index}
            className="p-4 border rounded-lg space-y-3"
          >
            <div className="flex justify-between">
              <h4>Education #{index + 1}</h4>
              <button onClick={() => removeEducation(index)}>
                <Trash2 className="size-4 text-red-500" />
              </button>
            </div>

            <div className="grid md:grid-cols-2 gap-3">
              <input
                type="text"
                placeholder="Institute Name"
                value={education.institution}
                onChange={(e) =>
                  updateEducation(index, "institution", e.target.value)
                }
                className="px-3 py-2 text-sm"
              />

              <input
                type="text"
                placeholder="Degree"
                value={education.degree}
                onChange={(e) =>
                  updateEducation(index, "degree", e.target.value)
                }
                className="px-3 py-2 text-sm"
              />

              <input
                type="text"
                placeholder="Field of Study"
                value={education.field}
                onChange={(e) =>
                  updateEducation(index, "field", e.target.value)
                }
                className="px-3 py-2 text-sm"
              />

              {/* 🔥 MONTH + YEAR (COMBINED SAVE) */}
              <div className="flex gap-2">
                <select
                  value={month}
                  onChange={(e) =>
                    updateEducation(
                      index,
                      "graduation_date",
                      `${year || currentYear}-${e.target.value}`
                    )
                  }
                  className="px-3 py-2 text-sm rounded-lg w-1/2"
                >
                  <option value="">Month</option>
                  {months.map((m) => (
                    <option key={m.value} value={m.value}>
                      {m.label}
                    </option>
                  ))}
                </select>

                <select
                  value={year}
                  onChange={(e) =>
                    updateEducation(
                      index,
                      "graduation_date",
                      `${e.target.value}-${month || "01"}`
                    )
                  }
                  className="px-3 py-2 text-sm rounded-lg w-1/2"
                >
                  <option value="">Year</option>
                  {years.map((y) => (
                    <option key={y} value={y}>
                      {y}
                    </option>
                  ))}
                </select>
              </div>
            </div>

            <input
              type="text"
              placeholder="GPA (optional)"
              value={education.gpa}
              onChange={(e) =>
                updateEducation(index, "gpa", e.target.value)
              }
              className="px-3 py-2 text-sm"
            />
          </div>
        );
      })}
    </div>
  );
};

export default EducationForm;
