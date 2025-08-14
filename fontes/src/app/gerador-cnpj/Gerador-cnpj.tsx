import React from "react";
import "./Gerador-cnpj.scss";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import { faCircleInfo } from "@fortawesome/free-solid-svg-icons";
import DynamicButton from "../../components/Button";

const GeradorCnpj: React.FC = () => {
  return (
    <section className="container">
      <div>
        <h1>Gerador de CNPJ</h1>
      </div>

      <div className="info">
        <FontAwesomeIcon
          icon={faCircleInfo}
          style={{ color: "#1e3969", fontSize: "18px" }}
        />
        <p>
          Gere um CNPJ numérico ou alfanumérico valido seguindo as normas da
          Receita Federal 
        </p>
      </div>

      <p>Escolha um formato de CNPJ</p>

      <div className="botao">
        <DynamicButton
          text="Gerar CNPJ Numérico"
          icon="envelope"
          height="40px"
          width="100%"
          bgColor="#1e3969"
          hoverColor="#152849ff"
          textColor="#ffffff"
          borderRadius="6px"
          disabled={false}
        />

        <DynamicButton
          text="Desistir"
          icon="envelope"
          height="40px"
          width="100%"
          bgColor="#FFFFFF"
          hoverColor="#dddddd"
          textColor="#09090B"
          borderRadius="6px"
          disabled={false}
        />
      </div>

      <input></input>
    </section>
  );
};

export default GeradorCnpj;
