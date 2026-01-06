import React from 'react'

export default function Score({score, topScore} ) {
  return (
    <div className='score'>
        <div className='score-section'>
            <h2>Score:</h2>
            <p>{score}</p>
        </div>
        <div className='score-section'>
            <h2>Top Score:</h2>
            <p>{topScore}</p>
        </div>
    </div>
  )
}
