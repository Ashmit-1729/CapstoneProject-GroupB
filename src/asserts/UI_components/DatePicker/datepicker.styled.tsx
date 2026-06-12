import styled from "styled-components";
import { DatePicker } from "antd";
import { DatePickerProps } from "antd/es/date-picker";

interface CustomDatePickerProps extends DatePickerProps {
  customWidth?: string | number;
  customHeight?: string | number;
}

const customProps = ["customWidth", "customHeight"];

const StyledDatePickerComponent = styled(DatePicker).withConfig({
  shouldForwardProp: (prop) => !customProps.includes(prop),
})<CustomDatePickerProps>`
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
`;

export const StyledDatePicker = (props: CustomDatePickerProps) => (
  <StyledDatePickerComponent {...props} />
);