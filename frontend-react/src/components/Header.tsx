import React from "react";

interface HeaderProps {
  titulo: string;
  subtitulo: string;
  nomeUsuario: string;
  isLogado: boolean;
  isAdmin: boolean;
  onAlternarSessao: () => void;
}

const Header: React.FC<HeaderProps> = ({
  titulo,
  subtitulo,
  nomeUsuario,
  isLogado,
  isAdmin,
  onAlternarSessao,
}) => {
  return (
    <header className="page-header">
      <div className="header-title">
        <h2>{titulo}</h2>
        <p>{subtitulo}</p>
      </div>

      <div className="header-actions">
        {!isAdmin && (
          <button
            onClick={onAlternarSessao}
            className={isLogado ? "btn-logout" : "btn-login"}
          >
            <i
              className={
                isLogado ? "fas fa-sign-out-alt" : "fas fa-sign-in-alt"
              }
            />
            {isLogado ? "Sair da Sessão" : "Simular Login"}
          </button>
        )}

        <span className="header-user-name">
          Olá,{" "}
          {isAdmin ? "Administrador" : isLogado ? nomeUsuario : "Visitante"}
        </span>

        <div className="header-avatar">
          <i className="fas fa-user" />
        </div>
      </div>
    </header>
  );
};

export default Header;
