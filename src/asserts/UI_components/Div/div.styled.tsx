import styled from "styled-components";

interface CustomWrapperProps extends React.HTMLAttributes<HTMLDivElement> {
  customPadding?: string;
  customMaxWidth?: string | number;
  customMargin?: string;
  customFontWeight?: string | number;
  textAlign?: "left" | "center" | "right" | "justify";
  customMarginTop?: string | number;
}

const customProps = [
  "customPadding",
  "customMaxWidth",
  "customMargin",
  "customFontWeight",
  "textAlign",
  "customMarginTop"
];

export const StyledContentWrapper = styled.div.withConfig({
  shouldForwardProp: (prop) => !customProps.includes(prop),
})<CustomWrapperProps>`
  padding: ${(props) => props.customPadding || "0"};
  
  max-width: ${(props) =>
    props.customMaxWidth
      ? typeof props.customMaxWidth === "number"
        ? `${props.customMaxWidth}px`
        : props.customMaxWidth
      : "none"};

  margin: ${(props) => props.customMargin || "0"};
  font-weight: ${(props) => props.customFontWeight || "normal"};
  
  text-align: ${(props) => props.textAlign || "left"};
  margin-top: ${(props) =>
    props.customMarginTop
      ? typeof props.customMarginTop === "number"
        ? `${props.customMarginTop}px`
        : props.customMarginTop
      : "0"};
`;