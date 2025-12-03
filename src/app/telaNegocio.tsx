import React from "react";

export default function TelaNegocio() {
  return (
    <div className="container">
      <style>{`
        .container {
          font-family: Arial, sans-serif;
          background: #f4f1e6;
          min-height: 100vh;
          padding: 20px;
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
        .form-box {
          background: #cc6d5a;
          padding: 20px;
          border-radius: 20px;
        }
        .input-row, textarea {
          width: 100%;
          background: #d6846f;
          border: none;
          padding: 12px;
          border-radius: 10px;
          margin: 8px 0;
          color: #fff;
          font-size: 14px;
        }
        textarea {
          height: 100px;
          resize: none;
        }
        .select-row {
          display: flex;
          align-items: center;
          background: #d6846f;
          padding: 12px;
          border-radius: 10px;
          margin: 8px 0;
          color: #fff;
        }
        .select-row .menu-icon {
          width: 22px;
          height: 16px;
          margin-left: auto;
          background: repeating-linear-gradient(#fff, #fff 4px, transparent 4px, transparent 8px);
        }
        .switch-group {
          margin-top: 20px;
          font-size: 12px;
        }
        .switch-item {
          display: flex;
          align-items: center;
          margin: 10px 0;
        }
        .switch-item input {
          margin-right: 10px;
        }
        .footer-bar {
          margin-top: 20px;
          display: flex;
          justify-content: space-between;
        }
        .circle-btn {
          width: 40px;
          height: 40px;
          background: #000;
          border-radius: 50%;
        }
      `}</style>

      <header className="top-bar">
        <div className="icon user" />
        <div className="icon menu" />
      </header>

      <div className="form-box">
        <input className="input-row" placeholder="NOME DO NEGÓCIO" />
        <textarea placeholder="SOBRE"></textarea>

        <div className="select-row">CATEGORIA <div className="menu-icon" /></div>
        <div className="select-row">IDENTIDADE DE GÊNERO <div className="menu-icon" /></div>
        <div className="select-row">ORIENTAÇÃO AFETIVO-SEXUAL <div className="menu-icon" /></div>
        <div className="select-row">RAÇA/ETNIA <div className="menu-icon" /></div>

        <input className="input-row" placeholder="CONTATO" />
        <input className="input-row" placeholder="EMAIL" />
        <input className="input-row" placeholder="TELEFONE" />
        <input className="input-row" placeholder="ENDEREÇO" />
        <input className="input-row" placeholder="SITE" />
        <input className="input-row" placeholder="INSTAGRAM" />
        <input className="input-row" placeholder="TIKTOK" />
        <input className="input-row" placeholder="YOUTUBE" />
        <input className="input-row" placeholder="FACEBOOK" />
        <input className="input-row" placeholder="LINKEDIN" />

        <div className="select-row">FORMAS DE PAGAMENTO <div className="menu-icon" /></div>
        <div className="select-row">TROCA DE SERVIÇO <div className="menu-icon" /></div>

        <div className="switch-group">
          <div className="switch-item">
            <input type="checkbox" /> CONCORDO COM O TERMO DE AUTORIZAÇÃO DA DIVULGAÇÃO
          </div>
          <div className="switch-item">
            <input type="checkbox" /> TERMO DE RECEBIMENTO DE E-MAIL
          </div>
        </div>
      </div>

      <div className="footer-bar">
        <div className="circle-btn" />
        <div className="circle-btn" />
      </div>
    </div>
  );
}
