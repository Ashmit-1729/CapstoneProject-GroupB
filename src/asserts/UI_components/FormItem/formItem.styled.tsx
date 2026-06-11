import styled from "styled-components";
import { Form } from "antd";
import { FormItemProps } from "antd/es/form";

interface CustomFormItemProps extends FormItemProps {
    customMarginBottom?: string | number;
    customFlex?: string | number;
}

const customProps = ["customMarginBottom", "customFlex"];

const StyledFormItemComponent = styled(Form.Item).withConfig({
    shouldForwardProp: (prop) => !customProps.includes(prop),
}) <CustomFormItemProps>`
  margin-bottom: ${(props) =>
        props.customMarginBottom !== undefined ? typeof props.customMarginBottom === "number"
            ? `${props.customMarginBottom}px`
            : props.customMarginBottom
            : "inherit"};
      
  flex: ${(props) =>
        props.customFlex !== undefined ? props.customFlex : "unset"};
`;

export const StyledFormItem = (props: CustomFormItemProps) => (
    <StyledFormItemComponent {...props} />
);