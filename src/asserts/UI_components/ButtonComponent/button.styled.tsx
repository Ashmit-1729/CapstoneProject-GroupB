// StyledButton.tsx
import styled from "styled-components";
import { Button } from "antd";
import { ButtonProps } from "antd/es/button";

// Define custom props that extend AntD ButtonProps
interface CustomButtonProps extends ButtonProps {
  background?: string;
  hoverBackground?: string;
  hoverColor?: string;
  width?: string;
  minWidth?: string;
  customMarginTop?: number | string;
  customHeight?: string | number;
  border?: string;
}

const customProps = [
  "customMarginTop",
  "customHeight",
  "background",
  "hoverBackground",
  "hoverColor",
  "width",
  "minWidth",
  "border",
];
// Extend Ant Design's Button with styled-components and allow custom props
const StyledButtonComponent = styled(Button).withConfig({
  shouldForwardProp: (prop) => !customProps.includes(prop),
}) <CustomButtonProps>`
  background-color: ${(props) => props.background || null};
  border-radius: 4px;
  padding: 0.5rem 1rem;
  ${(props) => (props.border ? props.border : "1")};
  width: ${(props) => props.width || "100%"};
  &:hover {
    background-color: ${(props) => props.hoverBackground || null};
    color: ${(props) => props.hoverColor || null};
  }

  &:disabled {
    background-color: #f5f5f5;
    color: #bfbfbf;
    cursor: not-allowed;
  }
  margin-top: ${(props) => props.customMarginTop ? (typeof props.customMarginTop === 'number'
    ? `${props.customMarginTop}px` : props.customMarginTop)
    : "0"};

  height: ${(props) => props.customHeight ? typeof props.customHeight === "number"
    ? `${props.customHeight}px`
    : props.customHeight
    : "auto"} !important;
  min-width: ${(props) => props.minWidth};
`;

// Create the common button component
const StyledButton = (props: CustomButtonProps) => {
  return <StyledButtonComponent {...props} />;
};

export default StyledButton;
