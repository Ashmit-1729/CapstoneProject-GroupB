import styled from "styled-components";
import { Input, InputNumber } from "antd";
import { InputProps } from "antd/es/input";
import { PasswordProps } from "antd/es/input/Password";
import { InputNumberProps } from "antd/es/input-number";

interface CustomInputProps extends InputProps { customHeight?: string; }
interface CustomPasswordProps extends PasswordProps { customHeight?: string; }
interface CustomInputNumberProps extends InputNumberProps { customWidth?: string | number; }
interface CustomTextAreaProps extends React.ComponentProps<typeof Input.TextArea> {
  customHeight?: string | number;
  customResize?: "none" | "both" | "horizontal" | "vertical";
}

const inputFilters = ["customHeight"];
const numberFilters = ["customWidth"];
const textAreaFilters = ["customHeight", "customResize"];

const BaseInputStyled = styled(Input).withConfig({
  shouldForwardProp: (prop) => !inputFilters.includes(prop),
})<CustomInputProps>`
  height: ${(props) => props.customHeight || "auto"};
`;

const PasswordInputStyled = styled(Input.Password).withConfig({
  shouldForwardProp: (prop) => !inputFilters.includes(prop),
})<CustomPasswordProps>`
  height: ${(props) => props.customHeight || "auto"};
`;

const InputNumberStyled = styled(InputNumber).withConfig({
  shouldForwardProp: (prop) => !numberFilters.includes(prop),
})<CustomInputNumberProps>`
  width: ${(props) => typeof props.customWidth === "number" ? `${props.customWidth}px` : props.customWidth || "auto"};
`;

const TextAreaStyled = styled(Input.TextArea).withConfig({
  shouldForwardProp: (prop) => !textAreaFilters.includes(prop),
})<CustomTextAreaProps>`
  height: ${(props) => typeof props.customHeight === "number" ? `${props.customHeight}px` : props.customHeight || "auto"} !important;
  resize: ${(props) => props.customResize || "both"};
`;

export const StyledInput = (props: CustomInputProps) => <BaseInputStyled {...props} />;
StyledInput.Password = (props: CustomPasswordProps) => <PasswordInputStyled {...props} />;
StyledInput.Number = (props: CustomInputNumberProps) => <InputNumberStyled {...props} />;
StyledInput.TextArea = (props: CustomTextAreaProps) => <TextAreaStyled {...props} />;