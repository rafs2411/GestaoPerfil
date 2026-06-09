import React, { useState } from "react";
import Modal from "../components/Modal";

interface Endereco {
  rua: string;
  numero: string;
  cidade: string;
}

interface CriarDadosProps {
  setPagina: (p: string) => void;
  onLoginSucesso: (id: string, nome: string) => void;
  isAdmin?: boolean;
}

const CriarDados: React.FC<CriarDadosProps> = ({
  setPagina,
  onLoginSucesso,
  isAdmin = false,
}) => {
  const [nome, setNome] = useState("");
  const [email, setEmail] = useState("");
  const [observacao, setObservacao] = useState("");

  const [telefones, setTelefones] = useState<string[]>([]);
  const [novoTelefone, setNovoTelefone] = useState("");

  const [enderecos, setEnderecos] = useState<Endereco[]>([]);
  const [novoEnd, setNovoEnd] = useState<Endereco>({
    rua: "",
    numero: "",
    cidade: "",
  });

  const [erro, setErro] = useState("");
  const [sucesso, setSucesso] = useState("");
  const [loading, setLoading] = useState(false);
  const [modal, setModal] = useState(false);

  const adicionarTelefone = () => {
    if (!novoTelefone.trim()) return;
    setTelefones([...telefones, novoTelefone.trim()]);
    setNovoTelefone("");
  };

  const adicionarEndereco = () => {
    if (!novoEnd.rua.trim() || !novoEnd.cidade.trim()) {
      setErro("Rua e Cidade são obrigatórios para o endereço.");
      return;
    }

    setEnderecos([
      ...enderecos,
      {
        rua: novoEnd.rua.trim(),
        numero: novoEnd.numero.trim(),
        cidade: novoEnd.cidade.trim(),
      },
    ]);

    setNovoEnd({ rua: "", numero: "", cidade: "" });
    setErro("");
  };

  const handleSalvar = async () => {
    setErro("");

    if (!nome || !email) {
      setErro("Nome e e-mail são obrigatórios.");
      return;
    }

    const enderecoDigitado =
      novoEnd.rua.trim() || novoEnd.numero.trim() || novoEnd.cidade.trim();

    const enderecosParaEnviar = enderecoDigitado
      ? [
          ...enderecos,
          {
            rua: novoEnd.rua.trim(),
            numero: novoEnd.numero.trim(),
            cidade: novoEnd.cidade.trim(),
          },
        ]
      : enderecos;

    setLoading(true);

    try {
      const res = await fetch("http://localhost:3000/api/usuarios", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          nome,
          email,
          telefones,
          enderecos: enderecosParaEnviar,
        }),
      });

      const data = await res.json();

      if (res.ok) {
        setSucesso("Registo concluído com sucesso!");

        if (!isAdmin) {
          onLoginSucesso(String(data.userId), nome);
          setTimeout(() => setPagina("inicio"), 1200);
        } else {
          setNome("");
          setEmail("");
          setObservacao("");
          setTelefones([]);
          setEnderecos([]);
          setNovoEnd({ rua: "", numero: "", cidade: "" });
        }
      } else {
        setErro(data.error || "Erro ao criar conta.");
      }
    } catch {
      setErro("Erro de comunicação com o servidor.");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div>
      {modal && (
        <Modal
          titulo="Limpar formulário"
          texto="Todos os dados preenchidos serão apagados. Deseja continuar?"
          onConfirmar={() => {
            setNome("");
            setEmail("");
            setObservacao("");
            setTelefones([]);
            setEnderecos([]);
            setNovoEnd({ rua: "", numero: "", cidade: "" });
            setErro("");
            setSucesso("");
            setModal(false);
          }}
          onCancelar={() => setModal(false)}
        />
      )}

      {/* Dados principais */}
      <div className="card">
        <div className="card-header">
          <span className="card-title">
            <i className={isAdmin ? "fas fa-id-badge" : "fas fa-user"} />
            {isAdmin ? "Dados do Cliente" : "Dados Pessoais"}
          </span>
        </div>

        <div className="form-grid">
          <div className="form-group">
            <label>
              Nome Completo <span className="required">*</span>
            </label>
            <div className="form-input-icon">
              <i className="fas fa-user" />
              <input
                className="form-input"
                type="text"
                value={nome}
                onChange={(e) => setNome(e.target.value)}
                placeholder={
                  isAdmin ? "Nome completo do cliente" : "Nome Completo"
                }
              />
            </div>
          </div>

          <div className="form-group">
            <label>
              E-mail <span className="required">*</span>
            </label>
            <div className="form-input-icon">
              <i className="fas fa-envelope" />
              <input
                className="form-input"
                type="email"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                placeholder={
                  isAdmin ? "cliente@email.com" : "seu.email@exemplo.com"
                }
              />
            </div>
          </div>

          {isAdmin && (
            <div className="form-group full-width">
              <label>Observação administrativa</label>
              <textarea
                className="form-textarea"
                value={observacao}
                onChange={(e) => setObservacao(e.target.value)}
                placeholder="Campo opcional para observações internas do administrador"
              />
            </div>
          )}
        </div>
      </div>

      {/* Telefones */}
      <div className="card">
        <div className="card-header">
          <span className="card-title">
            <i className="fas fa-phone" />{" "}
            {isAdmin ? "Telefones" : "Seus Telefones"}
          </span>

          <div className="add-row">
            <input
              className="form-input"
              style={{ width: 200 }}
              type="text"
              value={novoTelefone}
              onChange={(e) => setNovoTelefone(e.target.value)}
              onKeyDown={(e) => e.key === "Enter" && adicionarTelefone()}
              placeholder="(00) 00000-0000"
            />

            <button
              className="btn btn-secondary btn-sm"
              onClick={adicionarTelefone}
            >
              <i className="fas fa-plus" /> Novo Telefone
            </button>
          </div>
        </div>

        {telefones.length === 0 ? (
          <div className="list-empty">
            <i className="fas fa-phone-slash" style={{ marginRight: 6 }} />
            {isAdmin
              ? "Nenhum telefone adicionado."
              : "Adicione um número para podermos contactá-lo."}
          </div>
        ) : (
          telefones.map((tel, idx) => (
            <div className="list-item" key={idx}>
              <div className="list-item-info">
                <i className="fas fa-phone-alt" />
                <span>{tel}</span>
              </div>

              <button
                onClick={() =>
                  setTelefones(telefones.filter((_, i) => i !== idx))
                }
                style={{
                  background: "var(--danger)",
                  color: "white",
                  border: "none",
                  borderRadius: 4,
                  padding: "4px 10px",
                  cursor: "pointer",
                }}
              >
                <i className="fas fa-trash" />
              </button>
            </div>
          ))
        )}
      </div>

      {/* Endereços */}
      <div className="card">
        <div className="card-header">
          <span className="card-title">
            <i className="fas fa-map-marker-alt" />{" "}
            {isAdmin ? "Endereços" : "Seus Endereços"}
          </span>

          <button
            className="btn btn-secondary btn-sm"
            onClick={adicionarEndereco}
          >
            <i className="fas fa-plus" /> Novo Endereço
          </button>
        </div>

        <div className="form-grid" style={{ marginBottom: "1rem" }}>
          <div className="form-group">
            <label>Rua / Avenida</label>
            <input
              className="form-input"
              type="text"
              value={novoEnd.rua}
              onChange={(e) => setNovoEnd({ ...novoEnd, rua: e.target.value })}
              placeholder="Ex: Av. Paulista"
            />
          </div>

          <div className="form-group">
            <label>Número</label>
            <input
              className="form-input"
              type="text"
              value={novoEnd.numero}
              onChange={(e) =>
                setNovoEnd({ ...novoEnd, numero: e.target.value })
              }
              placeholder="Ex: 1000"
            />
          </div>

          <div className="form-group">
            <label>Cidade</label>
            <input
              className="form-input"
              type="text"
              value={novoEnd.cidade}
              onChange={(e) =>
                setNovoEnd({ ...novoEnd, cidade: e.target.value })
              }
              placeholder="Ex: São Paulo"
            />
          </div>
        </div>

        {enderecos.length === 0 ? (
          <div className="list-empty">
            <i className="fas fa-map-marked-alt" style={{ marginRight: 6 }} />
            {isAdmin
              ? "Nenhum endereço adicionado."
              : "Adicione o endereço onde deseja receber os seus pedidos."}
          </div>
        ) : (
          enderecos.map((end, idx) => (
            <div className="list-item" key={idx}>
              <div className="list-item-address">
                <strong>
                  <i
                    className="fas fa-map-pin"
                    style={{ marginRight: 6, color: "var(--accent)" }}
                  />
                  {end.rua}, {end.numero}
                </strong>
                <small>{end.cidade}</small>
              </div>

              <button
                onClick={() =>
                  setEnderecos(enderecos.filter((_, i) => i !== idx))
                }
                style={{
                  background: "var(--danger)",
                  color: "white",
                  border: "none",
                  borderRadius: 4,
                  padding: "4px 10px",
                  cursor: "pointer",
                }}
              >
                <i className="fas fa-trash" />
              </button>
            </div>
          ))
        )}
      </div>

      {erro && (
        <div className="alert alert-danger">
          <i className="fas fa-times-circle" />
          {erro}
        </div>
      )}

      {sucesso && (
        <div className="alert alert-success">
          <i className="fas fa-check-circle" />
          {sucesso}
        </div>
      )}

      <div className="page-actions">
        <button className="btn btn-secondary" onClick={() => setModal(true)}>
          <i className="fas fa-times" /> {isAdmin ? "Limpar" : "Cancelar"}
        </button>

        <button
          className="btn btn-primary"
          onClick={handleSalvar}
          disabled={loading}
        >
          {loading ? (
            <>
              <i className="fas fa-spinner fa-spin" /> A processar...
            </>
          ) : (
            <>
              <i className="fas fa-check-circle" />{" "}
              {isAdmin ? "Cadastrar Cliente" : "Concluir o meu Registo"}
            </>
          )}
        </button>
      </div>
    </div>
  );
};

export default CriarDados;