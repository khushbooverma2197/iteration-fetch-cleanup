import React from 'react'

export default function TodoCard({ userId, title, completed }) {
  return (
    <div style={{border: '1px solid #ddd', padding: '8px', margin: '8px 0', borderRadius: 6, textAlign: 'left'}}>
      <h4 style={{margin: '0 0 6px'}}>{title}</h4>
      <div style={{fontSize: 14, color: '#444'}}>
        <strong>User:</strong> {userId} — <strong>Status:</strong> {completed ? 'Completed' : 'Pending'}
      </div>
    </div>
  )
}
