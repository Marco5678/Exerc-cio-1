import './StatusUsuario.css';

export default function StatusUsuario({ usuario }) {
  if (!usuario) return null;

  return (
    <div className={`status-usuario ${usuario.ativo ? 'ativo' : 'inativo'}`}>
      {usuario.ativo ? (
        <p>Usuário ativo: {usuario.nome}</p>
      ) : (
        <p>Usuário inativo</p>
      )}
    </div>
  );
}
