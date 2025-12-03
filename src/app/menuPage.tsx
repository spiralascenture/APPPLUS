import React from "react";

export default function MenuPage(): JSX.Element {
  return (
    <>
      <style>{`
        body {
          margin: 0;
          padding: 0;
          background: #ece8d9;
          font-family: Arial, sans-serif;
        }

        .page {
          padding: 20px;
        }

        .top-bar {
          display: flex;
          justify-content: space-between;
          align-items: center;
          margin-bottom: 15px;
        }

        .search-box {
          display: flex;
          align-items: center;
          background: white;
          border-radius: 25px;
          padding: 6px 12px;
          width: 70%;
          border: 2px solid #000;
        }

        .search-box input {
          border: none;
          outline: none;
          width: 100%;
          font-size: 14px;
        }

        .grid {
          display: grid;
          grid-template-columns: repeat(2, 1fr);
          gap: 14px;
        }

        .card {
          background: #ddd;
          border-radius: 12px;
          height: 120px;
          display: flex;
          flex-direction: column;
          justify-content: center;
          align-items: center;
          text-align: center;
          padding: 10px;
          font-weight: bold;
        }

        .yellow { background: #f4db52; }
        .red { background: #cf5f46; color: white; }
        .blue { background: #41a6d9; color: white; }
        .green { background: #8bb3aa; }
        .purple { background: #9fa7df; color: white; }
        .brown { background: #9e7d73; color: white; }
        .gray { background: #d7dbe4; }
        .lightyellow { background: #ffe98b; }

        .footer {
          position: fixed;
          bottom: 0;
          width: 100%;
          display: flex;
          justify-content: space-between;
          padding: 10px 20px;
        }
      `}</style>

      <div className="page">
        <div className="top-bar">
          <div>👤</div>
          <div className="search-box">
            <span>🔍</span>
            <input type="text" placeholder="PESQUISA" />
          </div>
          <div>☰</div>
        </div>

        <h3>MENU</h3>

        <div className="grid">
          <div className="card yellow">MAPA</div>
          <div className="card red">DESTAQUE</div>
          <div className="card green">CATÁLOGO DE SERVIÇOS</div>
          <div className="card blue">HISTÓRICO</div>
          <div className="card purple">DIVULGUE SEU SERVIÇO</div>
          <div className="card red">ASSINATURA PREMIUM</div>
          <div className="card yellow">COMUNIDADE PELO MUNDO</div>
          <div className="card brown">FAVORITOS</div>
        </div>

        <br /><br />

        <div className="grid">
          <div className="card lightyellow">CALENDÁRIO</div>
          <div className="card gray">MURAL</div>
          <div className="card gray">CUPONS</div>
          <div className="card gray">CRIPTOQUEER</div>
          <div className="card gray">MENTORIA</div>
        </div>
      </div>

      <div className="footer">
        <div>🏠</div>
        <div>➡️</div>
      </div>
    </>
  );
}
