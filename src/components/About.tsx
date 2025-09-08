function About() {
  return (
    <div className="container my-5">
      <h2 className="text-center mb-4">会社概要</h2>
      <div className="row justify-content-center">
        <div className="col-md-8">
          <div className="card shadow-sm">
            <div className="card-body">
              <h4 className="card-title mb-4 text-primary">株式会社 早坂組</h4>
              <table className="table">
                <tbody>
                  <tr>
                    <th scope="row">所在地</th>
                    <td>〒000-0000 東京都〇〇区〇〇町1-2-3</td>
                  </tr>
                  <tr>
                    <th scope="row">電話番号</th>
                    <td>03-1234-5678</td>
                  </tr>
                  <tr>
                    <th scope="row">FAX番号</th>
                    <td>03-1234-5679</td>
                  </tr>
                  <tr>
                    <th scope="row">メールアドレス</th>
                    <td>info@hayasakagumi.co.jp</td>
                  </tr>
                  <tr>
                    <th scope="row">代表者</th>
                    <td>早坂 義昭</td>
                  </tr>
                  <tr>
                    <th scope="row">設立</th>
                    <td>2000年4月</td>
                  </tr>
                  <tr>
                    <th scope="row">事業内容</th>
                    <td>土木工事業、建築工事業</td>
                  </tr>
                </tbody>
              </table>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

export default About;
