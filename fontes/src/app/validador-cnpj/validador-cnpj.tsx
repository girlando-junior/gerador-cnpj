import { faCircleInfo } from "@fortawesome/free-solid-svg-icons";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import React from "react";

const ValidadorCnpj: React.FC = () => {
  return (
    <section className="container">
      <div>
        <h1>Validador de CNPJ</h1>
      </div>

      <div className="info">
        <FontAwesomeIcon
          icon={faCircleInfo}
          style={{ color: "#1e3969", fontSize: "18px" }}
        />
        <p>Copie e cole o CNPJ gerado no campo abaixo para validar os dados.</p>
      </div>

      <input></input>


    </section>
  );
};

export default ValidadorCnpj;
