import "../assets/scss/style.scss";
import { useState } from "react";
import { IoNotifications } from "react-icons/io5";
import { RxHamburgerMenu } from "react-icons/rx";
import profile from "/src/assets/images/profile.png";
import Sidebar from "./Sidebar";
import { Link } from "react-router-dom";

const Navbar = () => {
  const [showSidebar, setShowSidebar] = useState(false);
  const toggleSidebar = () => setShowSidebar(!showSidebar);
  const [showProfileDropdown,setShowProfileDropdown] = useState(false);

  const handleProfile =()=>{
    if(showProfileDropdown)
    {
      setShowProfileDropdown(false);
    }else{
      setShowProfileDropdown(true);
    }
  }
  return (
    <div>
      <nav className="mb-md-4 mb-3 py-3 navbar-container position-fixed">
        <div className="row mx-0">
          <div className="col-8 my-auto left">
            <div className="d-md-none d-hidden icon" onClick={toggleSidebar}>
              <span>
                <RxHamburgerMenu />
              </span>
            </div>
            <div className="d-md-block d-none">
              <input
                type="text"
                className="form-control p-2 rounded-3 cu-input"
                placeholder="Search here..."
                color="white"
              />
            </div>
          </div>
          <div className="col-4 d-flex justify-content-md-center justify-content-end right">
            <div className="mx-3">
              <IoNotifications size="1.5rem" className="my-2" />
            </div>
            <div>
              <img
                src={profile}
                onClick={handleProfile}
              ></img>
              {/* Dropdown Menu */}
              {showProfileDropdown && (
                <div
                  className="position-absolute end-0 mt-2 p-2 shadow rounded"
                  style={{
                    width: "180px",
                    zIndex: 1000,
                    backgroundColor: "#202033ff",
                    color:"white"
                  }}
                >
                  <h6>Welcome</h6>
                  <hr />
                  <Link
                    to="/login"
                    className="dropdown-item d-block py-0 px-3 text-decoration-none"
                  >
                    Login
                  </Link>
                  <Link
                    to="/signin"
                    className="dropdown-item d-block py-2 px-3 text-decoration-none"
                  >
                    Sign Up
                  </Link>
                </div>
              )}
            </div>
          </div>
        </div>
        {/* Active sidebar in mobile view */}
        <nav
          className={`d-block d-md-none position-fixed w-75 sidebar-slide ${
            showSidebar ? "active" : ""
          }`}
        >
          <Sidebar />
        </nav>
      </nav>
    </div>
  );
};

export default Navbar;
