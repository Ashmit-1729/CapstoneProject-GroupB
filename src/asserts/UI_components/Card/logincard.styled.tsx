import styled from "styled-components";
import { Card } from "antd";
import { CardProps } from "antd/es/card";

interface CustomCardProps extends CardProps {
    customWidth?: string | number;
    customMaxWidth?: string | number;
    customBoxShadow?: string;
    customBorderRadius?: string | number;
}

const customProps = ['customWidth', 'customBoxShadow', 'customBorderRadius', 'customMaxWidth'];

const StyledCardComponent = styled(Card).withConfig({
  shouldForwardProp: (prop) => !customProps.includes(prop),
})<CustomCardProps>`
  width: ${(props) => typeof props.customWidth === 'number' ? `${props.customWidth}px` : props.customWidth || "auto"};
  max-width: ${props => props.customWidth ? `${props.customWidth}px` : 'none'};
  box-shadow: ${(props) => props.customBoxShadow || "none"};
  border-radius: ${(props) => typeof props.customBorderRadius === 'number' ? `${props.customBorderRadius}px` : props.customBorderRadius || "0"};
`;

export const StyledCard = (props: CustomCardProps) => <StyledCardComponent {...props} />;