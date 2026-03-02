import React, { useState } from "react";
import axios from "axios";

const Login = () => {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [message, setMessage] = useState("");

  const handleSubmit = async (e) => {
    e.preventDefault();

    try {
      const res = await axios.post(
        "http://localhost:5090/api/auth/login",
        { email, password }
      );

      setMessage(res.data.message);
    } catch (error) {
      setMessage(error.response?.data?.message || "Something went wrong");
    }
  };

  return (
    <section className="vh-100 d-flex align-items-center" style={{ backgroundColor: "#011336" }}>
  <div className="container">
    <div className="row justify-content-center">

      <div className="col-12 col-md-8 col-lg-6 col-xl-5 text-center">

        {/* Heading */}
        <h2 className="fw-bold text-white mb-4">
          LOGIN
        </h2>

        {/* Card */}
        <div className="card shadow" style={{ borderRadius: "1rem" }}>
          <div className="card-body p-5">

            <form onSubmit={handleSubmit}>
              <div className="mb-4">
                <input
                  type="email"
                  className="form-control form-control-lg"
                  placeholder="Email"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  required
                />
              </div>

              <div className="mb-4">
                <input
                  type="password"
                  className="form-control form-control-lg"
                  placeholder="Password"
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                  required
                />
              </div>

              <div className="form-check d-flex justify-content-start mb-4">
                <input
                  className="form-check-input"
                  type="checkbox"
                  id="remember"
                />
                <label className="form-check-label ms-2" htmlFor="remember">
                  Remember password
                </label>
              </div>

              <button
                className="btn btn-lg w-50 text-white"
                style={{ backgroundColor: "#011336" }}
                type="submit"
              >
                Login
              </button>
            </form>

            {message && (
              <div className="mt-3 text-danger">
                {message}
              </div>
            )}

          </div>
        </div>

      </div>
    </div>
  </div>
</section>

  );
};

export default Login;
