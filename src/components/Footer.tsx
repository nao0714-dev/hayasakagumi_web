import "../App.css";

function Footer() {
  return (
    <footer className="bg-light mt-auto w-100 py-4">
      <div className="container d-flex justify-content-between align-items-center">
        <h4 className="fw-bold mb-0">株式会社 早坂組</h4>
        <div className="text-end">
          <p className="mb-1">TEL: 03-1234-5678</p>
          <p className="mb-1">FAX: 03-9876-5432</p>
          <p className="mb-1">
            メール:{" "}
            <a
              href="mailto:info@hayasakagumi.jp"
              className="text-decoration-none"
            >
              info@hayasakagumi.jp
            </a>
          </p>
          <p className="mb-0">住所: 東京都豊島区池袋1-2-3</p>
        </div>
      </div>
      <div className="text-center mt-3 text-body-secondary">
        © 2025 株式会社 早坂組
      </div>
    </footer>
  );
}

export default Footer;
