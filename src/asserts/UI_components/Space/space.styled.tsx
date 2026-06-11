import styled from "styled-components";
import { Space } from "antd";

interface CustomSpaceCompactProps extends React.ComponentProps<typeof Space.Compact> {
    customWidth?: string | number;
}

const customProps = ["customWidth"];

const StyledSpaceCompactComponent = styled(Space.Compact).withConfig({
    shouldForwardProp: (prop) => !customProps.includes(prop),
}) <CustomSpaceCompactProps>`
  width: ${(props) =>
        props.customWidth
            ? typeof props.customWidth === "number"
                ? `${props.customWidth}px`
                : props.customWidth
            : "auto"};
`;

export const StyledSpaceCompact = (props: CustomSpaceCompactProps) => (<StyledSpaceCompactComponent {...props} />);