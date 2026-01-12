import "./Header.css";

function Header() {
  return (
    <>
      <header>
        <div className="topHeader">
          <div className="topHeaderPart1">
            <p className="part1Text">
              <span className="invidiuals">Անհատներ</span>
            </p>
            <p className="part1Text">Բիզնես</p>
          </div>
          <div className="topHeaderPart2">
            <div className="iconAndText">
              <i class="fa-solid fa-phone icon"></i>
              <p className="phoneNumber">444 | 011 444 444</p>
            </div>
            <div className="iconAndText">
              <i class="fa-solid fa-question"></i>
              <p className="phoneNumber">Օգնություն</p>
            </div>
            <div className="iconAndText">
              <p className="phoneNumber">Մուտք</p>
              <i class="fa-solid fa-angle-down icon"></i>
            </div>
            <div className="iconAndText">
              <i class="fa-solid fa-globe icon"></i>
              <p className="phoneNumber">Մուտք</p>
              <i class="fa-solid fa-angle-down icon"></i>
            </div>
          </div>
        </div>
        <div className="bottomHeader">
        <div className="bottom-part1">
          <div className="logoDiv">
            <img className="logo" src="public/logo.svg" alt="logo" />
          </div>
          <div className="bottom-part1-textes">
            <div className="forHome">
              <a href="#" className="forHomeTextes">
                Տան համար
              </a>
              <i className="fa-solid fa-angle-down angleicon"></i>
            </div>
            <div className="mobileConnection">
              <a href="#" className="mobileConnectionTextes">
                Շարժական կապ
              </a>
              <i className="fa-solid fa-angle-down angleicon"></i>
            </div>
            <div className="roaming">
              <a href="#" className="roumingTextes">
                Ռոումինգ
              </a>
            </div>
            <div className="div5G">
              <a href="#" className="text5G">
                5G ցանց <span className="smallGreen">Նոր</span>
              </a>
            </div>
            <div className="uplay">
              <a href="#" className="text5G">
                Uplay <span className="smallGreen">Նոր</span>
              </a>
            </div>
          </div>
        </div>
        <div className="bottom-part2">
          <i className="fa-solid fa-magnifying-glass"></i>
          <div className="onlineShopping">
            <i className="fa-solid fa-cart-shopping"></i>
            <p className="onlineTextes">Առցանց խանութ</p>
          </div>
          <div className="pay">
            <i className="fa-solid fa-wallet"></i>
            <p className="payText">Վճարել</p>
          </div>
        </div>
      </div>
      </header>
    </>
  );
}

export default Header;
