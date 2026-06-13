import { Form, Table, Tag, Typography, message } from "antd";
import type { ColumnsType } from "antd/es/table";
import { useState } from "react";
import { useIntl } from "react-intl";
import { useNavigate } from "react-router-dom";
import Layout from "~/components/layout";
import useApi from "~/hooks/useApi";
import { RecentTags, SearchInput, TableWrapper } from "./styles";

interface MovieSearchResult {
  imdb_id: string;
  title: string;
  year: string;
  type: string;
  poster: string;
}

const MoviesPage = () => {
  const navigate = useNavigate();
  const intl = useIntl();
  const [form] = Form.useForm();
  const [data, setData] = useState<MovieSearchResult[]>([]);
  const [hasSearched, setHasSearched] = useState(false);

  const columns: ColumnsType<MovieSearchResult> = [
    {
      title: intl.formatMessage({ id: "table.column.title" }),
      dataIndex: "title",
    },
    {
      title: intl.formatMessage({ id: "table.column.year" }),
      dataIndex: "year",
    },
    {
      title: intl.formatMessage({ id: "table.column.type" }),
      dataIndex: "type",
    },
  ];

  const { isLoading, appendData } = useApi<{ results: MovieSearchResult[] }>({
    request: {
      url: "/api/movies/search",
      disableOnMount: true,
    },
    onSuccess: (response) => {
      setData(response.results);
      setHasSearched(true);
      refetchRecent();
    },
    onError: () => message.error(intl.formatMessage({ id: "search.error" })),
  });

  const { data: recentData, refetch: refetchRecent } = useApi<{
    queries: string[];
  }>({
    request: {
      url: "/api/searches/recent",
    },
  });

  const handleSearch = (query: string) => {
    appendData({ q: query });
  };

  const handleTagClick = (query: string) => {
    form.setFieldsValue({ query });
    handleSearch(query);
  };

  return (
    <Layout>
      <Form form={form}>
        <Form.Item name="query" noStyle>
          <SearchInput
            placeholder={intl.formatMessage({ id: "search.placeholder" })}
            onSearch={handleSearch}
            enterButton
          />
        </Form.Item>
      </Form>
      {(recentData?.queries ?? []).length > 0 && (
        <RecentTags gap={8} wrap>
          {recentData!.queries.map((query) => (
            <Tag
              key={crypto.randomUUID()}
              onClick={() => handleTagClick(query)}
            >
              {query}
            </Tag>
          ))}
        </RecentTags>
      )}
      {hasSearched && data.length === 0 && (
        <Typography.Text type="secondary">
          {intl.formatMessage({ id: "search.no_results" })}
        </Typography.Text>
      )}
      {data.length > 0 && (
        <TableWrapper>
          <Table
            columns={columns}
            dataSource={data}
            loading={isLoading}
            rowKey="imdb_id"
            rowClassName="clickable-row"
            pagination={{ pageSize: 10 }}
            onRow={(record) => ({
              onClick: () => navigate(`/movies/${record.imdb_id}`),
            })}
          />
        </TableWrapper>
      )}
    </Layout>
  );
};

export default MoviesPage;
