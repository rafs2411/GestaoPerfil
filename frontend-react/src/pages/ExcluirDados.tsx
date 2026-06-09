import React, { useState, useEffect } from "react";
import Modal from "../components/Modal";

// ─── Exclusão pelo próprio usuário ──────────────────
interface ExcluirDadosProps {
  userId: string;
  onLogout: () => void;
}

const ExcluirDados: React.FC<ExcluirDadosProps> = ({ userId, onLogout }) => {
  const [usuario, setUsuario] = useState<{
    nome: string;
    email: string;
  } | null>(null);
  const [checkConfirm, setCheckConfirm] = useState(false);
  const [captchaConfirm, setCaptchaConfirm] = useState(false);
  const [loading, setLoading] = useState(false);
  const [modal, setModal] = useState(false);

  const botaoAtivo = checkConfirm && captchaConfirm;

  useEffect(() => {
    fetch(`http://localhost:3000/api/usuarios/${userId}`)
      .then((r) => r.json())
      .then((d) => setUsuario({ nome: d.nome, email: d.email }))
      .catch(() => {});
  }, [userId]);

  const handleExcluir = async () => {
    setLoading(true);
    setModal(false);
    try {
      const res = await fetch(`http://localhost:3000/api/usuarios/${userId}`, {
        method: "DELETE",
      });
      if (res.ok) {
        onLogout();
      }
    } catch {
      // falha silenciosa — pode adicionar alerta
    } finally {
      setLoading(false);
    }
  };

  return (
    <div>
      {modal && (
        <Modal
          titulo="Confirmar exclusão permanente"
          texto="Esta acção é irreversível. Todos os seus dados pessoais, endereços e telefones serão apagados permanentemente."
          onConfirmar={handleExcluir}
          onCancelar={() => setModal(false)}
          tipo="danger"
          labelConfirmar="Excluir Permanentemente"
        />
      )}

      <div className="danger-zone">
        <div className="danger-zone-title">
          <i className="fas fa-exclamation-triangle" />
          Zona de Perigo: Exclusão de Dados
        </div>

        <div className="danger-zone-text">
          <strong>Atenção: Esta acção é irreversível.</strong>
          <br />
          Ao confirmar a exclusão, todos os seus dados pessoais, histórico de
          endereços e informações de contacto serão apagados permanentemente das
          nossas bases de dados.
        </div>

        {usuario && (
          <div
            className="card"
            style={{ marginBottom: "1.25rem", padding: "1rem" }}
          >
            <div
              style={{
                fontSize: "0.8rem",
                fontWeight: 700,
                color: "var(--text-muted)",
                marginBottom: "0.5rem",
              }}
            >
              Conta a ser excluída:
            </div>
            <div
              style={{
                display: "flex",
                alignItems: "center",
                gap: "0.5rem",
                fontSize: "0.875rem",
              }}
            >
              <i
                className="fas fa-user"
                style={{ color: "var(--text-muted)" }}
              />{" "}
              {usuario.nome}
            </div>
            <div
              style={{
                display: "flex",
                alignItems: "center",
                gap: "0.5rem",
                fontSize: "0.875rem",
                marginTop: "4px",
              }}
            >
              <i
                className="fas fa-envelope"
                style={{ color: "var(--text-muted)" }}
              />{" "}
              {usuario.email}
            </div>
          </div>
        )}

        <label className="checkbox-label">
          <input
            type="checkbox"
            checked={checkConfirm}
            onChange={(e) => setCheckConfirm(e.target.checked)}
          />
          Eu compreendo que a exclusão é permanente, irreversível, e resultará
          no cancelamento imediato do meu acesso à plataforma.
        </label>

        {/* Captcha simulado */}
        <div className="captcha-box">
          <input
            type="checkbox"
            checked={captchaConfirm}
            onChange={(e) => setCaptchaConfirm(e.target.checked)}
          />
          <span style={{ fontSize: "0.875rem" }}>Não sou um robô</span>
          <div className="captcha-logo" style={{ marginLeft: "1.5rem" }}>
            <div
              style={{ fontSize: "0.7rem", color: "#4a90d9", fontWeight: 700 }}
            >
              reCAPTCHA
            </div>
            <div className="recaptcha-text">Privacidade - Termos</div>
          </div>
        </div>

        <div style={{ display: "flex", gap: "0.75rem" }}>
          <button
            className="btn btn-secondary"
            onClick={() => window.history.back()}
          >
            <i className="fas fa-arrow-left" /> Cancelar e Voltar
          </button>
          <button
            className="btn btn-danger"
            onClick={() => setModal(true)}
            disabled={!botaoAtivo || loading}
          >
            {loading ? (
              <>
                <i className="fas fa-spinner fa-spin" /> A processar...
              </>
            ) : (
              <>
                <i className="fas fa-trash" /> Excluir Permanentemente
              </>
            )}
          </button>
        </div>
      </div>
    </div>
  );
};

export default ExcluirDados;

