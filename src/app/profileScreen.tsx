import React from "react";

export default function ProfileScreen() {
  return (
    <div className="container">
      <style>{`
        .container {
          font-family: Arial, sans-serif;
          background: #f4f1e6;
          min-height: 100vh;
          display: flex;
          flex-direction: column;
          justify-content: space-between;
          padding: 20px;
        }
        .top-bar, .bottom-bar {
          display: flex;
          justify-content: space-between;
          align-items: center;
        }
        .icon {
          width: 32px;
          height: 32px;
          background-color: #000;
          border-radius: 50%;
        }
        .icon.menu {
          border-radius: 0;
          width: 28px;
          height: 22px;
          background: repeating-linear-gradient(
            #000,
            #000 4px,
            transparent 4px,
            transparent 8px
          );
        }
        .form {
          display: flex;
          flex-direction: column;
          gap: 15px;
          margin-top: 40px;
        }
        .input-row {
          display: flex;
          align-items: center;
          padding: 12px;
          border-radius: 25px;
          color: white;
        }
        .input-row input {
          flex: 1;
          border: none;
          background: transparent;
          color: white;
          font-size: 14px;
          margin-left: 10px;
          outline: none;
        }
        .name { background: #c85c43; }
        .email { background: #8b94b2; }
        .gender { background: #07a0c3; }
        .phone { background: #8aa0e3; }
        .cep { background: #754545; }
        .switch-row {
          display: flex;
          flex-direction: column;
          gap: 10px;
          font-size: 12px;
        }
        .save-btn {
          background: #8ab6ac;
          border: none;
          padding: 15px;
          border-radius: 25px;
          font-weight: bold;
          cursor: pointer;
        }
        .bottom-bar .home, .bottom-bar .arrow {
          width: 30px;
          height: 30px;
          background: #000;
        }
      `}</style>

      <header className="top-bar">
        <div className="icon user" />
        <div className="icon menu" />
      </header>

      <form className="form">
        <div className="input-row name">
          <span className="icon" />
          <input placeholder="NOME COMPLETO" />
        </div>
        <div className="input-row email">
          <span className="icon" />
          <input placeholder="EMAIL" />
        </div>
        <div className="input-row gender">
          <span className="icon" />
          <input placeholder="PRONOME DE GÊNERO" />
          <span className="icon menu" />
        </div>
        <div className="input-row phone">
          <span className="icon" />
          <input placeholder="TELEFONE" />
        </div>
        <div className="input-row cep">
          <span className="icon" />
          <input placeholder="CEP" />
        </div>
        <div className="switch-row">
          <label><input type="checkbox" /> CONCORDO COM O TERMO DE PRIVACIDADE</label>
          <label><input type="checkbox" /> RECEBER NOTIFICAÇÕES DA PLUS+</label>
        </div>
        <button className="save-btn">SALVAR</button>
      </form>

      <footer className="bottom-bar">
        <div className="icon home" />
        <div className="icon arrow" />
      </footer>
    </div>
  );
}