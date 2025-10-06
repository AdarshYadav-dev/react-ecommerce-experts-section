import React from 'react';
import './App.less';
import logo1 from '/logo1.png'; // public folder image

function App() {
  return (
    <div className="main-container center">
      <div className="content">
        <div className="container-logo">
          <img src={logo1} alt="logo1" />
        </div>

        <div className="container-content">
          <p className="content-title">Ecommerce Experts</p>
          <p className="content-para">
            Our team of experienced ecommerce developers and ecommerce
            strategists is well-versed in the nuances of each platform,
            ensuring we can craft a solution that perfectly aligns with your
            business goals.
          </p>
          <button className="content-btn">Free Expert Consultation</button>
        </div>
      </div>
    </div>
  );
}

export default App;
