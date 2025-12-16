import React from 'react';
import Header from './component/header';
import 'bootstrap/dist/css/bootstrap.min.css';
import Home from './home';
import ImageCard from "./ImageCard";
// import CustomImageList from "./CustomImageList";
import About from './About';
import ContextualExample from './ContextualExample';
import Footer from './component/footer';
import GroupExample from './GroupExample';




const App = () => {
  return (
    <div>
      <Header/>
      <Home/>
      <About/>
    <ImageCard/>
    <GroupExample/>
    {/* <CustomImageList /> */}
    <ContextualExample />
    
    <Footer/>
    </div>
  )
}

export default App
