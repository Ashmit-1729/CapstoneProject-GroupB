import styled from "styled-components";
import { Typography } from "antd";

const { Title, Paragraph } = Typography;

interface CustomTypographyProps {
  customMargin?: string | number;
  customWhiteSpace?: "normal" | "pre" | "pre-line" | "pre-wrap" | "nowrap";
}

const customProps = ["customMargin", "customWhiteSpace"];

const StyledTitleComponent = styled(Title).withConfig({
  shouldForwardProp: (prop) => !customProps.includes(prop),
})<CustomTypographyProps>`
  && {
    margin: ${(props) => 
      props.customMargin !== undefined 
        ? typeof props.customMargin === "number"
          ? `${props.customMargin}px`
          : props.customMargin
        : "inherit"};
  }
`;

const StyledParagraphComponent = styled(Paragraph).withConfig({
  shouldForwardProp: (prop) => !customProps.includes(prop),
})<CustomTypographyProps>`
  && {
    margin-top: ${(props) => 
      props.customMargin !== undefined 
        ? typeof props.customMargin === "number"
          ? `${props.customMargin}px`
          : props.customMargin
        : "inherit"};
    white-space: ${(props) => props.customWhiteSpace || "normal"};
  }
`;

export const StyledTypography = {
  Title: (props: CustomTypographyProps & React.ComponentProps<typeof Title>) => (
    <StyledTitleComponent {...props} />
  ),
  Paragraph: (props: CustomTypographyProps & React.ComponentProps<typeof Paragraph>) => (
    <StyledParagraphComponent {...props} />
  ),
};