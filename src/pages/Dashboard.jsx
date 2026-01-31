import React, { useEffect, useState } from "react";
import {
  FilePenIcon,
  LoaderCircleIcon,
  PencilIcon,
  PlusIcon,
  TrashIcon,
  UploadCloud,
  UploadIcon,
  XIcon,
} from "lucide-react";
// import { dummyResumeData } from "../assets/assets";
import { useNavigate } from "react-router-dom";
import { useSelector } from "react-redux";
import api from "../config/app";
import toast from "react-hot-toast";
import pdfToText from 'react-pdftotext'

const Dashboard = () => {

  const {user, token} = useSelector(state => state.auth)


  const colors = ["#9333ea", "#d97706", "#dc2626", "#0284c7", "#16a34a"];
  const [allResumes, setAllResumes] = useState([]);
  const [showCreateResume, setShowCreateResume] = useState(false);
  const [showUploadResume, setShowUploadResume] = useState(false);
  const [editResumeId, setEditResumeId] = useState("");
  const [title, setTitle] = useState("");
  const [resume, setResume] = useState(null);

  const [isLoading, setIsLoading] = useState(false)
  

  const navigate = useNavigate();

  // useEffect(() => {
  //   setAllResumes(dummyResumeData);
  // }, []);

  const loadAllResumes = async () => {
    try {
      const { data } = await api.get('/api/users/resumes', {headers: {Authorization: token }})
      setAllResumes(data.resumes)
    } catch (error) {
      toast.error(error?.response?.data?.message || error.message)

    }
  }

  const createResume = async  (event) => {
    try {
      event.preventDefault()
      const { data } = await api.post('/api/resumes/create', {title}, {headers: {
        Authorization: token
      }})
      // setAllResumes([...setAllResumes, data.resume])
      setAllResumes(prev => [...prev, data.resume])
      setTitle('')
      setShowCreateResume(false)
      navigate(`/app/builder/${data.resume._id}`)
    } catch (error) {
      toast.error(error?.response?.data?.message || error.message)

    }
  };



//   const uploadResume = async (event) => {
//   event.preventDefault()
//   if (!resume) return toast.error("Please upload a PDF")

//   setIsLoading(true)
//   try {
//     const resumeText = await pdfToText(resume)

//     const { data } = await api.post(
//       "/api/ai/upload-resume",
//       { title, resumeText },
//       {
//         headers: {
//           Authorization: `Bearer ${token}`
//         },
//       }
//     )

//     setTitle("")
//     setResume(null)
//     setShowUploadResume(false)
//     navigate(`/app/builder/${data.resumeId}`)
//   } catch (error) {
//     toast.error(error?.response?.data?.message || error.message)
//   } finally {
//     setIsLoading(false)
//   }
// }

const uploadResume = async (event) => {
  event.preventDefault();
  if (!resume) return toast.error("Please upload a PDF file");

  setIsLoading(true);
  try {
    // 1. PDF se text extract karna (AI processing ke liye)
    const resumeText = await pdfToText(resume);

    // 2. Database mein save karne ke liye API call
    // Hum text aur title bhej rahe hain taaki backend naya resume create kare
    const { data } = await api.post(
      "/api/resumes/upload-resume", // Is endpoint ko backend mein check karein
      { title, resumeText }, 
      {
        headers: {
          Authorization: `Bearer ${token}`, // Bearer add karna mat bhoolna
        },
      }
    );

    // 3. UI update karein
    setAllResumes(prev => [data.resume, ...prev]); // Naya resume list mein sabse upar
    toast.success("Resume uploaded and processed successfully!");
    
    // Clean up
    setTitle("");
    setResume(null);
    setShowUploadResume(false);

    // Navigate to builder
    navigate(`/app/builder/${data.resume._id}`);
  } catch (error) {
    console.error(error);
    toast.error(error?.response?.data?.message || "Failed to upload resume");
  } finally {
    setIsLoading(false);
  }
};


 const editTitle = async (event) => {
    try {
      event.preventDefault()
      // const {data} = await api.delete(`/api/resumes/update`, {resumeId: editResumeId, resumeData: { title }}, {headers: {Authorization: token }})
      const { data } = await api.delete(`/api/resumes/delete/${editResumeId}`,{ headers: { Authorization: token }
  }
);   

      setAllResumes(allResumes.map(resume => resume._id === editResumeId ? { ...resume, title} : resume))
      setTitle('')
      setEditResumeId('')
      toast.success(data.message)

    } catch (error) {
      toast.error(error?.response?.data?.message || error.message)

    }
    
  };

  const deleteResume = async (resumeId) => {
    try {
      const confirm = window.confirm('Are you sure you want to delete this resume?')
    if(confirm){
      const {data} = await api.delete(`/api/resumes/delete/${resumeId}`, {headers: {Authorization: token }})
      setAllResumes(allResumes.filter(resume => resume._id !== resumeId))
      toast.success(data.message)
      
    }

    } catch (error) {
      toast.error(error?.response?.data?.message || error.message)

    }
  }

  useEffect(()=>{
    loadAllResumes()
  }, [])



  return (
    <div className="max-w-7xl mx-auto px-4 py-8">
      <p className="text-2xl font-medium mb-6 bg-gradient-to-r from-slate-600 to-slate-700 bg-clip-text text-transparent sm:hidden">
        Welcome, Saurav Kumar
      </p>

      <div className="sm:w-[305px]">
        {/* CREATE / UPLOAD */}
        <div className="flex gap-4">
          <button
            onClick={() => setShowCreateResume(true)}
            className="flex-1 bg-white h-48 flex flex-col items-center justify-center rounded-lg gap-2 text-slate-600 border border-dashed border-slate-300 hover:border-indigo-500 hover:shadow-lg transition-all"
          >
            <PlusIcon className="size-11 p-2.5 bg-gradient-to-br from-indigo-300 to-indigo-500 text-white rounded-full" />
            <p className="text-sm">Create Resume</p>
          </button>

          <button
            onClick={() => setShowUploadResume(true)}
            className="flex-1 bg-white h-48 flex flex-col items-center justify-center rounded-lg gap-2 text-slate-600 border border-dashed border-slate-300 hover:border-purple-500 hover:shadow-lg transition-all"
          >
            <UploadIcon className="size-11 p-2.5 bg-gradient-to-br from-indigo-300 to-purple-500 text-white rounded-full" />
            <p className="text-sm">Upload Existing</p>
          </button>
        </div>

        <hr className="border-slate-300 my-6" />

        {/* RESUME LIST */}
        <div className="grid grid-cols-2 sm:flex flex-wrap gap-4">
          {allResumes.map((resume, index) => {
            const baseColor = colors[index % colors.length];

            return (
              <button
                key={resume._id}
                onClick={() => navigate(`/app/builder/${resume._id}`)}
                className="relative w-full sm:max-w-36 h-48 flex flex-col items-center justify-center rounded-lg gap-2 border hover:shadow-lg transition-all"
                style={{
                  background: `linear-gradient(135deg, ${baseColor}10, ${baseColor}40)`,
                  borderColor: baseColor + "40",
                }}
              >
                <FilePenIcon className="size-7" style={{ color: baseColor }} />

                <p className="text-sm px-2 text-center" style={{ color: baseColor }}>
                  {resume.title}
                </p>

                <p
                  className="absolute bottom-1 text-[11px]"
                  style={{ color: baseColor + "90" }}
                >
                  Updated on {new Date(resume.updatedAt).toLocaleDateString()}
                </p>

                <div onClick={e=>e.stopPropagation()} className="absolute top-1 right-1 flex gap-1">
                  <TrashIcon onClick={()=>deleteResume(resume._id)} className="size-6 p-1 hover:bg-white/50 rounded" />
                  <PencilIcon
                   onClick={()=> {setEditResumeId(resume._id); setTitle(resume.title)}}
                    className="size-6 p-1 hover:bg-white/50 rounded"
                  />
                </div>
              </button>
            );
          })}
        </div>
      </div>

      {/* CREATE MODAL */}
      {showCreateResume && (
        <form
          onSubmit={createResume}
          onClick={() => setShowCreateResume(false)}
          className="fixed inset-0 bg-black/70 backdrop-blur z-10 flex items-center justify-center"
        >
          <div
            onClick={(e) => e.stopPropagation()}
            className="relative bg-white p-6 rounded-lg w-full max-w-sm"
          >
            <h2 className="text-xl font-bold mb-4">Create Resume</h2>

            <input
              value={title}
              onChange={(e) => setTitle(e.target.value)}
              className="w-full border px-3 py-2 mb-4"
              placeholder="Resume title"
              required
            />

            <button className="w-full bg-green-600 text-white py-2 rounded">
              Create
            </button>

            <XIcon
              className="absolute top-3 right-3 cursor-pointer"
              onClick={() => setShowCreateResume(false)}
            />
          </div>
        </form>
      )}

      {/* UPLOAD MODAL */}
      {showUploadResume && (
        <form onSubmit={uploadResume} onClick={()=> setShowUploadResume(false)}
        className="fixed inset-0 bg-black/70 backdrop-blur bg-opacity-50 z-10 flex items-center justify-center">
          <div onClick={e => e.stopPropagation()} className="relative bg-slate-50 border shadow-md rounded-lg w-full max-w-sm p-6">
            <h2 className="text-xl fond-bold mb-4">Upload Resume</h2>
            <input onChange={(e)=>setTitle(e.target.value)} value={title} type="text" placeholder='Enter resume title' className="w-full px-4 py-2 mb-4 focus:border-green-600 ring-green-600" required />
            <div>
              <label htmlFor="resume-input" className="block text-sm text-slate-700">
                Select resume file
                <div className="flex flex-col items-center justify-center gap-2 border group text-slate-400 border-slate-400 border-dashed rounded-md p-4 py-10 my-4 hover:border-green-500 hover:text-green-700 cursor-pointer transition-colors">
                  {resume ? (
                    <p className='text-green-700'>{resume.name}</p>
                  ): (
                    <>
                    <UploadCloud className='size-14 stroke-1' />
                    <p>Upload resume</p>
                    </>
                  )}
                </div>
              </label>
              <input type="file" id="resume-input" accept='.pdf' hidden onChange={(e)=>setResume(e.target.files[0])}/>
            </div>
            <button disabled={isLoading} className="w-full py-2 bg-green-600 text-white rounded hover:bg-green-700 transition-colors flex items-center justify-center gap-2">
              {isLoading && <LoaderCircleIcon className="animate-spin size-4 text-white" />}
              {isLoading ? 'Uploading....' : 'Upload Resume'}
              
              </button>
            <XIcon className="absolute top-4 right-4  text-slate-400 hover:text-slate-600 cursor-pointer transition-colors" onClick={()=> {setShowUploadResume(false); setTitle('')}} />
          </div>

        </form>
      )}

      {/* EDIT TITLE MODAL */}
      {editResumeId && (
        <form
          onSubmit={editTitle}
          onClick={() => setEditResumeId("")}
          className="fixed inset-0 bg-black/70 backdrop-blur z-10 flex items-center justify-center"
        >
          <div
            onClick={(e) => e.stopPropagation()}
            className="relative bg-white p-6 rounded-lg w-full max-w-sm"
          >
            <h2 className="text-xl font-bold mb-4">Edit Title</h2>

            <input
              value={title}
              onChange={(e) => setTitle(e.target.value)}
              className="w-full border px-3 py-2 mb-4"
              required
            />

            <button className="w-full bg-green-600 text-white py-2 rounded">
              Update
            </button>
          </div>
        </form>
      )}
    </div>
  );
};

export default Dashboard;
