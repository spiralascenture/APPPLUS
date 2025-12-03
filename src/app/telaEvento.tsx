import React from "react";

export default function TelaEvento() {
  return (
    <div className="container">
      <header className="header">
        <div className="profile"></div>
        <h1 className="title">EVENTO</h1>

        <div className="menu">
          <div className="menu-line"></div>
          <div className="menu-line"></div>
          <div className="menu-line"></div>
        </div>
      </header>

      {/* Form Container */}
      <div className="form-box">
        <input className="input" placeholder="NOME" />
        <textarea className="textarea" placeholder="SOBRE" />

        {[
          "CONTATO",
          "EMAIL",
          "TELEFONE",
          "ENDEREÇO",
          "CATEGORIA",
          "CALENDÁRIO",
          "EXISTE A QUANTO TEMPO?",
          "SITE",
          "INSTAGRAM",
          "TIKTOK",
          "YOUTUBE",
          "FACEBOOK",
          "LINKEDIN",
        ].map((item) => (
          <div key={item} className="relative-box">
            <input className="input" placeholder={item} />

            {item === "CATEGORIA" && (
              <div className="icon-menu">
                <div className="icon-bar"></div>
                <div className="icon-bar"></div>
              </div>
            )}
          </div>
        ))}

        {/* Switches */}
        <div className="switch-group">
          <label className="switch-line">
            <div className="switch">
              <div className="switch-ball"></div>
            </div>
            <span>CONCORDO COM O TERMO DE AUTORIZAÇÃO DA DIVULGAÇÃO</span>
          </label>

          <label className="switch-line">
            <div className="switch">
              <div className="switch-ball"></div>
            </div>
            <span>TERMO DE RECEBIMENTO DE E-MAIL</span>
          </label>
        </div>
      </div>

      {/* Footer */}
      <footer className="footer">
        <div className="square-icon"></div>
        <div className="bar"></div>
        <div className="circle-icon">
          <span className="arrow">→</span>
        </div>
      </footer>

      <style>{`
        .container {
          min-height: 100vh;
          background: #e8e4d8;
          display: flex;
          flex-direction: column;
          align-items: center;
          padding: 16px;
          font-family: Arial, sans-serif;
        }

        /* Header */
        .header {
          width: 100%;
          display: flex;
          justify-content: space-between;
          align-items: center;
          margin-bottom: 16px;
        }

        .profile {
          width: 40px;
          height: 40px;
          border-radius: 50%;
          border: 2px solid black;
        }

        .title {
          font-size: 20px;
          font-weight: bold;
        }

        .menu {
          display: flex;
          flex-direction: column;
          gap: 4px;
          cursor: pointer;
        }

        .menu-line {
          width: 28px;
          height: 4px;
          background: black;
          border-radius: 4px;
        }

        /* Form Box */
        .form-box {
          width: 100%;
          max-width: 480px;
          background: #9fb2d8;
          padding: 16px;
          border-radius: 16px;
          box-shadow: 0 2px 6px rgba(0,0,0,0.15);
          display: flex;
          flex-direction: column;
          gap: 12px;
        }

        .input {
          width: 100%;
          padding: 12px;
          border-radius: 8px;
          background: #b9c9ea;
          outline: none;
          border: none;
        }

        .textarea {
          width: 100%;
          height: 120px;
          padding: 12px;
          border-radius: 8px;
          background: #b9c9ea;
          outline: none;
          border: none;
        }

        .relative-box {
          position: relative;
        }

        .icon-menu {
          position: absolute;
          right: 12px;
          top: 50%;
          transform: translateY(-50%);
          cursor: pointer;
        }

        .icon-bar {
          width: 20px;
          height: 3px;
          background: black;
          margin-bottom: 3px;
        }

        /* Switch group */
        .switch-group {
          display: flex;
          flex-direction: column;
          gap: 8px;
          font-size: 12px;
        }

        .switch-line {
          display: flex;
          align-items: center;
          gap: 8px;
        }

        .switch {
          width: 40px;
          height: 20px;
          background: #4caf50;
          border-radius: 20px;
          padding: 2px;
          display: flex;
          align-items: center;
        }

        .switch-ball {
          width: 16px;
          height: 16px;
          background: white;
          border-radius: 50%;
        }

        /* Footer */
        .footer {
          width: 100%;
          max-width: 480px;
          display: flex;
          justify-content: space-between;
          align-items: center;
          margin-top: 24px;
          padding: 0 8px;
        }

        .square-icon {
          width: 28px;
          height: 28px;
          border: 2px solid black;
          border-radius: 4px;
        }

        .bar {
          width: 110px;
          height: 8px;
          background: black;
          border-radius: 8px;
        }

        .circle-icon {
          width: 42px;
          height: 42px;
          border-radius: 50%;
          border: 2px solid black;
          display: flex;
          align-items: center;
          justify-content: center;
        }

        .arrow {
          font-size: 22px;
        }

        /* Responsivo */
        @media (min-width: 768px) {
          .form-box {
            padding: 24px;
          }
        }

      `}</style>
    </div>
  );
}
