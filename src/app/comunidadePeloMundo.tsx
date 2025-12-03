import React from "react";

export default function ComunidadePeloMundo(): JSX.Element {
  return (
    <>
      <style>{`
        body {
          margin: 0;
          padding: 0;
          font-family: Arial, sans-serif;
          background: #e5e1d1;
        }

        .page-container {
          min-height: 100vh;
          display: flex;
          justify-content: center;
          padding: 20px;
        }

        .form-box {
          width: 100%;
          max-width: 420px;
          background: #8bb3aa;
          padding: 20px;
          border-radius: 18px;
          box-shadow: 0 4px 10px rgba(0, 0, 0, 0.15);
        }

        .title {
          font-size: 18px;
          font-weight: bold;
          margin-bottom: 16px;
          color: #000;
        }

        .form {
          display: flex;
          flex-direction: column;
          gap: 12px;
        }

        .input,
        .textarea,
        select.input {
          width: 100%;
          background: #a8c7c1;
          border: none;
          border-radius: 6px;
          padding: 10px;
          font-size: 14px;
          color: #000;
          outline: none;
          box-sizing: border-box;
        }

        .textarea {
          resize: vertical;
        }

        .checkbox-row {
          display: flex;
          align-items: center;
          gap: 8px;
          font-size: 13px;
          color: #000;
        }

        .checkbox-row input[type="checkbox"] {
          width: 18px;
          height: 18px;
        }

        @media (max-width: 480px) {
          .form-box { padding: 16px; }
          .title { font-size: 16px; }
        }
      `}</style>

      <div className="page-container">
        <div className="form-box">
          <h1 className="title">COMUNIDADE PELO MUNDO</h1>

          <form className="form">
            <input className="input" placeholder="NOME" />
            <textarea className="textarea" placeholder="SOBRE" rows={4}></textarea>

            <input className="input" placeholder="CONTATO" />
            <input className="input" placeholder="EMAIL" />
            <input className="input" placeholder="TELEFONE" />
            <input className="input" placeholder="ENDEREÇO" />

            <select className="input">
              <option value="">CATEGORIA</option>
              <option>Categoria 1</option>
              <option>Categoria 2</option>
            </select>

            <input className="input" placeholder="SITE" />
            <input className="input" placeholder="INSTAGRAM" />
            <input className="input" placeholder="TIKTOK" />
            <input className="input" placeholder="YOUTUBE" />
            <input className="input" placeholder="FACEBOOK" />
            <input className="input" placeholder="LINKEDIN" />

            <label className="checkbox-row">
              <input type="checkbox" />
              <span>CONCORDO COM O TERMO DE AUTORIZAÇÃO DA DIVULGAÇÃO</span>
            </label>

            <label className="checkbox-row">
              <input type="checkbox" />
              <span>TERMO DE RECEBIMENTO DE E-MAIL</span>
            </label>
          </form>
        </div>
      </div>
    </>
  );
}
