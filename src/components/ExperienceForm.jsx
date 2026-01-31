import { Briefcase, Loader2, Sparkles, Trash2 } from 'lucide-react';
import React from 'react';
import { useState } from 'react';
import { useSelector } from 'react-redux';
import api from '../config/app';
import toast from 'react-hot-toast';

const ExperienceForm = ({ data, onChange }) => {

  const { token } = useSelector(state => state.auth)
  const [generatingIndex, setGeneratingIndex] = useState(-1)
  
  const currentYear = 2026;
  const years = Array.from({ length: 51 }, (_, i) => currentYear - i); // 2026 to 1976
  const months = [
    { name: "Jan", value: "01" }, { name: "Feb", value: "02" },
    { name: "Mar", value: "03" }, { name: "Apr", value: "04" },
    { name: "May", value: "05" }, { name: "Jun", value: "06" },
    { name: "Jul", value: "07" }, { name: "Aug", value: "08" },
    { name: "Sep", value: "09" }, { name: "Oct", value: "10" },
    { name: "Nov", value: "11" }, { name: "Dec", value: "12" }
  ];

  const getDatePart = (dateStr, part) => {
    if (!dateStr) return "";
    const [year, month] = dateStr.split("-");
    return part === "year" ? year : month;
  };

  const updateExperience = (index, field, value) => {
    const updated = [...data];
    updated[index] = { ...updated[index], [field]: value };
    onChange(updated);
  };

  const handleDateChange = (index, field, type, val) => {
    const currentFullDate = data[index][field] || `${currentYear}-01`;
    let [y, m] = currentFullDate.split("-");
    
    if (type === "year") y = val;
    if (type === "month") m = val;
    
    updateExperience(index, field, `${y}-${m}`);
  };

  const addExperience = () => {
    const newExp = { 
        company: "", 
        position: "", 
        start_date: `${currentYear}-01`, 
        end_date: "", 
        description: "", 
        is_current: false 
    };
    onChange([...data, newExp]);
  };

  const generateDescription = async (index) => {
    setGeneratingIndex(index)
    const experience = data[index]
    const prompt = `enhance this job description ${experience.description} for the position of ${experience.position} at ${experience.company}.`

    try {
      const { data } = await api.post('api/ai/enhance-job-desc', {userContent: prompt}, { headers: { Authorization: token}})
      updateExperience(index, "description", data.enhancedContent)
    } catch (error) {
      toast.error(error.message)  
    }finally{
      setGeneratingIndex(-1)
    }
  }

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <div>
          <h3 className="text-lg font-semibold text-gray-900 flex items-center gap-2">
            <Briefcase className="size-5 text-gray-600" /> Professional Experience
          </h3>
          <p className="text-sm text-gray-500">Add your job history (Last 50 years)</p>
        </div>
        <button 
          onClick={addExperience} 
          className="flex items-center gap-2 px-4 py-2 text-sm bg-green-600 text-white rounded-lg hover:bg-green-700 transition-colors shadow-sm"
        >
          <Sparkles className="size-4" /> Add Experience
        </button>
      </div>

      {data.length === 0 ? (
        <div className="text-center py-10 border-2 border-dashed border-gray-200 rounded-xl bg-gray-50">
           <p className="text-gray-400 text-sm">No experience added yet.</p>
        </div>
      ) : (
        data.map((exp, index) => (
          <div key={index} className="p-5 border border-gray-200 rounded-xl bg-white shadow-sm space-y-4 relative">
            <div className="flex justify-between items-center border-b pb-2">
              <span className="text-xs font-bold text-blue-600 uppercase tracking-widest">
                Experience #{index + 1}
              </span>
              <button 
                onClick={() => onChange(data.filter((_, i) => i !== index))} 
                className="text-red-400 hover:text-red-600 p-1 transition-colors"
              >
                <Trash2 className="size-5" />
              </button>
            </div>

            <div className="grid md:grid-cols-2 gap-4">
              <div className="space-y-1">
                <label className="text-xs font-bold text-gray-700">Company Name</label>
                <input 
                  placeholder="e.g. Google" 
                  className="w-full px-3 py-2 text-sm border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 outline-none" 
                  value={exp.company} 
                  onChange={(e) => updateExperience(index, "company", e.target.value)} 
                />
              </div>
              <div className="space-y-1">
                <label className="text-xs font-bold text-gray-700">Job Title</label>
                <input 
                  placeholder="e.g. Senior Developer" 
                  className="w-full px-3 py-2 text-sm border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 outline-none" 
                  value={exp.position} 
                  onChange={(e) => updateExperience(index, "position", e.target.value)} 
                />
              </div>

              {/* Start Date Dropdowns */}
              <div className="space-y-1">
                <label className="text-xs font-bold text-gray-700">Start Date</label>
                <div className="flex gap-2">
                  <select 
                    className="w-1/2 px-2 py-2 text-sm border border-gray-300 rounded-lg bg-white" 
                    value={getDatePart(exp.start_date, "month")} 
                    onChange={(e) => handleDateChange(index, "start_date", "month", e.target.value)}
                  >
                    {months.map(m => <option key={m.value} value={m.value}>{m.name}</option>)}
                  </select>
                  <select 
                    className="w-1/2 px-2 py-2 text-sm border border-gray-300 rounded-lg bg-white" 
                    value={getDatePart(exp.start_date, "year")} 
                    onChange={(e) => handleDateChange(index, "start_date", "year", e.target.value)}
                  >
                    {years.map(y => <option key={y} value={y}>{y}</option>)}
                  </select>
                </div>
              </div>

              {/* End Date Dropdowns */}
              <div className="space-y-1">
                <label className="text-xs font-bold text-gray-700">End Date</label>
                <div className="flex gap-2">
                  <select 
                    disabled={exp.is_current} 
                    className="w-1/2 px-2 py-2 text-sm border border-gray-300 rounded-lg disabled:bg-gray-100 bg-white" 
                    value={getDatePart(exp.end_date, "month")} 
                    onChange={(e) => handleDateChange(index, "end_date", "month", e.target.value)}
                  >
                    <option value="">Month</option>
                    {months.map(m => <option key={m.value} value={m.value}>{m.name}</option>)}
                  </select>
                  <select 
                    disabled={exp.is_current} 
                    className="w-1/2 px-2 py-2 text-sm border border-gray-300 rounded-lg disabled:bg-gray-100 bg-white" 
                    value={getDatePart(exp.end_date, "year")} 
                    onChange={(e) => handleDateChange(index, "end_date", "year", e.target.value)}
                  >
                    <option value="">Year</option>
                    {years.map(y => <option key={y} value={y}>{y}</option>)}
                  </select>
                </div>
              </div>
            </div>

            <label className="flex items-center gap-2 cursor-pointer w-fit group">
              <input 
                type="checkbox" 
                checked={exp.is_current} 
                onChange={(e) => updateExperience(index, "is_current", e.target.checked)} 
                className="w-4 h-4 rounded border-gray-300 text-blue-600 focus:ring-blue-500" 
              />
              <span className="text-sm text-gray-600 group-hover:text-gray-900 transition-colors">I am currently working here</span>
            </label>

            <div className="space-y-2 pt-2">
              <div className="flex items-center justify-between">
                <label className="text-sm font-semibold text-gray-700">Job Description</label>
                <button onClick={()=> generateDescription(index)} disabled={generatingIndex === index || !exp.position || !exp.company}
                  className="flex items-center gap-1.5 px-3 py-1 text-xs font-medium bg-purple-50 text-purple-700 border border-purple-200 rounded-full hover:bg-purple-100 transition-all shadow-sm active:scale-95"
                >
                  {generatingIndex === index ? (
                    <Loader2 className="w-3 h-3 animate-spin"/>
                  ): (
                    <Sparkles className="size-3" /> 

                  )}
                   Enhance with AI
                </button>
              </div>
              <textarea 
                placeholder="Describe your achievements and impact..." 
                rows={4} 
                className="w-full text-sm px-3 py-2 border border-gray-300 rounded-lg resize-none outline-none focus:ring-2 focus:ring-blue-500" 
                value={exp.description} 
                onChange={(e) => updateExperience(index, "description", e.target.value)} 
              />
            </div>
          </div>
        ))
      )}
    </div>
  );
};

export default ExperienceForm;