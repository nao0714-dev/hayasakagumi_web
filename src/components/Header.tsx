import { Link } from "react-router-dom";
import "../App.css";

function Header() {
  return (
    <nav className="navbar navbar-expand-lg bg-light fixed-top">
      <div className="container-fluid">
        {/* 左側にタイトル */}
        <span className="navbar-brand mb-0 h1 navbar-brand-custom">
          株式会社 早坂組
        </span>

        {/* 折りたたみボタン */}
        <button
          className="navbar-toggler"
          type="button"
          data-bs-toggle="collapse"
          data-bs-target="#navbarNav"
          aria-controls="navbarNav"
          aria-expanded="false"
          aria-label="Toggle navigation"
        >
          <span className="navbar-toggler-icon"></span>
        </button>

        {/* 右側のナビリンク */}
        <div
          className="collapse navbar-collapse justify-content-end"
          id="navbarNav"
        >
          <ul className="navbar-nav">
            <li className="nav-item">
              <Link className="nav-link" to="/">
                ホーム
              </Link>
            </li>
            <li className="nav-item">
              <Link className="nav-link" to="/about">
                会社概要
              </Link>
            </li>
            <li className="nav-item">
              <Link className="nav-link" to="/services">
                施工事例
              </Link>
            </li>
            <li className="nav-item">
              <Link className="nav-link" to="/contact">
                お問い合わせ
              </Link>
            </li>
          </ul>
        </div>
      </div>
    </nav>
  );
}

export default Header;
