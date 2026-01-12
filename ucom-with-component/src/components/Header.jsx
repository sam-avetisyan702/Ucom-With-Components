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
      </header>
    </>
  );
}

export default Header;
