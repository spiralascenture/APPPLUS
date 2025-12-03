import React from "react";

export default function TelaListaSaude() {
  const items = [1,2,3,4,5,6,7,8];

  return (
    <div className="container">
      <style>{`
        .container {
          font-family: Arial, sans-serif;
          background: #f4f1e6;
          min-height: 100vh;
          padding: 20px;
          display: flex;
          flex-direction: column;
        }
        .top-bar {
          display: flex;
          justify-content: space-between;
          align-items: center;
          margin-bottom: 20px;
        }
        .icon {
          width: 32px;
          height: 32px;
          background: #000;
          border-radius: 50%;
        }
        .icon.menu {
          border-radius: 0;
          width: 28px;
          height: 22px;
          background: repeating-linear-gradient(#000, #000 4px, transparent 4px, transparent 8px);
        }
        .search-box {
          display: flex;
          align-items: center;
          border: 1px solid #000;
          border-radius: 25px;
          padding: 8px 16px;
          background: #fff;
          margin-bottom: 20px;
        }
        .search-box input {
          flex: 1;
          border: none;
          outline: none;
        }
        .section-title {
          font-weight: bold;
          margin-bottom: 15px;
        }
        .card {
          display: flex;
          align-items: center;
          justify-content: space-between;
          background: #fff;
          border: 2px solid #000;
          border-radius: 15px;
          padding: 12px;
          margin: 10px 0;
        }
        .icon-placeholder {
          width: 40px;
          height: 40px;
          border: 2px solid #000;
          border-radius: 10px;
        }
        .arrow-btn {
          width: 30px;
          height: 30px;
          background: #000;
          border-radius: 50%;
        }
        .highlight {
          background: #8b94b2;
          height: 60px;
          border-radius: 12px;
          margin: 10px 0;
        }
        .bottom-bar {
          display: flex;
          justify-content: space-between;
          margin-top: auto;
        }
        .home, .arrow {
          width: 30px;
          height: 30px;
          background: #000;
        }
        @media (max-width: 600px) {
          .card { padding: 10px; }
          .icon-placeholder { width: 32px; height: 32px; }
        }
      `}</style>

      <header className="top-bar">
        <div className="icon user" />
        <div className="icon menu" />
      </header>

      <div className="search-box">
        <div className="icon" style={{width: '24px', height: '24px'}} />
        <input placeholder="PESQUISA" />
      </div>

      <div className="section-title">SAÚDE</div>

      {items.map((n, i) => (
        <>
          <div className="card" key={n}>
            <div className="icon-placeholder" />
            <div>
              <div>SAÚDE {n}</div>
              <small>LINK</small>
            </div>
            <div className="arrow-btn" />
          </div>

          {i === 2 || i === 6 ? <div className="highlight" /> : null}
        </>
      ))}

      <footer className="bottom-bar">
        <div className="home" />
        <div className="arrow" />
      </footer>
    </div>
  );
}
