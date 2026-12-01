import Logo from "../../../assets/icons/logo.svg";
import "./mobile-disclaimer.scss";

const MobileDisclaimer = () => {
  return (

    <div className="mobile-disclaimer-root">
      <div className="logo-container">
        <div className="logo">
          <img src={Logo} alt="ProxyMock Logo" />
          <span>ProxyMock</span>
        </div>
      </div>

      <div className="content-container">
        <div className="content-inner-container">
          <p>
            <strong>ProxyMock</strong> is currently optimised for web access on desktops and tablets.
            Mobile versions are not yet supported but will be launching soon!
          </p>
        </div>
      </div>
    </div>
  );
};

export default MobileDisclaimer;