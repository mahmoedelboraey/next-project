import { useRouter } from 'next/router'
import React from 'react'

function ErorrPage() {
    const router = useRouter()
    const back = ()=>{
        router.replace("/Home")
    }
  return (
    <div>
      <h1 className=' bg-danger'>oops , some thing error</h1>
      <button className='btn btn-dark' onClick={()=>back()}>back to home </button>
    </div>
  )
}
export default ErorrPage

