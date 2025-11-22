import React from "react";

export default function NotFound() {
  return (
    <>
      <style>
        {`
          .notfound-wrapper {
            height: 90vh;
            display: flex;
            flex-direction: column;
            justify-content: center;
            align-items: center;
            background: #000;
            color: #fff;
            text-align: center;
            padding: 20px;
          }

          .notfound-title {
            font-size: 60px;
            margin-bottom: 10px;
            font-weight: bold;
          }

          .notfound-text {
            font-size: 20px;
            opacity: 0.8;
            margin-bottom: 25px;
          }

          .notfound-btn {
            background: #fff;
            color: #000;
            padding: 10px 20px;
            border-radius: 6px;
            cursor: pointer;
            border: none;
            font-size: 16px;
            transition: 0.2s;
            text-decoration: none;
          }

          .notfound-btn:hover {
            opacity: 0.8;
          }
        `}
      </style>

      <div className="notfound-wrapper">
        <div className="notfound-title">404</div>
        <div className="notfound-text">Page not found</div>
        <a href="/" className="notfound-btn">Go Home</a>
      </div>
    </>
  );
}
