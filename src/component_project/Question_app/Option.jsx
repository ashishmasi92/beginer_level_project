import React, { useState } from 'react'

const Option = () => {

	const questions = [
		{
			questionText: 'What is the capital of France?',
			answerOptions: [
				{ answerText: 'New York', isCorrect: false },
				{ answerText: 'London', isCorrect: false },
				{ answerText: 'Paris', isCorrect: true },
				{ answerText: 'Dublin', isCorrect: false },
			],
		},
		{
			questionText: 'Who is CEO of Tesla?',
			answerOptions: [
				{ answerText: 'Jeff Bezos', isCorrect: false },
				{ answerText: 'Elon Musk', isCorrect: true },
				{ answerText: 'Bill Gates', isCorrect: false },
				{ answerText: 'Tony Stark', isCorrect: false },
			],
		},
		{
			questionText: 'The iPhone was created by which company?',
			answerOptions: [
				{ answerText: 'Apple', isCorrect: true },
				{ answerText: 'Intel', isCorrect: false },
				{ answerText: 'Amazon', isCorrect: false },
				{ answerText: 'Microsoft', isCorrect: false },
			],
		},
		{
			questionText: 'How many Harry Potter books are there?',
			answerOptions: [
				{ answerText: '1', isCorrect: false },
				{ answerText: '4', isCorrect: false },
				{ answerText: '6', isCorrect: false },
				{ answerText: '7', isCorrect: true },
			],
		},
	];



	const [count, setCount] = useState(0)
	const [rightans, setRightans] = useState(0)
	const [showScore, setShowScore] = useState(false)
	function incrementCount(v) {

		if (v.isCorrect) {
			setRightans((prev => prev + 1))
		}
		if (count < questions.length - 1) {
			setCount(count + 1)

		} else {
			setShowScore(true)
		}



	}



	return (
		<div className='h-screen w-full bg-blue-400 flex justify-center items-center'>

			<div className='h-70 w-140 bg-gray-900 rounded-4xl flex justify-between gap-10 '>
				{showScore === false ?
					(<>
						<div className='pt-6 pl-6' >
							<span className='text-2xl  ' >Question {count + 1}</span>/{questions.length}
							<div className='mt-3 text-1xl'>{questions[count].questionText} </div>
						</div>
						<div className='flex flex-col justify-center items-center gap-3 px-auto mr-5'>

							{
								questions[count].answerOptions.map((v, i) => {
									return <button
										key={i}
										onClick={() => {

											incrementCount(v)
										}}
										className='border-3 border-blue-700 rounded-2xl h-10 w-60'>{v.answerText}</button>
								})
							}
						</div>
					</>) : (
						<div className='flex justify-center items-center mx-auto'>
							you score {rightans} out of {questions.length}
						</div>

					)

				}


			</div>



		</div>

	)
}

export default Option
