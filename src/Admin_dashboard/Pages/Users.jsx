import React from 'react'

const Users = () => {
  return (
    <div className="p-4">
      <h2 className="text-2xl font-bold mb-4">Welcome Users</h2>
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
        <div className="bg-blue-100 p-4 rounded shadow">Card 1</div>
        <div className="bg-green-100 p-4 rounded shadow">Card 2</div>
        <div className="bg-yellow-100 p-4 rounded shadow">Card 3</div>
      </div>
    </div>
  )
}

export default Users