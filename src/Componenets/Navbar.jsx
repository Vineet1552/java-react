// import React from "react";
// import { Link, useNavigate } from "react-router-dom";

// const Navbar = () => {
//   const navigate = useNavigate();

//   const isLoggedIn = localStorage.getItem('token'); // check if token exists
//   const role = localStorage.getItem('role');   // role stored at login
//   const isLoggedIn = !!token;
//   const isWasher = isLoggedIn && role === "WASHER";

//   const handleLogout = () => {
//     localStorage.removeItem('token');
//     navigate('/login');
//   };

//   return (
//     <nav className="navbar navbar-expand-lg navbar-dark bg-dark shadow-sm">
//       <div className="container-fluid px-5">
//         <Link className="navbar-brand fw-bold" to="/">
//           DriveFresh Service
//         </Link>

//         <button
//           className="navbar-toggler"
//           type="button"
//           data-bs-toggle="collapse"
//           data-bs-target="#navbarNav"
//         >
//           <span className="navbar-toggler-icon"></span>
//         </button>

//         <div className="collapse navbar-collapse" id="navbarNav">
//           <ul className="navbar-nav d-flex flex-row gap-4">
//             <li className="nav-item mx-5">
//               <Link className="nav-link" to="/">Home</Link>
//             </li>
//             <li className="nav-item">
//               <Link className="nav-link" to="/services">Services</Link>
//             </li>
//             <li className="nav-item">
//               <Link className="nav-link" to="/booking">Book Slot</Link>
//             </li>
//             <li className="nav-item">
//               <Link className="nav-link" to="/userbooking">Your Bookings</Link>
//             </li>
//           </ul>

//           <ul className="navbar-nav ms-auto">
//             {!isLoggedIn ? (
//               <>
//                 <li className="nav-item">
//                   <Link className="btn btn-outline-light me-2" to="/login">
//                     Login
//                   </Link>
//                 </li>
//                 <li className="nav-item">
//                   <Link className="btn btn-primary" to="/register">
//                     Register
//                   </Link>
//                 </li>
//                 <li className="nav-item">
//                   <Link className="btn btn-primary" to="/washer/auth">
//                     Become Washer
//                   </Link>
//                 </li>
//               </>
//             ) : (
//               <li className="nav-item">
//                 <button className="btn btn-danger" onClick={handleLogout}>
//                   Logout
//                 </button>
//               </li>
//             )}
//           </ul>
//         </div>
//       </div>
//     </nav>
//   );
// };

// export default Navbar;


import React from "react";
import { Link, useNavigate } from "react-router-dom";

const Navbar = () => {
  const navigate = useNavigate();

  const token = localStorage.getItem('token'); // check if token exists
  const role = localStorage.getItem('role');   // role stored at login
  const isLoggedIn = !!token;
  const isWasher = isLoggedIn && role === "WASHER";

  const handleLogout = () => {
    localStorage.removeItem('token');
    localStorage.removeItem('role'); // remove role on logout
    navigate('/login');
  };

  return (
    <nav className="navbar navbar-expand-lg navbar-dark bg-dark shadow-sm">
      <div className="container-fluid px-5">
        <Link className="navbar-brand fw-bold" to="/">
          DriveFresh Service
        </Link>

        <button
          className="navbar-toggler"
          type="button"
          data-bs-toggle="collapse"
          data-bs-target="#navbarNav"
        >
          <span className="navbar-toggler-icon"></span>
        </button>

        <div className="collapse navbar-collapse" id="navbarNav">
          <ul className="navbar-nav d-flex flex-row gap-4">
            <li className="nav-item mx-5">
              <Link className="nav-link" to="/">Home</Link>
            </li>
            <li className="nav-item">
              <Link className="nav-link" to="/services">Services</Link>
            </li>
            <li className="nav-item">
              <Link className="nav-link" to="/booking">Book Slot</Link>
            </li>
            <li className="nav-item">
              <Link className="nav-link" to="/userbooking">Your Bookings</Link>
            </li>

            {/* Washer control link if logged in as washer */}
            {isWasher && (
              <li className="nav-item">
                <Link className="nav-link" to="/washer/dashboard">
                  Washer Control
                </Link>
              </li>
            )}
          </ul>

          <ul className="navbar-nav ms-auto">
            {!isLoggedIn ? (
              <>
                <li className="nav-item">
                  <Link className="btn btn-outline-light me-2" to="/login">
                    Login
                  </Link>
                </li>
                <li className="nav-item">
                  <Link className="btn btn-primary" to="/register">
                    Register
                  </Link>
                </li>
                <li className="nav-item">
                  <Link className="btn btn-primary" to="/washer/auth">
                    Become Washer
                  </Link>
                </li>
              </>
            ) : (
              <li className="nav-item">
                <button className="btn btn-danger" onClick={handleLogout}>
                  Logout
                </button>
              </li>
            )}
          </ul>
        </div>
      </div>
    </nav>
  );
};

export default Navbar;
