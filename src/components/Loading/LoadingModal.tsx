import React from "react";
import { createPortal } from "react-dom";
import { theme } from "@/styles/theme";
import { ClipLoader } from "react-spinners";

interface LoadingModalProps {
  isOpen: boolean;
}

const LoadingModal: React.FC<LoadingModalProps> = ({ isOpen }) => {
  if (!isOpen) return null;

  return createPortal(
    <div style={overlayStyle}>
      <ClipLoader color={theme.colors.coral} size={80} />
    </div>,
    document.body,
  );
};

const overlayStyle: React.CSSProperties = {
  position: "fixed",
  top: 0,
  left: 0,
  width: "100vw",
  height: "100vh",
  backgroundColor: "rgba(0,0,0,0.5)",
  backdropFilter: "blur(5px)",
  display: "flex",
  justifyContent: "center",
  alignItems: "center",
  zIndex: 9999,
};

export default LoadingModal;
