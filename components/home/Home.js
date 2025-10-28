import React, { Fragment } from 'react'
import HomeBanner from './HomeBanner'

const Home = ({homeData}) => {
  return (
    <Fragment>
      <main className="contant-main-sec" >
        <HomeBanner HomeVideo={homeData?.Banner} />
      </main>
    </Fragment>
  )
}

export default Home