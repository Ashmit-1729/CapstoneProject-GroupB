import styled from "styled-components";
import { AutoComplete } from "antd";
import { AutoCompleteProps } from "antd/es/auto-complete";

interface CustomAutoCompleteProps extends AutoCompleteProps {
    customWidth?: string | number;
}

const customProps = ["customWidth"];

const StyledAutoCompleteComponent = styled(AutoComplete).withConfig({
  shouldForwardProp: (prop) => !customProps.includes(prop),
})<CustomAutoCompleteProps>`
  width: ${(props) => 
    props.customWidth 
      ? typeof props.customWidth === "number" 
        ? `${props.customWidth}px` 
        : props.customWidth 
      : "auto"};
`;

export const StyledAutoComplete = (props: CustomAutoCompleteProps) => (
  <StyledAutoCompleteComponent {...props} />
);