import React from 'react';
import UndrawBooks from "../assets/Undraw_Books.svg";
import { Link } from "react-router-dom";



const Landing = () => {
  return (
    <section id="landing">
      <header>
        <div className="header__container">
          <h1 className="header__description">America's most awarded online library platform</h1>
          <h2>Find your dream book with <span className="purple">Library</span></h2>
          <Link to="/books" className="menu__link">
            <button className="btn">Browse Books</button>
          </Link>
        </div>
        <figure className="header__image--wrapper">
          <img src={UndrawBooks} alt="Books illustration"/>
        </figure>
      </header>
    </section>
  );
}

export default Landing; 


