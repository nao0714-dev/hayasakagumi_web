import Hero from "./Hero";
import "bootstrap/dist/css/bootstrap.min.css";

function Home() {
  return (
    <div>
      <Hero />
      <div className="container">
        <p>
          早坂組は地域密着型の土木工事会社です。安心・安全・迅速な施工を提供しています。
        </p>
        <div className="row">
          <div className="col-md-4 mb-4">
            <div className="card h-100 text-center">
              <div className="card-body">
                <h5 className="card-title">施工実績</h5>
                <p className="card-text">過去の施工事例を紹介します。</p>
              </div>
            </div>
          </div>
          <div className="col-md-4 mb-4">
            <div className="card h-100 text-center">
              <div className="card-body">
                <h5 className="card-title">会社理念</h5>
                <p className="card-text">地域社会に貢献する会社を目指します。</p>
              </div>
            </div>
          </div>
          <div className="col-md-4 mb-4">
            <div className="card h-100 text-center">
              <div className="card-body">
                <h5 className="card-title">お問い合わせ</h5>
                <p className="card-text">お気軽にご相談ください。</p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

export default Home;
