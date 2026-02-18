import React,{useState} from 'react'
import PropTypes from 'prop-types'

function TextForm(props) {
  const [text, setText] = useState("Enter text here broooooo!!!!");
  
  const handleUpClick = ()=>{
    let newText = text.toUpperCase();
    setText(newText);
  }

  const handledownClick = () =>{
    let newText = text.toLowerCase();
    setText(newText);
  }

  const handleinverseClick =() =>{
    let newText = text.split(" ").reverse().join(" ");
    setText(newText);
  }
  const handleOnChange = (event) =>{
    setText(event.target.value);
  }
  const handleCopy = () =>{
    navigator.clipboard.writeText(text);
    alert("Copied to clipboard");
  }


  return (
    <>
      <div className="container my-3">
        <form>
          <div className="mb-3">
            <h3
              className={`container my-3 text-${props.mode === "light" ? "dark" : "light"}`}
            >
              {props.enter}
            </h3>
            <textarea
              className="form-control"
              value={text}
              onChange={handleOnChange}
              id="my_form"
              rows="8"
            ></textarea>
          </div>
          <button
            type="button"
            onClick={handleUpClick}
            className="btn btn-primary mx-2"
          >
            {props.enterbutton1}
          </button>
          <button
            type="button"
            onClick={handledownClick}
            className="btn btn-primary mx-2"
          >
            {props.enterbutton2}
          </button>
          <button
            type="button"
            onClick={handleinverseClick}
            className="btn btn-primary mx-2"
          >
            {props.enterbutton3}
          </button>
          <button
            type="button"
            className="btn btn-primary mx-2"
            onClick={handleCopy}
          >
            {props.enterbutton4}
          </button>
        </form>
      </div>

      <div className="container my-3">
        <h2
          className={`container my-3 text-${props.mode === "light" ? "dark" : "light"}`}
        >
          Your text summary
        </h2>
        <p
          className={`container my-3 text-${props.mode === "light" ? "dark" : "light"}`}
        >
          Your text has{" "}
          <b>{text.trim() === "" ? 0 : text.trim().split(/\s+/).length}</b>{" "}
          words and <b>{text.length}</b> characters.
        </p>
      </div>
    </>
  );
}

TextForm.propTypes = {
  enter: PropTypes.string
}

export default TextForm

