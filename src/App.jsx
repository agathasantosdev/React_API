import { useEffect, useState } from "react";

function App() {
  // Crie duas const para guardar e carregar
  const [tarefas, setTarefas] = useState([]);
  const [carregando, setCarregando] = useState(true);

  // useEffect com fetch (requisições assíncronas)
  useEffect(() => {
    fetch("https://jsonplaceholder.typicode.com/todos?_limit=30")
      .then((resposta) => resposta.json())
      .then((dados) => {
        setTarefas(dados); // salva os dados vindos da API no estado
        setCarregando(false); // desativa a mensagem carregando
      });
  }, []); // executa apenas uma vez ao abrir a tela

  return (
    <>
      <div>
        <h2>Tarefas vindas da API</h2>

        <p>
          Consumindo dados do JSONPlaceholder via fetch e useEffect
        </p>

        {carregando ? (
          <div>Carregando...</div>
        ) : (
          <ul>
            {tarefas.map((item) => (
              <li key={item.id}>
                {item.title} -{" "}
                {item.completed ? "Concluído" : "Pendente"}
              </li>
            ))}
          </ul>
        )}
      </div>
    </>
  );
}

export default App;