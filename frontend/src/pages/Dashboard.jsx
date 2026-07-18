import { useEffect, useState } from "react";
import Sidebar from "../components/Sidebar";
import API from "../api/axios";
import AppLayout from "../components/AppLayout";
const Dashboard = () => {

	const [dashboardData, setDashboardData] =
		useState(null);
		const [assessments, setAssessments] =
		useState([]);
	// fetch dashboard data
	const fetchDashboard = async () => {

		try {

			const response = await API.get(
				"/interview/dashboard"
			);

			setDashboardData(
				response.data
			);

		} catch (error) {

			console.log(error);
		}
	};
	const fetchAssessments = async () => {

		try {
	
			const response =
				await API.get(
					"/assessment/history"
				);
	
			setAssessments(
				response.data.history
			);
	
		} catch (error) {
	
			console.log(error);
	
		}
	};
	useEffect(() => {

		fetchDashboard();
	
		fetchAssessments();
	
	}, []);

	return (

		<AppLayout>
		<div className=" bg-black text-white">

			<Sidebar />

			<div className=" min-h-screen p-10 ml-64 overflow-y-auto">

				<div className="max-w-7xl mx-auto">

					{/* Heading */}
					<div className="mb-12">

						<h1 className="text-5xl font-bold">
							Dashboard
						</h1>

						<p className="text-gray-400 mt-4 text-lg">
							Track your AI interview performance and resume analysis.
						</p>
					</div>

					{/* Stats Cards */}
					<div className="grid md:grid-cols-3 gap-6 mb-12">

						{/* Total Interviews */}
						<div className="border border-white/10 bg-white/5 rounded-3xl p-8 backdrop-blur-xl">

							<p className="text-gray-400 mb-3">
								Total Interviews
							</p>

							<h2 className="text-5xl font-bold text-orange-400">

								{
									dashboardData?.totalInterviews || 0
								}

							</h2>
						</div>

						{/* Average Score */}
						<div className="border border-white/10 bg-white/5 rounded-3xl p-8 backdrop-blur-xl">

							<p className="text-gray-400 mb-3">
								Average Score
							</p>

							<h2 className="text-5xl font-bold text-orange-400">

								{
									dashboardData?.averageScore || 0
								}

							</h2>
						</div>

						{/* AI Powered */}
						<div className="border border-white/10 bg-white/5 rounded-3xl p-8 backdrop-blur-xl">

							<p className="text-gray-400 mb-3">
								AI Powered
							</p>

							<h2 className="text-5xl font-bold text-orange-400">
								100%
							</h2>
						</div>
					</div>






{/* Assessment Results */}

<div className="border border-white/10 bg-white/5 rounded-3xl p-8 backdrop-blur-xl mb-10">

  <h2 className="text-3xl font-bold mb-8 text-orange-400">

  Assessment Results ({assessments.length})

  </h2>

  <div className="grid md:grid-cols-2 gap-6">

    {assessments
.slice(0, 4)
.map(
      (item) => (

        <div
          key={item._id}
          className="bg-black/30 rounded-2xl p-6"
        >

          <h3 className="text-2xl font-semibold mb-4">

            {item.topic}

          </h3>

          <p className="text-lg mb-2">

            Score:
            <span className="text-gray-400 font-bold ml-2">

              {item.score}/10

            </span>

          </p>

          <p className="text-lg mb-3">

            Percentage:
            <span className="text-gray-400 font-bold ml-2">

              {item.percentage}%

            </span>

          </p>

          <p className="text-gray-500 text-sm">

            {new Date(
              item.createdAt
            ).toLocaleString()}

          </p>

        </div>

      )
    )}

  </div>

</div>



				</div>
			</div>
		</div>	
		</AppLayout>
			);

};

			export default Dashboard;