import styled from "styled-components";

interface IconWrapperProps {
  color?: string;
  marginright?: number;
  marginbottom?: number;
  fontsize?: string;
}

const customProps = ["color", "marginright", "marginbottom", "fontsize"];

export const StyledIconWrapper = styled.span.withConfig({
  shouldForwardProp: (prop) => !customProps.includes(prop),
})<IconWrapperProps>`
  color: ${(props) => props.color || "inherit"};
  margin-right: ${(props) => (props.marginright ? `${props.marginright}px` : "0")};
  margin-bottom: ${(props) =>
    props.marginbottom ? `${props.marginbottom}px` : "0"};
  font-size: ${(props) => props.fontsize || "inherit"};
`;