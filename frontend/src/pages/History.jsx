import { useEffect, useState } from "react";
import Sidebar from "../components/Sidebar";
import API from "../api/axios";
import { toast } from "react-toastify";

const History = () => {
  const [interviews, setInterviews] = useState([]);

  const fetchHistory = async () => {
    try {
      const response = await API.get(
        "/interview/history"
      );

      setInterviews(
        response.data.interviews
      );

    } catch (error) {

      console.log(error);

      toast.error(
        "Failed to fetch history ❌"
      );
    }
  };

  useEffect(() => {
    fetchHistory();
  }, []);

  // Group interviews by domain
  const groupedInterviews =
    interviews.reduce((acc, item) => {

      if (!acc[item.domain]) {
        acc[item.domain] = [];
      }

      acc[item.domain].push(item);

      return acc;

    }, {});

  return (
    <div className="flex bg-black text-white">

      <Sidebar />

      <div className="min-h-screen bg-black text-white pl-[300px] p-10 w-full">

        <div className="max-w-6xl mx-auto">

          {/* Heading */}
          <div className="mb-12">

            <h1 className="text-5xl font-bold">
              Interview History
            </h1>

            <p className="text-gray-400 mt-4 text-lg">
              Track your AI interview performance.
            </p>

          </div>

          {/* Grouped History */}
          <div className="space-y-8">

            {Object.keys(groupedInterviews).length === 0 ? (

              <div className="border border-white/10 bg-white/5 rounded-3xl p-10 text-center">

                <h2 className="text-2xl font-semibold">
                  No Interview History Found
                </h2>

                <p className="text-gray-400 mt-3">
                  Complete a mock interview to see results here.
                </p>

              </div>

            ) : (

              Object.entries(groupedInterviews).map(
                ([domain, domainInterviews]) => (

                  <div
                    key={domain}
                    className="border border-white/10 bg-white/5 rounded-3xl p-8 backdrop-blur-xl"
                  >

                    <h2 className="text-3xl font-bold text-orange-400 mb-6">
                      {domain}
                    </h2>

                    <div className="space-y-5">

                      {domainInterviews.map((item) => (

                        <div
                          key={item._id}
                          className="bg-black/30 rounded-2xl p-6"
                        >

                          <p className="text-gray-300 mb-4">
                            {item.question}
                          </p>

                          <div className="grid grid-cols-3 gap-4 mb-4">

                            <div className="bg-black/40 rounded-xl p-3">

                              <p className="text-gray-400 text-sm">
                                Technical
                              </p>

                              <h3 className="text-xl font-bold text-orange-400">
                                {item.feedback.technical}
                              </h3>

                            </div>

                            <div className="bg-black/40 rounded-xl p-3">

                              <p className="text-gray-400 text-sm">
                                Communication
                              </p>

                              <h3 className="text-xl font-bold text-orange-400">
                                {item.feedback.communication}
                              </h3>

                            </div>

                            <div className="bg-black/40 rounded-xl p-3">

                              <p className="text-gray-400 text-sm">
                                Confidence
                              </p>

                              <h3 className="text-xl font-bold text-orange-400">
                                {item.feedback.confidence}
                              </h3>

                            </div>

                          </div>

                          <p className="text-gray-500 text-sm">

                            {new Date(
                              item.createdAt
                            ).toLocaleString()}

                          </p>

                        </div>

                      ))}

                    </div>

                  </div>

                )
              )

            )}

          </div>

        </div>

      </div>

    </div>
  );
};

export default History;