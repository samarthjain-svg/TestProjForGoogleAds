import React from "react";

function Formik() {
  return (
    <div>
      <form>
        <div className="input-block">
          <label htmlFor="name" className="input-label">
            Name
          </label>
          <input
            type="name"
            autoComplete="off"
            name="name"
            id="name"
            placeholder="Name"
          />
        </div>
        <div className="input-block">
          <label htmlFor="email" className="input-label">
            Email
          </label>
          <input
            type="email"
            autoComplete="off"
            name="email"
            id="email"
            placeholder="Email"
          />
        </div>
        <div className="input-block">
          <label htmlFor="password" className="input-label">
            Password
          </label>
          <input
            type="password"
            autoComplete="off"
            name="password"
            id="password"
            placeholder="Password"
          />
        </div>
        <div className="input-block">
          <label htmlFor="confirm_password" className="input-label">
            Password
          </label>
          <input
            type="password"
            autoComplete="off"
            name="confirm_password"
            id="confirm_password"
            placeholder="Confirm Password"
          />
        </div>
        <div className="modal-buttons">
          <a href="#" className="">
            Want to register using Gmail?
          </a>
          <button className="input-button" type="submit">
            Registration
          </button>
        </div>
      </form>
    </div>
  );
}

export default Formik;
