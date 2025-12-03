import React from "react";

export default function TelaConfiguracoes() {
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
          text-align: center;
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

        .gear-icon {
          width: 120px;
          height: 120px;
          background: #754545;
          border-radius: 20px;
          margin: 40px auto 10px;
          clip-path: polygon(50% 0%, 61% 19%, 82% 19%, 100% 50%, 82% 81%, 61% 81%, 50% 100%, 39% 81%, 18% 81%, 0% 50%, 18% 19%, 39% 19%);
        }

        .title {
          margin-bottom: 40px;
          font-weight: bold;
          color: #754545;
        }

        .menu-btn {
          display: flex;
          align-items: center;
          padding: 12px;
          border-radius: 25px;
          color: white;
          margin: 10px auto;
          width: 70%;
          font-weight: bold;
        }

        .menu-btn .icon-placeholder {
          width: 28px;
          height: 28px;
          background: rgba(255,255,255,0.6);
          border-radius: 50%;
          margin-right: 10px;
        }

        .atualizar { background: #c85c43; }
        .alterar { background: #d96a4e; }
        .excluir { background: #8b94b2; }
        .logout { background: #07a0c3; }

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

      <div className="gear-icon"></div>
      <div className="title">CONFIGURAÇÕES</div>

      <div className="menu-btn atualizar">
        <div className="icon-placeholder" /> ATUALIZAR CADASTRO
      </div>

      <div className="menu-btn alterar">
        <div className="icon-placeholder" /> ALTERAR SENHA
      </div>

      <div className="menu-btn excluir">
        <div className="icon-placeholder" /> EXCLUIR CONTA
      </div>

      <div className="menu-btn logout">
        <div className="icon-placeholder" /> LOGOUT
      </div>

      <footer className="bottom-bar">
        <div className="icon home" />
        <div className="icon arrow" />
      </footer>
    </div>
  );
}
