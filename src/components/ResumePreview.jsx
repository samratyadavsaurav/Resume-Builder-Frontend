import React from 'react'
import ClassicTemplate from './templates/ClassicTemplate'
import ModernTemplate from './templates/ModernTemplate'
import MinimalTemplate from './templates/MinimalTemplate'
import MinimalImageTemplate from './templates/MinimalImageTemplate'

const ResumePreview = ({data, template, accentColor, classes = ""}) => {

  const renderTemplate = ()=>{
    switch (template) {
      case "modern":
        return <ModernTemplate data={data} accentColor={accentColor} />;
      case "minimal":
       return <MinimalTemplate data={data} accentColor={accentColor} />;
      case "minimal-image":
        return <MinimalImageTemplate data={data} accentColor={accentColor} />;      

  default:
    return  <ClassicTemplate data={data} accentColor={accentColor} />;
    }
  }
  return (
    <div className="w-full bg-gray-100">
      <div id="resume-preview" className={"border border-gray-200 print:shadow-none print:border-none" + classes}
      
      >
        {renderTemplate()}
      </div>

      {/* <style jsx> */}
      <style jsx global>
        {`
        @page {
        // size: letter;
        size: auto,
        margin: 0;
        }
        @media print {
        html, body {
        height: auto !important;
        overflow: visible !important;
        background-color: white !important;
        }
           body * {
           visibility: hidden;}
           }
           #resume-preview, #resume-preview * {
           visibility: visible;
           }
           #resume-preview {
           position:absolute;
           left: 0;
           top: 0;
           width: 100%;
           margin: 0;
           padding: 0;
           box-shadow: none !important;
           border: none !important;
           }

           {
           -webkit-print-color-adjust: exact !important;
           print-color-adjust: exact !important;
           }
        }
        `}

      </style>
      
    </div>
  )
}

export default ResumePreview
