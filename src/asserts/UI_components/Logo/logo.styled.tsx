import styled from "styled-components";
import { Image } from "antd";
import type { ImageProps } from "antd";

interface CustomLogoProps extends ImageProps {
    customMarginBottom?: string | number;
    customWidth?: string | number;
    backgroundColor?: string;
    borderRadius?: string | number;
    customPadding?: string | number;
}

const customProps = [
    'customMarginBottom',
    'customWidth',
    'backgroundColor',
    'borderRadius',
    'customPadding'
];

const StyledLogoComponent = styled(Image).withConfig({
    shouldForwardProp: (prop) => !customProps.includes(prop as string),
}) <CustomLogoProps>`
  margin-bottom: ${(props) =>
        typeof props.customMarginBottom === 'number' ? `${props.customMarginBottom}px` : props.customMarginBottom || "0"};
  
  width: ${(props) =>
        typeof props.customWidth === 'number' ? `${props.customWidth}px` : props.customWidth || "auto"};
        
  background-color: ${(props) => props.backgroundColor || "transparent"};
  
  border-radius: ${(props) =>
        typeof props.borderRadius === 'number' ? `${props.borderRadius}px` : props.borderRadius || "0"};
        
  padding: ${(props) =>
        typeof props.customPadding === 'number' ? `${props.customPadding}px` : props.customPadding || "0"};
        
`;

export const StyledLogo = (props: CustomLogoProps) => (
    <StyledLogoComponent preview={false} {...props} />
);