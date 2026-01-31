import { Loader2, Sparkles } from 'lucide-react'
import React, { useState } from 'react'
import { useSelector } from 'react-redux'
import { toast } from 'react-hot-toast'
import api from '../config/app'

const ProfessionalSummaryForm = ({ data, onChange }) => {
  const { token } = useSelector(state => state.auth)
  const [isGenerating, setIsGenerating] = useState(false)

  const generateSummary = async () => {
    // Agar box khali hai toh AI ko kya enhance karne bolega?
    if (!data || data.trim().length < 10) {
      return toast.error("Please write at least a few words to enhance!")
    }

    try {
      setIsGenerating(true)
      
      // Prompt ko thoda aur professional banaya
      const prompt = `Rewrite and professionalize this resume summary: "${data}"`;

      const response = await api.post(
        '/api/ai/enhance-pro-sum', 
        { userContent: prompt }, 
        { 
          headers: { 
            Authorization: `Bearer ${token}` 
          } 
        }
      );

      if (response.data.enhancedContent) {
        // ✅ Direct onChange use karein taaki parent state turant update ho
        onChange(response.data.enhancedContent);
        toast.success("Summary Enhanced!");
      }
      
    } catch (error) {
      console.error("AI Error:", error);
      toast.error(error?.response?.data?.message || "AI failed to respond. Check API settings.");
    } finally {
      setIsGenerating(false)
    }
  }

  return (
    <div className="space-y-4">
      <div className="flex items-center justify-between">
        <div>
          <h3 className='flex items-center gap-2 text-lg font-semibold text-gray-900'> Professional Summary </h3>
          <p className="text-sm text-gray-500">Add summary for your resume here</p>
        </div>
        
        <button 
          disabled={isGenerating} 
          onClick={generateSummary} 
          className="flex items-center gap-2 px-3 py-1.5 text-sm bg-purple-600 text-white rounded-md hover:bg-purple-700 transition-all disabled:opacity-50 shadow-sm"
        >
          {isGenerating ? (
            <Loader2 className="size-4 animate-spin" />
          ) : (
            <Sparkles className="size-4" />
          )}
          {isGenerating ? "Enhancing..." : "AI Enhance"}
        </button>
      </div>

      <div className="mt-4">
        <textarea 
          value={data || ""} 
          onChange={(e) => onChange(e.target.value)} 
          rows={7} 
          className="w-full p-3 px-4 mt-2 border text-sm border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-500 outline-none transition-all resize-none bg-slate-50" 
          placeholder="Write a compelling professional summary..." 
        />
        <p className="mt-2 text-xs text-gray-500 text-center italic">
          Tip: Keep it concise (3-4 sentences) and focus on achievements.
        </p>
      </div>
    </div>
  )
}

export default ProfessionalSummaryForm