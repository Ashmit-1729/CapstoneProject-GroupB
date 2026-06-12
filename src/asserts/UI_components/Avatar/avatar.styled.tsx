import styled from "styled-components";
import { Avatar } from "antd";
import { AvatarProps } from "antd/es/avatar";

interface CustomAvatarProps extends AvatarProps {
  customMarginBottom?: string | number;
  customMinWidth?: string | number;
}

const customProps = ["customMarginBottom", "customMinWidth"];

const StyledAvatarComponent = styled(Avatar).withConfig({
  shouldForwardProp: (prop) => !customProps.includes(prop),
})<CustomAvatarProps>`
  margin-bottom: ${(props) =>
    props.customMarginBottom !== undefined
      ? typeof props.customMarginBottom === "number"
        ? `${props.customMarginBottom}px`
        : props.customMarginBottom
      : "0"};
      
  min-width: ${(props) =>
    props.customMinWidth !== undefined
      ? typeof props.customMinWidth === "number"
        ? `${props.customMinWidth}px`
        : props.customMinWidth
      : "unset"};
`;

export const StyledAvatar = (props: CustomAvatarProps) => (
  <StyledAvatarComponent {...props} />
);