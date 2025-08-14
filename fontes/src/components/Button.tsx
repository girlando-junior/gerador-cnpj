import React from "react";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import {
  faDownload,
  faUser,
  faEnvelope,
  faCheck,
} from "@fortawesome/free-solid-svg-icons";

interface DynamicButtonProps {
  text?: string;
  icon?: "download" | "user" | "envelope" | "check";
  height?: string;
  width?: string;
  bgColor?: string;
  textColor?: string;
  borderRadius?: string;
  hoverColor?: string;
  disabled?: boolean;
  onClick?: () => void;
}

const iconMap = {
  download: faDownload,
  user: faUser,
  envelope: faEnvelope,
  check: faCheck,
};

const DynamicButton: React.FC<DynamicButtonProps> = ({
  text = "Clique aqui",
  icon = "check",
  height = "40px",
  width = "100%",
  bgColor = "#3b82f6",
  textColor = "#ffffff",
  borderRadius = "9999px",
  hoverColor = "#1d4ed8",
  disabled = false,
  onClick,
}) => {
  const buttonStyle: React.CSSProperties = {
    height,
    width,
    backgroundColor: disabled ? "#9ca3af" : bgColor,
    color: textColor,
    borderRadius,
    border: "none",
    display: "flex",
    alignItems: "center",
    justifyContent: "center",
    gap: "8px",
    fontWeight: 500,
    cursor: disabled ? "not-allowed" : "pointer",
    transition: "background-color 0.3s ease",
  };

  return (
    <button
      type="button"
      disabled={disabled}
      style={buttonStyle}
      onClick={disabled ? undefined : onClick}
      onMouseOver={(e) => {
        if (!disabled) e.currentTarget.style.backgroundColor = hoverColor;
      }}
      onMouseOut={(e) => {
        if (!disabled) e.currentTarget.style.backgroundColor = bgColor;
      }}
    >
      {icon && <FontAwesomeIcon icon={iconMap[icon]} />}
      <p>{text}</p>
    </button>
  );
};

export default DynamicButton;