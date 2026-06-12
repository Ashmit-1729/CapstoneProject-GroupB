import styled from "styled-components";
import { Divider } from "antd";
import { DividerProps } from "antd/es/divider";

interface CustomDividerProps extends DividerProps {
  customTextColor?: string;
  customBorderColor?: string;
}

const customProps = ["customTextColor", "customBorderColor"];

const StyledDividerComponent = styled(Divider).withConfig({
  shouldForwardProp: (prop) => !customProps.includes(prop),
})<CustomDividerProps>`
  color: ${(props) => props.customTextColor || "inherit"} !important;
  border-color: ${(props) => props.customBorderColor || "inherit"} !important;
`;

export const StyledDivider = (props: CustomDividerProps) => (
  <StyledDividerComponent {...props} />
);