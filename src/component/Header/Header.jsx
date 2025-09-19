
// import Netflixlogo from "../../asset/Image/download.png";
import SearchIcon from "@mui/icons-material/Search";
import NotificationsNoneIcon from "@mui/icons-material/NotificationsNone";
import AccountBoxIcon from "@mui/icons-material/AccountBox";
import ArrowDropDownIcon from "@mui/icons-material/ArrowDropDown";
import Netflixlogo from "../../asset/Image/Netflix Logo.png"
import "./Header.css";
const Header = () => {
  return (
    <div className="header-outer-container">
      <div className="header-container">
        <div className="logo">
           <img src={Netflixlogo} alt="Netflix Logo" width="100%"/>
           </div>
        <div className="nav-menu">
          <ul className="nav-menu-links">
            <li>Home</li>
            <li>TV Shows</li>
            <li>Movies</li>
            <li>Latest</li>
            <li>My List</li>
            <li>Browse by Languages</li>
          </ul>
        </div>
        <div className="header-right">
          <ul>
            <li>
              <SearchIcon />
            </li>
            <li>
              <NotificationsNoneIcon />
            </li>
            <li><AccountBoxIcon/></li>
            <li><ArrowDropDownIcon/></li>
          </ul>
        </div>
      </div>
    </div>
  );
};

export default Header;
