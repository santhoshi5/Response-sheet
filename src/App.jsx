import React, { Component } from 'react';
import './App.css';

class App extends Component {
  menuClick() {
    const navlist = document.getElementById("navlist");
    navlist.classList.toggle("active");
  }

  render() {
    return (
      <>
        <header>
          <nav>
            <div className='logo'>Travel Buzz</div>
            <ul id="navlist">
              <li>Home</li>
              <li>Services</li>
              <li>Travel Guide</li>
              <li>Places</li>
              <li>Contact</li>
            </ul>
            <div className='menu' onClick={() => this.menuClick()}>&#9776;</div>
          </nav>
        </header>
        <section>
          <h1>Welcome to Travel Buzz</h1>
          <p>Where you can explore places</p>
        </section>
        <footer>Copyright @ 2025. All rights reserved.</footer>
      </>
    );
  }
}

export default App;