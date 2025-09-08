import React, { useState } from "react";

const Contact: React.FC = () => {
  const [category, setCategory] = useState("");
  const [content, setContent] = useState("");
  const [phone, setPhone] = useState("");
  const [email, setEmail] = useState("");
  const [submitted, setSubmitted] = useState(false);

  const handleSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();

    const formUrl =
      "https://docs.google.com/forms/d/e/1FAIpQLSftHVS-RclxAnRYFCUmXvQI9G8hZLuCJDjkYKSeqbb6AcN-fg/formResponse";

    const formData = new FormData();
    formData.append("entry.742925015", category); // お問い合わせの種類
    formData.append("entry.136528071", content); // お問い合わせの内容
    formData.append("entry.1547334836", phone); // 電話番号
    formData.append("entry.1619662809", email); // メールアドレス

    try {
      await fetch(formUrl, {
        method: "POST",
        body: formData,
        mode: "no-cors",
      });

      setSubmitted(true);
      setCategory("");
      setContent("");
      setPhone("");
      setEmail("");
    } catch {
      alert("送信に失敗しました。");
    }
  };

  return (
    <div className="container">
      <h1>お問い合わせ</h1>
      <p>ご質問・ご相談は以下のフォームよりご連絡ください。</p>
      <form onSubmit={handleSubmit}>
        {submitted && (
          <div className="alert alert-success" role="alert">
            お問い合わせを送信しました。
          </div>
        )}
        <div className="mb-3">
          <label className="form-label">
            お問い合わせの種類
          </label>
          <select
            className="form-select"
            value={category}
            onChange={(e) => setCategory(e.target.value)}
            required
          >
            <option value="">選択してください</option>
            <option value="お仕事の依頼">お仕事の依頼</option>
            <option value="予算・見積もりの相談">予算・見積もりの相談</option>
            <option value="施工に関する質問">施工に関する質問</option>
            <option value="その他">その他</option>
          </select>
        </div>
        <div className="mb-3">
          <label className="form-label">
            お問い合わせの内容
          </label>
          <textarea
            className="form-control"
            value={content}
            onChange={(e) => setContent(e.target.value)}
            required
            rows={5}
          />
        </div>
        <div className="mb-3">
          <label className="form-label">
            電話番号
          </label>
          <input
            className="form-control"
            type="text"
            value={phone}
            onChange={(e) => setPhone(e.target.value)}
            required
          />
        </div>
        <div className="mb-3">
          <label className="form-label">
            メールアドレス
          </label>
          <input
            className="form-control"
            type="email"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            required
          />
        </div>
        <div className="mt-3">
          <button type="submit" className="btn btn-primary">
            送信
          </button>
        </div>
      </form>
    </div>
  );
};

export default Contact;
