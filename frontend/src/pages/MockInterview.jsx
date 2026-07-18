import Sidebar from "../components/Sidebar";
import { useState } from "react";
import { toast } from "react-toastify";
import API from "../api/axios";

const MockInterview = () => {

  const [formData, setFormData] = useState({
    domain: "Frontend",
    difficulty: "Easy",
    experience: "Fresher",
  });

  const [loading, setLoading] = useState(false);

  const [questions, setQuestions] = useState([]);

  const [answers, setAnswers] = useState({});

  const [feedbacks, setFeedbacks] = useState({});

  // handle dropdown change
  const handleChange = (e) => {

    setFormData({
      ...formData,
      [e.target.name]: e.target.value,
    });
  };

  // generate questions
  const handleGenerate = async () => {

    try {

      setLoading(true);

      const response = await API.post(
        "/interview/generate",
        formData
      );

      const questionArray = response.data.questions
        .split("\n")
        .filter((q) => q.trim() !== "");

      setQuestions(questionArray);
      toast.success(
        "Questions generated 🚀"
      );

    } catch (error) {

      console.log(error);

      toast.error(
        "Failed to generate questions ❌"
      );
    } finally {

      setLoading(false);
    }
  };

  // evaluate answer
  const handleEvaluate = async (
    question,
    index
  ) => {

    if (!answers[index]) {
      return toast.error(
        "Please type your answer"
      );    }

    try {

      setLoading(true);

      const response = await API.post(
        "/interview/evaluate",
        {
          domain: formData.domain,
          question,
          answer: answers[index],
        }
      );

      setFeedbacks({
        ...feedbacks,
        [index]: response.data.feedback,
      });
      // toast.success(
      //   "Answer evaluated 🚀"
      // );

    } catch (error) {

      console.log(error);

      toast.error(
        "Evaluation failed ❌"
      );
    } finally {

      setLoading(false);
    }
  };

  return (
    <div className="flex bg-black text-white">

    <Sidebar />
    <div className="min-h-screen bg-black  text-white pl-[300px] p-10">

      <div className="max-w-5xl mx-auto">

        {/* Heading */}
        <div className="mb-12">

          <h1 className="text-5xl font-bold">
            AI Mock Interview
          </h1>

          <p className="text-gray-400 mt-4 text-lg">
            Practice AI-generated interview questions and improve your confidence.
          </p>
        </div>

        {/* Form Card */}
        <div className="border border-white/10 bg-white/5 rounded-3xl p-10 backdrop-blur-xl">

          <div className="grid md:grid-cols-3 gap-6">

            {/* Domain */}
            <div>
              <label className="block mb-3 text-gray-300">
                Domain
              </label>

              <select
                name="domain"
                value={formData.domain}
                onChange={handleChange}
                className="w-full bg-black/40 border border-white/10 rounded-xl px-4 py-3 outline-none"
              >
                <option>Frontend</option>
                <option>Backend</option>
                <option>DSA</option>
                <option>HR</option>
              </select>
            </div>

            {/* Difficulty */}
            <div>
              <label className="block mb-3 text-gray-300">
                Difficulty
              </label>

              <select
                name="difficulty"
                value={formData.difficulty}
                onChange={handleChange}
                className="w-full bg-black/40 border border-white/10 rounded-xl px-4 py-3 outline-none"
              >
                <option>Easy</option>
                <option>Medium</option>
                <option>Hard</option>
              </select>
            </div>

            {/* Experience */}
            <div>
              <label className="block mb-3 text-gray-300">
                Experience
              </label>

              <select
                name="experience"
                value={formData.experience}
                onChange={handleChange}
                className="w-full bg-black/40 border border-white/10 rounded-xl px-4 py-3 outline-none"
              >
                <option>Fresher</option>
                <option>1 Year</option>
                <option>2+ Years</option>
              </select>
            </div>
          </div>

          {/* Generate Button */}
          <button
            onClick={handleGenerate}
            className="mt-8 bg-orange-500 hover:bg-orange-600 transition duration-300 px-8 py-4 rounded-2xl font-semibold shadow-lg shadow-orange-500/20"
          >
            {
  loading ? (

    <div className="flex items-center gap-3">

      <div className="w-5 h-5 border-2 border-white border-t-transparent rounded-full animate-spin"></div>

      Generating...

    </div>

  ) : (
    "Generate Questions"
  )
}
          </button>
        </div>

        {/* Questions */}
        {questions.length > 0 && (

          <div className="mt-10 space-y-8">

            {questions.map((question, index) => (

              <div
                key={index}
                className="border border-white/10 bg-white/5 rounded-3xl p-8"
              >

                {/* Question */}
                <h2 className="text-2xl font-bold mb-6 text-orange-400">
                  Question {index + 1}
                </h2>

                <p className="text-gray-300 mb-8">
                  {question}
                </p>

                {/* Answer */}
                <textarea
                  rows="6"
                  placeholder="Type your answer here..."
                  value={answers[index] || ""}
                  onChange={(e) =>
                    setAnswers({
                      ...answers,
                      [index]: e.target.value,
                    })
                  }
                  className="w-full bg-black/40 border border-white/10 rounded-2xl p-5 outline-none resize-none"
                />

                {/* Evaluate Button */}
                <button
                  onClick={() =>
                    handleEvaluate(question, index)
                  }
                  className="mt-6 bg-orange-500 hover:bg-orange-600 transition duration-300 px-8 py-4 rounded-2xl font-semibold shadow-lg shadow-orange-500/20"
                >
                  {
  loading ? (

    <div className="flex items-center gap-3">

      <div className="w-5 h-5 border-2 border-white border-t-transparent rounded-full animate-spin"></div>

      Evaluating...

    </div>

  ) : (
    "Evaluate Answer"
  )
}
                </button>

                {/* Feedback */}
                {feedbacks[index] && (

                  <div className="mt-6 border border-white/10 bg-black/30 rounded-2xl p-5 whitespace-pre-wrap">

                    <h3 className="text-2xl font-bold mb-4 text-orange-400">
                      AI Feedback
                    </h3>

                    <div className="grid md:grid-cols-3 gap-4 mb-8">

  {/* Technical */}
  <div className="border border-white/10 bg-black/30 rounded-2xl p-5">

    <h4 className="text-gray-400 mb-2">
      Technical
    </h4>

    <p className="text-3xl font-bold text-orange-400">
      {feedbacks[index].technical}
    </p>
  </div>

  {/* Communication */}
  <div className="border border-white/10 bg-black/30 rounded-2xl p-5">

    <h4 className="text-gray-400 mb-2">
      Communication
    </h4>

    <p className="text-3xl font-bold text-orange-400">
      {feedbacks[index].communication}
    </p>
  </div>

  {/* Confidence */}
  <div className="border border-white/10 bg-black/30 rounded-2xl p-5">

    <h4 className="text-gray-400 mb-2">
      Confidence
    </h4>

    <p className="text-3xl font-bold text-orange-400">
      {feedbacks[index].confidence}
    </p>
  </div>
</div>

{/* Strengths */}
<div className="mb-6">

  <h4 className="text-xl font-semibold text-green-400 mb-3">
    Strengths
  </h4>

  <ul className="space-y-2">

    {feedbacks[index].strengths.map(
      (item, i) => (

        <li
          key={i}
          className="text-gray-300"
        >
          • {item}
        </li>
      )
    )}
  </ul>
</div>

{/* Weaknesses */}
<div className="mb-6">

  <h4 className="text-xl font-semibold text-red-400 mb-3">
    Weaknesses
  </h4>

  <ul className="space-y-2">

    {feedbacks[index].weaknesses.map(
      (item, i) => (

        <li
          key={i}
          className="text-gray-300"
        >
          • {item}
        </li>
      )
    )}
  </ul>
</div>

{/* Suggestions */}
<div>

  <h4 className="text-xl font-semibold text-orange-400 mb-3">
    Suggestions
  </h4>

  <ul className="space-y-2">

    {feedbacks[index].suggestions.map(
      (item, i) => (

        <li
          key={i}
          className="text-gray-300"
        >
          • {item}
        </li>
      )
    )}
  </ul>
</div>
                  </div>
                )}
              </div>
            ))}
          </div>
        )}
      </div>
    </div>
    </div>
  );
};

export default MockInterview;