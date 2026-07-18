import { useState, useEffect } from "react";
import Sidebar from "../components/Sidebar";
import API from "../api/axios";

const Assessment = () => {

	const [topic, setTopic] =
		useState("");

	const [questions, setQuestions] =
		useState([]);

	const [answers, setAnswers] =
		useState({});

	const [timeLeft, setTimeLeft] =
		useState(900);

	const [testSubmitted, setTestSubmitted] =
		useState(false);

	const [score, setScore] =
		useState(null);

	const [loading, setLoading] =
		useState(false);

	useEffect(() => {

		if (
			!questions.length ||
			testSubmitted
		) return;

		const timer =
			setInterval(() => {

				setTimeLeft((prev) => {

					if (prev <= 1) {

						clearInterval(timer);

					    handleSubmit();

						return 0;
					}

					return prev - 1;

				});

			}, 1000);

		return () =>
			clearInterval(timer);

	}, [questions, testSubmitted]);
	const handleOptionSelect = (
		questionIndex,
		option
	) => {

		setAnswers((prev) => ({
			...prev,
			[questionIndex]: option,
		}));

	};


	const handleSubmit = async () => {

		let correct = 0;

		questions.forEach(
			(question, index) => {

				if (
					answers[index] ===
					question.answer
				) {
					correct++;
				}

			}
		);

		const percentage =
			Math.round(
				(correct /
					questions.length) *
				100
			);

		setScore(correct);

		setTestSubmitted(true);

		try {

			await API.post(
				"/assessment/save",
				{

					topic,

					score: correct,

					percentage,

					questions,

					userAnswers:
						answers,

				}
			);

		} catch (error) {

			console.log(error);

		}

	};

	const generateTest = async () => {

		if (!topic.trim()) return;

		try {

			setLoading(true);

			const response =
				await API.post(
					"/assessment/generate",
					{
						topic,
					}
				);

			setQuestions(
				response.data.questions
			);

		} catch (error) {

			console.log(error);

		} finally {

			setLoading(false);

		}
	};

	return (
		<div className="flex bg-black text-white">

			<Sidebar />

			<div className="flex-1 pl-[300px] p-10">

				<div className="flex justify-between items-center mb-6">

					<h1 className="text-5xl font-bold">
						AI Assessment Test 📝
					</h1>

					<div className="text-2xl font-bold text-orange-400">

						{Math.floor(timeLeft / 60)}
						:
						{(timeLeft % 60)
							.toString()
							.padStart(2, "0")}

					</div>

				</div>

				<div className="border border-white/10 bg-white/5 rounded-3xl p-8">

					<input
						type="text"
						placeholder="Enter Topic (React, DSA, DBMS...)"
						value={topic}
						onChange={(e) =>
							setTopic(e.target.value)
						}
						className="w-full bg-black/40 border border-white/10 rounded-2xl p-4"
					/>

					<button
						onClick={generateTest}
						className="mt-4 bg-orange-500 hover:bg-orange-600 px-6 py-3 rounded-2xl"
					>
						{
							loading
								? "Generating..."
								: "Generate Test"
						}
					</button>

				</div>

				{questions.length > 0 && (

					<div className="mt-8 space-y-6">

						{questions.map(
							(q, index) => (

								<div
									key={index}
									className="border border-white/10 bg-white/5 rounded-2xl p-6"
								>

									<h2 className="text-xl font-bold mb-4">
										Q{index + 1}. {q.question}
									</h2>

									<div className="space-y-3">

										{q.options.map(
											(option, i) => (

												<div
													key={i}
													onClick={() =>
														handleOptionSelect(
															index,
															option
														)
													}
													className={`p-3 rounded-xl cursor-pointer transition

  ${answers[index] === option

															? "bg-orange-500"

															: "bg-black/30 hover:bg-white/10"
														}`}
												>
													{option}
												</div>

											)
										)}

									</div>

								</div>

							)
						)}


						<button
							onClick={handleSubmit}
							disabled={testSubmitted}
							className="mt-8 bg-green-600 hover:bg-green-700 px-8 py-4 rounded-2xl font-bold"
						>
							{
								testSubmitted
									? "Submitted ✅"
									: "Submit Test"
							}
						</button>

						{testSubmitted && (

							<div className="mt-8 border border-green-500/20 bg-green-500/10 rounded-3xl p-8">

								<h2 className="text-3xl font-bold text-green-600 mb-4">
									Assessment Result 🎉
								</h2>

								<p className="text-2xl">

									Score:

									<span className="text-orange-400 font-bold ml-2">

										{score} / {questions.length}

									</span>

								</p>

								<p className="mt-4 text-gray-300">

									Percentage:

									{
										Math.round(
											(score /
												questions.length) *
											100
										)
									}%


								</p>
								<p className="mt-4 text-lg">

									{
										score >= 8

											? "Excellent Performance 🚀"

											: score >= 5

												? "Good Job 👍"

												: "Needs Improvement 📚"
									}

								</p>

							</div>

						)}

					</div>

				)}

			</div>

		</div>
	);
};

export default Assessment;