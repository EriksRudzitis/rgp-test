import { Button, Flex } from "antd";
import { type ReactNode } from "react";
import { useIntl } from "react-intl";
import { useNavigate } from "react-router-dom";
import styled from "styled-components";

const Wrapper = styled.div`
  width: 50%;
  margin: 0 auto;
  padding: 48px 0;
`;

const Card = styled.div`
  background: #ffffff;
  border: 1px solid #e8e8e8;
  border-radius: 16px;
  padding: 24px;
`;

const BackRow = styled(Flex)`
  margin-top: 24px;
`;

interface LayoutProps {
  children: ReactNode;
  showBack?: boolean;
}

const Layout = ({ children, showBack }: LayoutProps) => {
  const navigate = useNavigate();
  const intl = useIntl();

  return (
    <Wrapper>
      <Card>
        {children}
        {showBack && (
          <BackRow justify="flex-end">
            <Button type="primary" onClick={() => navigate("/")}>
              {intl.formatMessage({ id: "common.back" })}
            </Button>
          </BackRow>
        )}
      </Card>
    </Wrapper>
  );
};

export default Layout;
