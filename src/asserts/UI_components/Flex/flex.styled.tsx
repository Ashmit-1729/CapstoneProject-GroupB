import styled from "styled-components";
import { Flex } from "antd";

interface CustomFlexProps extends React.ComponentProps<typeof Flex> {
  customMarginBottom?: number | string;
  customMarginTop?: number | string;
  customPadding?: string;
  customWidth?: string | number;
  customHeight?: string | number;
}

const customProps = [
  "customMarginBottom",
  "customMarginTop",
  "customPadding",
  "customWidth",
  "customHeight",
];

const StyledFlexComponent = styled(Flex).withConfig({
  shouldForwardProp: (prop) => !customProps.includes(prop),
}) <CustomFlexProps>`
  margin-bottom: ${(props) =>
    props.customMarginBottom
      ? typeof props.customMarginBottom === "number"
        ? `${props.customMarginBottom}px`
        : props.customMarginBottom
      : "0"};

  margin-top: ${(props) =>
    props.customMarginTop
      ? typeof props.customMarginTop === "number"
        ? `${props.customMarginTop}px`
        : props.customMarginTop
      : "0"};

  padding: ${(props) => props.customPadding || "0"};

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

export const StyledFlex = (props: CustomFlexProps) => (
  <StyledFlexComponent {...props} />
);