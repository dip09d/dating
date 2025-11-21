import React from 'react'
import Header from '../header/Header.jsx'
import Footer from '../footer/Footer.jsx'
import TopProfile from './TopProfile.jsx'
import HowItsWork from './HowItsWork.jsx'
import AllProfile from './AllProfile.jsx'
import SuccessStories from './SuccessStories.jsx'
import FactsSection from './FactsSection.jsx'
import Banner from './Banner.jsx'




const Home = async ({homData}) => {
  return (
    <>

      <Header/>
      <Banner />
      <TopProfile topProfile={homData.data[0].users_all}/>
      <HowItsWork/>
      <AllProfile allProfile={homData.data}/>
      <SuccessStories successStories={homData.success_stories}/>
      <FactsSection counts={homData}/>
      <Footer/>
    </>

  )
}

export default Home