// ─── Versão admin: seleciona cliente e exclui ────────
interface AdminExcluirProps {
  onExcluido: () => void;
}

export const AdminExcluirDados: React.FC<AdminExcluirProps> = ({
  onExcluido,
}) => {
  const [clientes, setClientes] = useState<any[]>([]);
  const [selectedId, setSelectedId] = useState("");
  const [selectedCliente, setSelectedCliente] = useState<any>(null);
  const [confirmarTexto, setConfirmarTexto] = useState("");
  const [modal, setModal] = useState(false);
  const [loading, setLoading] = useState(false);
  const [sucesso, setSucesso] = useState("");
  const [erro, setErro] = useState("");

  useEffect(() => {
    fetch("http://localhost:3000/api/usuarios")
      .then((r) => r.json())
      .then((d) => setClientes(d))
      .catch(() => {});
  }, []);

  useEffect(() => {
    if (!selectedId) {
      setSelectedCliente(null);
      return;
    }
    const c = clientes.find((c) => String(c.id) === selectedId);
    setSelectedCliente(c || null);
    setConfirmarTexto("");
  }, [selectedId, clientes]);

  const handleExcluir = async () => {
    if (confirmarTexto !== "EXCLUIR") {
      setErro('Digite "EXCLUIR" para confirmar.');
      setModal(false);
      return;
    }
    setLoading(true);
    setErro("");
    setModal(false);
    try {
      const res = await fetch(
        `http://localhost:3000/api/usuarios/${selectedId}`,
        { method: "DELETE" },
      );
      if (res.ok) {
        setSucesso(`Cliente excluído com sucesso.`);
        setSelectedId("");
        setClientes(clientes.filter((c) => String(c.id) !== selectedId));
        onExcluido();
      }
    } catch {
      setErro("Erro ao excluir.");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div>
      {modal && (
        <Modal
          titulo="Confirmar exclusão"
          texto={`Tem certeza que deseja excluir permanentemente o cliente "${selectedCliente?.nome}"? Esta acção não pode ser desfeita.`}
          onConfirmar={handleExcluir}
          onCancelar={() => setModal(false)}
          tipo="danger"
          labelConfirmar="Excluir Dados"
        />
      )}

      <div className="card">
        <div className="card-header">
          <span className="card-title">
            <i className="fas fa-user-minus" /> Excluir Dados
          </span>
        </div>

        <div className="form-group" style={{ marginBottom: "1.25rem" }}>
          <label>Cliente a ser excluído</label>
          <select
            className="form-input"
            value={selectedId}
            onChange={(e) => setSelectedId(e.target.value)}
          >
            <option value="">— Selecione um cliente —</option>
            {clientes.map((c) => (
              <option key={c.id} value={c.id}>
                {c.nome} — {c.email}
              </option>
            ))}
          </select>
        </div>

        {selectedCliente && (
          <>
            <div
              style={{
                background: "#fff8f8",
                border: "1px solid #fca5a5",
                borderRadius: 8,
                padding: "1rem",
                marginBottom: "1.25rem",
              }}
            >
              <div style={{ fontWeight: 700 }}>{selectedCliente.nome}</div>
              <div style={{ fontSize: "0.85rem", color: "var(--text-muted)" }}>
                {selectedCliente.email}
              </div>
              <p
                style={{
                  fontSize: "0.8rem",
                  color: "#7f1d1d",
                  marginTop: "0.5rem",
                }}
              >
                Ao excluir, telefones, endereços e dados pessoais vinculados
                serão removidos deste perfil.
              </p>
            </div>

            <div className="form-group" style={{ marginBottom: "1.25rem" }}>
              <label>
                Digite{" "}
                <strong style={{ color: "var(--danger)" }}>EXCLUIR</strong> para
                confirmar
              </label>
              <div className="form-input-icon">
                <i className="fas fa-keyboard" />
                <input
                  className="form-input"
                  type="text"
                  value={confirmarTexto}
                  onChange={(e) => setConfirmarTexto(e.target.value)}
                  placeholder="EXCLUIR"
                />
              </div>
            </div>
          </>
        )}

        {erro && (
          <div className="alert alert-danger">
            <i className="fas fa-times-circle" /> {erro}
          </div>
        )}
        {sucesso && (
          <div className="alert alert-success">
            <i className="fas fa-check-circle" /> {sucesso}
          </div>
        )}

        <div className="page-actions">
          <button
            className="btn btn-secondary"
            onClick={() => {
              setSelectedId("");
              setErro("");
              setSucesso("");
            }}
          >
            Cancelar
          </button>
          <button
            className="btn btn-danger"
            onClick={() => setModal(true)}
            disabled={!selectedId || confirmarTexto !== "EXCLUIR" || loading}
          >
            {loading ? (
              <>
                <i className="fas fa-spinner fa-spin" /> A excluir...
              </>
            ) : (
              <>
                <i className="fas fa-trash" /> Excluir Dados
              </>
            )}
          </button>
        </div>
      </div>
    </div>
  );
};
