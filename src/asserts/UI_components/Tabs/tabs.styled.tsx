import styled from "styled-components";
import { Tabs } from "antd";
import { TabsProps } from "antd/es/tabs";

interface CustomTabsProps extends TabsProps {
  customWidth?: string | number;
}

const customProps = ["customWidth"];

const StyledTabsComponent = styled(Tabs).withConfig({
  shouldForwardProp: (prop) => !customProps.includes(prop),
}) <CustomTabsProps>`
  width: ${(props) =>
    typeof props.customWidth === 'number'
      ? `${props.customWidth}px`
      : props.customWidth || "auto"};
`;

export const StyledTabs = (props: CustomTabsProps) => (<StyledTabsComponent {...props} />);