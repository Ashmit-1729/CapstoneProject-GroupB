import styled from "styled-components";
import { Select } from "antd";
import { SelectProps } from "antd/es/select";

interface CustomSelectProps extends SelectProps {
    customWidth?: string | number;
    customMaxWidth?: string | number;
    customHeight?: string | number;
}

const customProps = ["customWidth", "customHeight", "customMinWidth"];

const StyledSelectComponent = styled(Select).withConfig({
    shouldForwardProp: (prop) => !customProps.includes(prop),
}) <CustomSelectProps>`
  width: ${(props) =>
        props.customWidth
            ? typeof props.customWidth === "number"
                ? `${props.customWidth}px`
                : props.customWidth
            : "auto"};
      
  height: ${(props) =>
        props.customHeight
            ? typeof props.customHeight === "number"
                ? `${props.customHeight}px`
                : props.customHeight
            : "auto"};
   max-width: ${(props) => props.customMaxWidth ? `${props.customMaxWidth}px` : '100%'};
`;

export const StyledSelect = (props: CustomSelectProps) => (<StyledSelectComponent {...props} />);

StyledSelect.Option = Select.Option;