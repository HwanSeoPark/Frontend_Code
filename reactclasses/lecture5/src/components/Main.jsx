import React from 'react'
import UserCard from './UserCard'

function Main() {
  const user = {
    name: '김코딩',
    age: 29,
    hobbies: ['축구', 'React', '산책'],
    isActive: true,
  }

  return (
    <main style={{ padding: '20px' }}>
      <UserCard {...user} /> 
    </main>
  )
}

export default Main