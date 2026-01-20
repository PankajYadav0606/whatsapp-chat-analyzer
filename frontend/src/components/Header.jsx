import logo from "../assets/images.png";

function Header() {
  return (
    <header className="header">
      <div className="header-left">
        <img src={logo} alt="App Logo" className="logo" />
        <span className="title">WhatsApp Chat Analyzer</span>
      </div>
    </header>
  );
}

export default Header;
