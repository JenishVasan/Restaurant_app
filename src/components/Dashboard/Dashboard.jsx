import { useEffect, useState } from "react";
import "./Dashboard.css";
import MenuList from "../MenuList/MenuList";
import Order from "../Order/Order";
import Profile from "../Profile/Profile";
import { useDispatch, useSelector } from "react-redux";
import { getFood } from "../../redux/Slice/foodSlice";
import { useNavigate } from "react-router";
import { logout, getMe } from "../../redux/Slice/authSlice";
import toast from 'react-hot-toast';

const NAV_ITEMS = [
  { label: "Dashboard", active: true },
  { label: "Menu List", active: false },
  { label: "Order", active: false },
  { label: "Profile", active: false },
];

function Dashboard() {
  const dispatch = useDispatch();
  const { users } = useSelector((state) => state.auth);
  const navigate = useNavigate();

  useEffect(() => {
    if (!users) {
      navigate("/login");
    }
  }, [users, navigate]);

  useEffect(() => {
    if (users) {
      dispatch(getMe());
      dispatch(getFood());
    }
  }, []);

  const [activeTab, setActiveTab] = useState("Dashboard");

  const handleLogout = () => {
    dispatch(logout());
    toast.success("Successfully logged out! 👋");
  };

  return (
    <div className="app-layout">
      <nav className="top-navbar">
        <div className="nav-container">
          <div className="nav-left">
            <div className="brand-logo">
              <span className="brand-emoji">🍽️</span>
              <h1 className="brand-name">Zomato<span className="brand-dot">.</span></h1>
            </div>
            <div className="location-selector">
              <span className="pin-icon">📍</span>
              <div className="location-text">
                <span className="loc-label">Delivering to</span>
                <span className="loc-value">Surat, Gujarat ▾</span>
              </div>
            </div>
          </div>

          <div className="nav-center">
            <div className="search-bar">
              <input type="text" placeholder="Search for restaurants, cuisines, dishes..." />
              <div className="search-shortcut">⌘K</div>
            </div>
          </div>

          <div className="nav-right">
            <button className="icon-btn">
              <span>🔔</span>
              <div className="notif-badge"></div>
            </button>
            <button className="icon-btn">
              <span>🛒</span>
              <div className="cart-badge">2</div>
            </button>

            <div className="user-dropdown">
              <div className="user-avatar">
                {users?.data?.image
                  ? <img
                    src={users.data.image.startsWith('data:') ? users.data.image : `https://zomato-clone-api-5e4m.onrender.com${users.data.image}`}
                    alt="Profile"
                    onError={(e) => { e.target.style.display = 'none'; e.target.nextSibling.style.display = 'flex'; }}
                  />
                  : null}
                <span style={{ display: users?.data?.image ? 'none' : 'flex' }}>😊</span>
              </div>
              <div className="user-info">
                <span className="user-name">{users?.data?.name || 'Partner'}</span>
              </div>
              <button className="logout-btn" onClick={handleLogout} title="Log Out">
                Logout
              </button>
            </div>
          </div>
        </div>
      </nav>

      <div className="tab-navigation-wrapper">
        <div className="nav-container">
          <div className="tab-navigation">
            {NAV_ITEMS.map((item, i) => (
              <button
                key={i}
                className={`tab-btn ${activeTab === item.label ? 'active' : ''}`}
                onClick={() => setActiveTab(item.label)}
              >
                {item.label}
              </button>
            ))}
          </div>
        </div>
      </div>

      <main className="main-content">
        <div className="nav-container">
          {activeTab === "Dashboard" && (
            <div className="dashboard-view animate-fade-in">

              <div className="bento-hero">
                <div className="bento-card hero-welcome">
                  <div className="hero-content">
                    <span className="hero-badge">Zomato Pro Partner 👑</span>
                    <h2>Welcome back, <br /><span>{users?.data?.name?.split(' ')[0] || 'Partner'}</span></h2>
                    <p>Your restaurant is performing in the top 10% this week. Keep up the great work!</p>
                    <div className="hero-actions">
                      <button className="btn-primary">View Reports</button>
                      <button className="btn-outline">Manage Menu</button>
                    </div>
                  </div>
                  <div className="hero-visual">
                    <div className="floating-plate">🥗</div>
                  </div>
                </div>

                <div className="bento-card stat-card revenue-card">
                  <div className="stat-header">
                    <span className="stat-icon">💰</span>
                    <span className="stat-trend positive">+14.5%</span>
                  </div>
                  <div className="stat-body">
                    <h3>₹1,24,500</h3>
                    <p>Total Revenue (This Week)</p>
                  </div>
                </div>

                <div className="bento-card stat-card orders-card">
                  <div className="stat-header">
                    <span className="stat-icon">📦</span>
                    <span className="stat-trend positive">+5.2%</span>
                  </div>
                  <div className="stat-body">
                    <h3>842</h3>
                    <p>Total Orders (This Week)</p>
                  </div>
                </div>
              </div>

              <div className="dashboard-section">
                <div className="section-header">
                  <h3>Live Orders Overview</h3>
                  <button className="btn-text">View All →</button>
                </div>

                <div className="bento-grid-3">
                  <div className="bento-card order-overview-card preparing">
                    <div className="overview-icon">🍳</div>
                    <div className="overview-info">
                      <span className="overview-count">12</span>
                      <span className="overview-label">Preparing</span>
                    </div>
                  </div>
                  <div className="bento-card order-overview-card ready">
                    <div className="overview-icon">🛍️</div>
                    <div className="overview-info">
                      <span className="overview-count">4</span>
                      <span className="overview-label">Ready for Pickup</span>
                    </div>
                  </div>
                  <div className="bento-card order-overview-card delivered">
                    <div className="overview-icon">✅</div>
                    <div className="overview-info">
                      <span className="overview-count">128</span>
                      <span className="overview-label">Delivered Today</span>
                    </div>
                  </div>
                </div>
              </div>

            </div>
          )}

          {activeTab === "Menu List" && <div className="animate-fade-in"><MenuList /></div>}
          {activeTab === "Order" && <div className="animate-fade-in"><Order /></div>}
          {activeTab === "Profile" && <div className="animate-fade-in"><Profile /></div>}
        </div>
      </main>
    </div>
  );
}

export default Dashboard;
