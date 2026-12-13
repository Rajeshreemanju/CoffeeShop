// import { Link } from "react-router-dom";
// import {useState} from "react"
// export default function Register() {
// const [register ,setRegister]= useState("")

// const handleSubmit = (e) =>{
//   e.prevent.value
// console.log(register)

// }
//   return (
//     <div className="auth-page">
//       <div className="auth-card">
//      <h2>Create Account</h2>
//         <p>Register a new account</p>

//         <form onSubmit={handleSubmit}>
//           <div className="form-group">
//             <label>Name</label>
//             <input
//             name="name"
//               type="text" 
//               placeholder="Enter your name"
//            value={register.name}
//              onChange={e => e.target.value}
//             />
//           </div>

//           <div className="form-group">
//             <label>Email</label>
//             <input
//             name="email"
//               type="email"
//             value={register.email}
//               placeholder="Enter your email"
//               onChange={setRegister( e.target.value)}
//             />
//           </div>

//           <div className="form-group">
//             <label>Password</label>
//             <input
//             name="password"
//              value={register.password}
//               type="password"
//               placeholder="Enter your password"
//               onChange={e => e.target.value}
//             />
//           </div>

//           <div className="form-group">
//             <label>Confirm Password</label>
//             <input
//             value={register.new_password}
//               type="password"
//               placeholder="Confirm your password"
//               onChange={e => e.target.value}
//             />
//           </div>

//           <button type="submit">Register</button>
//         </form>

//         <p className="auth-link">
//           Already have an account?{" "}
//           <Link to="/login">Login</Link>
//         </p>
//       </div>
//     </div>
//   );
// }


import { Link } from "react-router-dom";
import { useState } from "react";

export default function Register() {
  const [register, setRegister] = useState({
    name: "",
    email: "",
    password: "",
    confirmPassword: "",
  });

  const handleChange = (e) => {
    const { name, value } = e.target;

    setRegister((prev) => ({
      ...prev,
      [name]: value,
    }));
  };

  const handleSubmit = (e) => {
    e.preventDefault();

    if (register.password !== register.confirmPassword) {
      alert("Passwords do not match!");
      return;
    }

    console.log(register);
  };

  return (
    <div className="auth-page">
      <div className="auth-card">
        <h2>Create Account</h2>
        <p>Register a new account</p>

        <form onSubmit={handleSubmit}>
          <div className="form-group">
            <label htmlFor="name">Name</label>
            <input
              type="text"
              id="name"
              name="name"
              placeholder="Enter your name"
              value={register.name}
              onChange={handleChange}
              required
            />
          </div>

          <div className="form-group">
            <label htmlFor="email">Email</label>
            <input
              type="email"
              id="email"
              name="email"
              placeholder="Enter your email"
              value={register.email}
              onChange={handleChange}
              required
            />
          </div>

          <div className="form-group">
            <label htmlFor="password">Password</label>
            <input
              type="password"
              id="password"
              name="password"
              placeholder="Enter your password"
              value={register.password}
              onChange={handleChange}
              required
              minLength={8}
            />
          </div>

          <div className="form-group">
            <label htmlFor="confirmPassword">Confirm Password</label>
            <input
              type="password"
              id="confirmPassword"
              name="confirmPassword"
              placeholder="Confirm your password"
              value={register.confirmPassword}
              onChange={handleChange}
              required
              minLength={8}
            />
          </div>

          <button type="submit">Register</button>
        </form>

        <p className="auth-link">
          Already have an account? <Link to="/login">Login</Link>
        </p>
      </div>
    </div>
  );
}
