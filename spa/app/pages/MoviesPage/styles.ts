import { Flex } from "antd";
import Input from "antd/es/input";
import styled from "styled-components";

export const SearchInput = styled(Input.Search)`
  margin-bottom: 8px;
`;

export const RecentTags = styled(Flex)`
  margin-bottom: 24px;

  .ant-tag {
    cursor: pointer;
  }
`;

export const TableWrapper = styled.div`
  .clickable-row {
    cursor: pointer;
  }
`;
