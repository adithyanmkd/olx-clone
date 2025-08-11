import { Link } from "react-router-dom";
import { useState } from "react";

// import assets
import logo from "../../assets/icons/logo.svg";
import closeIcon from "../../assets/icons/close-icon.svg";
import hamburger from "../../assets/icons/hamburger.svg";
import searchIcon from "../../assets/icons/search-icon.svg";
import wishlistIcon from "../../assets/icons/wishlist-icon.svg";

// importing component
import MobileMenu from "./components/MobileMenu";

const Navbar = () => {
  const [isMenuOpen, setIsMenuOpen] = useState(false);

  return (
    <>
      <div>
        <div className="sticky flex items-center px-2 pt-2">
          <div className="flex size-10 items-center justify-center">
            {isMenuOpen ? (
              <img
                onClick={() => setIsMenuOpen(false)}
                src={closeIcon}
                alt="close icon"
              />
            ) : (
              <img
                onClick={() => setIsMenuOpen(true)}
                src={hamburger}
                alt="menu icon"
              />
            )}
          </div>
          <Link to={"/"} className="pl-2">
            <img className="w-12" src={logo} alt="olx logo" />
          </Link>
        </div>

        <MobileMenu isMenuOpen={isMenuOpen} />
      </div>
      {/* search bar and wishlist */}
      <div className="flex items-center justify-between gap-x-2 pr-2">
        <div className="w-full pl-4">
          <label
            className="flex h-10 space-x-4 rounded-sm border-2 px-4 py-2"
            htmlFor="searchInput"
          >
            <img src={searchIcon} alt="search icon" />
            <input
              id="searchInput"
              className="focus:outline-none"
              type="search"
              placeholder="Search"
            />
          </label>
        </div>
        <button className="flex size-12 items-center justify-center">
          <img className="w-6" src={wishlistIcon} alt="wishlist icon" />
        </button>
      </div>
    </>
  );
};

export default Navbar;
