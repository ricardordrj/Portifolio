import { ButtonHTMLAttributes, forwardRef, ReactNode } from "react";
import { StyledButton } from "./styles";

type ButtonProps = ButtonHTMLAttributes<HTMLButtonElement> & {
  label?: string;
  children?: ReactNode;
};

const Button = forwardRef<HTMLButtonElement, ButtonProps>(
  ({ children, label, ...props }, ref) => {
    return (
      <StyledButton ref={ref} {...props}>
        {children || label}
      </StyledButton>
    );
  }
);

Button.displayName = "Button";

export default Button;
