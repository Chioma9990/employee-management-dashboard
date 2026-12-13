import { Search, Bell, ChevronDown } from 'lucide-react';

function Header() {
  return (
    <header className="header">

      {/* Search Section */}
      <div className="header-search">
        <Search size={19} />

        <input
          type="text"
          placeholder="Search employees..."
        />
      </div>

      {/* Admin Section */}
      <div className="header-right">

        <button className="notification-btn">
          <Bell size={21} />
          <span className="notification-dot"></span>
        </button>

        <div className="admin-profile">

          <div className="admin-avatar">
            A
          </div>

          <div className="admin-info">
            <h4>Stephanie</h4>
            <span>Administrator</span>
          </div>

          <ChevronDown size={17} />

        </div>

      </div>

    </header>
  );
}

export default Header;