import "devextreme/dist/css/dx.light.css";
import "./App.css";
import "./styles/global.scss";
import GeradorCnpj from "./app/gerador-cnpj/Gerador-cnpj";
import "devextreme/dist/css/dx.light.css";
import ValidadorCnpj from "./app/validador-cnpj/validador-cnpj";

function App() {
  return (
    <div className="gerador-cnpj">
      <GeradorCnpj />

      <ValidadorCnpj />
    </div>
  );
}

export default App;
