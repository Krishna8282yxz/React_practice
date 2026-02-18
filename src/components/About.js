import React from 'react'
import PropTypes from 'prop-types'


export default function About(props) {
  return (
    <div
      className={`container my-3 text-${props.mode === "light" ? "dark" : "light"}`}
    >
      <h3 className="container my-3">About us</h3>
      <>
        <div className="accordion" id="accordionExample">
          <div className="accordion-item">
            <h2 className="accordion-header">
              <button
                className="accordion-button"
                type="button"
                data-bs-toggle="collapse"
                data-bs-target="#collapseOne"
                aria-expanded="true"
                aria-controls="collapseOne"
              >
                Accordion Item #1
              </button>
            </h2>
            <div
              id="collapseOne"
              className="accordion-collapse collapse show"
              data-bs-parent="#accordionExample"
            >
              <div className="accordion-body">
                <strong>About ReactPractice:</strong> ReactPractice is a simple text
                utility web application built using React.js. It allows users to
                perform various text operations such as converting text to
                uppercase or lowercase, removing extra spaces, copying text to
                clipboard, and analyzing word and character count along with
                estimated reading time.
                <br />
                <br />
                The main purpose of this project is learning and practicing core
                React concepts including components, props, state management,
                event handling, and routing using React Router. This is not a
                commercial product; it is purely developed for educational and
                practice purposes to understand how real-world web applications
                work.
                <br />
                <br />
                Through this project, I explored how a Single Page Application
                (SPA) behaves without page refresh and how UI dynamically
                updates using React. This project helped strengthen my
                understanding of modern frontend development and interactive
                user interfaces.
              </div>
            </div>
          </div>
        </div>
      </>
    </div>
  );
}


