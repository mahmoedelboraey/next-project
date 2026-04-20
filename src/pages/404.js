import React from 'react'
import ErorrPage from './components/ErorrPage'

function Index() {
  return (
    <div>
      <ErorrPage />
    </div>
  )
}

export default Index;
Index.getLayout = function (page) {
  return <>{page}</>;
};