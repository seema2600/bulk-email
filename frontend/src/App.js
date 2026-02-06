import React from "react";
import "./App.css";

function App() {
  return (
    <div className="container">
      <div className="card">

        <h1 className="title">BulkMail</h1>

        <p className="subtitle">
          We can help your business with sending multiple emails at once
        </p>

        <h3 className="drag-text">Drag and Drop your csv file</h3>

        <textarea
          className="textarea"
          placeholder="Enter the Email text"
        ></textarea>

        <div className="upload-box">
          <input type="file" />
          <p>Total Emails in the file: 0</p>
        </div>

        <button className="send-btn">Send</button>

      </div>
    </div>
  );
}

export default App;