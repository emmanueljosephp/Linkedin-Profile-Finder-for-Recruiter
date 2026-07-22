function Header({ darkMode, toggleDarkMode }) {
    return (
        <header className="header">

            <div className="header-content">

                {/* Empty space to balance the Dark Mode button */}
                <div className="header-spacer"></div>

                {/* Center Content */}
                <div className="header-center">
                    <h1>🔍 LinkedIn Profile Finder</h1>
                    <p>
                        Find relevant public LinkedIn profiles using smart search filters.
                    </p>
                </div>

                {/* Right Side */}
                <div className="header-right">
                    <button
                        className="theme-toggle"
                        onClick={toggleDarkMode}
                    >
                        {darkMode ? "☀️ Light" : "🌙 Dark"}
                    </button>
                </div>

            </div>

        </header>
    );
}

export default Header;