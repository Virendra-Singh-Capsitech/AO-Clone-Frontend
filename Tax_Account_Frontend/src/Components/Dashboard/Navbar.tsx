import { useState } from "react";
import { useNavigate } from "react-router-dom";
import { Input } from "@fluentui/react-components";
import {
  SearchRegular,
  AppsRegular,
  ChevronDownRegular,
} from "@fluentui/react-icons";

import { logoutUser } from "../../Services/SA100/AuthService";

interface NavbarProps {
  userName: string;
  onAppChange: (app: string) => void;
}

const Navbar = ({ userName, onAppChange }: NavbarProps) => {
  const navigate = useNavigate();

  const [showApps, setShowApps] = useState(false);
  const [showProfile, setShowProfile] = useState(false);
  const [searchValue, setSearchValue] = useState("");

  const initials = userName
    .split(" ")
    .filter(Boolean)
    .map((name) => name[0])
    .join("")
    .slice(0, 2)
    .toUpperCase();

  const handleLogout = () => {
    logoutUser();
    setShowProfile(false);
    navigate("/login");
  };

  return (
    <header className="navbar">
      <div className="navbar-brand">
        <span>Acting Office</span>
      </div>

      <div className="navbar-actions">
        <div className="navbar-search">
          <Input
            placeholder="Search..."
            value={searchValue}
            onChange={(event) => setSearchValue(event.target.value)}
            contentBefore={<SearchRegular />}
            appearance="outline"
            size="small"
          />
        </div>

        <div className="navbar-menu-wrapper">
          <button
            className="navbar-icon-button"
            onClick={() => {
              setShowApps(!showApps);
              setShowProfile(false);
            }}
            aria-label="Select application"
          >
            <AppsRegular />
          </button>

          {showApps && (
            <div className="navbar-dropdown apps-dropdown">
              {["Payroll", "Tax & Account", "Bookkeeping", "Audit"].map((app) => (
                <button
                  key={app}
                  onClick={() => {
                    onAppChange(app);
                    setShowApps(false);
                  }}
                >
                  {app}
                </button>
              ))}
            </div>
          )}
        </div>

        <div className="navbar-menu-wrapper">
          <button
            className="profile-button"
            onClick={() => {
              setShowProfile(!showProfile);
              setShowApps(false);
            }}
            aria-label="User Profile"
          >
            <span className="profile-initials">{initials}</span>
            <ChevronDownRegular className="profile-chevron" />
          </button>

          {showProfile && (
            <div className="navbar-dropdown profile-dropdown">
              <p className="profile-name">{userName}</p>
              <p className="profile-role">Acting Office User</p>

              <button onClick={handleLogout}>
                Logout
              </button>
            </div>
          )}
        </div>
      </div>
    </header>
  );
};

export default Navbar;