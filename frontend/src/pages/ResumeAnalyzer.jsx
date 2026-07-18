import { useState } from "react";
import Sidebar from "../components/Sidebar";
import API from "../api/axios";
import { toast } from "react-toastify";

const ResumeAnalyzer = () => {

  const [file, setFile] = useState(null);

  const [loading, setLoading] = useState(false);

  const [analysis, setAnalysis] = useState("");

  // file select
  const handleFileChange = (e) => {
    setFile(e.target.files[0]);
  };

  // upload resume
  const handleUpload = async () => {

    if (!file) {
      return toast.error(
        "Please select a PDF"
      );    }

    const formData = new FormData();

    formData.append("resume", file);

    try {

      setLoading(true);

      const response = await API.post(
        "/resume/upload",
        formData
      );

      setAnalysis(response.data.analysis);
      toast.success(
        "Resume analyzed successfully 🚀"
      );

    } catch (error) {

      console.log(error);

      toast.error(
        "Upload failed ❌"
      );
    } finally {

      setLoading(false);
    }
  };

  return (
    <div className="flex bg-black text-white">
  
      <Sidebar />
  
      <div className="flex-1 min-h-screen pl-[300px] p-10">

      <div className="max-w-5xl mx-auto">

        {/* Heading */}
        <div className="mb-12">

          <h1 className="text-5xl font-bold">
            AI Resume Analyzer
          </h1>

          <p className="text-gray-400 mt-4 text-lg">
            Upload your resume and get AI-powered insights instantly.
          </p>
        </div>

        {/* Upload Card */}
        <div className="border border-dashed border-orange-500/30 bg-white/5 rounded-3xl p-16 text-center backdrop-blur-xl">

          <div className="text-6xl mb-6">
            📄
          </div>

          <h2 className="text-3xl font-semibold mb-4">
            Upload Your Resume
          </h2>

          <p className="text-gray-400 mb-8">
            Supported format: PDF
          </p>

          <input
            type="file"
            accept=".pdf"
            onChange={handleFileChange}
            className="mb-6"
          />

          <br />

          <button
            onClick={handleUpload}
            className="bg-orange-500 hover:bg-orange-600 transition duration-300 px-8 py-4 rounded-2xl font-semibold shadow-lg shadow-orange-500/20"
          >
            {
  loading ? (

    <div className="flex items-center gap-3">

      <div className="w-5 h-5 border-2 border-white border-t-transparent rounded-full animate-spin"></div>

      Analyzing...

    </div>

  ) : (
    "Analyze Resume"
  )
}
          </button>
        </div>

        {/* AI Response */}
        {analysis && (

          <div className="mt-10 border border-white/10 bg-white/5 rounded-3xl p-8 whitespace-pre-wrap">

            <h2 className="text-3xl font-bold mb-6 text-orange-400">
              AI Analysis
            </h2>

            <p className="text-gray-300 leading-relaxed">
              {analysis}
            </p>
          </div>
        )}
      </div>
    </div>
    </div>
  );
};

export default ResumeAnalyzer;