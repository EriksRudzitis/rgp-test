import { Descriptions, Flex, Spin, Typography } from "antd";
import { useIntl } from "react-intl";
import { useParams } from "react-router-dom";
import Layout from "~/components/layout";
import useApi from "~/hooks/useApi";
import { Poster } from "./styles";

interface MovieDetail {
  imdb_id: string;
  title: string;
  year: string;
  rated: string;
  released: string;
  runtime: string;
  genre: string;
  director: string;
  actors: string;
  plot: string;
  language: string;
  country: string;
  poster: string;
  imdb_rating: string;
  imdb_votes: string;
  type: string;
}

const MovieDetailPage = () => {
  const { imdbId } = useParams<{ imdbId: string }>();
  const intl = useIntl();

  const { data, isLoading } = useApi<MovieDetail>({
    request: {
      url: `/api/movies/${imdbId}`,
    },
  });

  return (
    <Layout showBack>
      {isLoading && <Spin size="large" />}
      {!isLoading && !data && (
        <Typography.Text type="secondary">
          {intl.formatMessage({ id: "movie.not_found" })}
        </Typography.Text>
      )}
      {!isLoading && data && (
        <Flex gap={32}>
          {data.poster && data.poster !== "N/A" && (
            <Poster src={data.poster} alt={data.title} />
          )}
          <Descriptions title={data.title} column={1} bordered>
            <Descriptions.Item
              label={intl.formatMessage({ id: "detail.year" })}
            >
              {data.year}
            </Descriptions.Item>
            <Descriptions.Item
              label={intl.formatMessage({ id: "detail.rated" })}
            >
              {data.rated}
            </Descriptions.Item>
            <Descriptions.Item
              label={intl.formatMessage({ id: "detail.released" })}
            >
              {data.released}
            </Descriptions.Item>
            <Descriptions.Item
              label={intl.formatMessage({ id: "detail.runtime" })}
            >
              {data.runtime}
            </Descriptions.Item>
            <Descriptions.Item
              label={intl.formatMessage({ id: "detail.genre" })}
            >
              {data.genre}
            </Descriptions.Item>
            <Descriptions.Item
              label={intl.formatMessage({ id: "detail.director" })}
            >
              {data.director}
            </Descriptions.Item>
            <Descriptions.Item
              label={intl.formatMessage({ id: "detail.actors" })}
            >
              {data.actors}
            </Descriptions.Item>
            <Descriptions.Item
              label={intl.formatMessage({ id: "detail.language" })}
            >
              {data.language}
            </Descriptions.Item>
            <Descriptions.Item
              label={intl.formatMessage({ id: "detail.country" })}
            >
              {data.country}
            </Descriptions.Item>
            <Descriptions.Item
              label={intl.formatMessage({ id: "detail.imdb_rating" })}
            >
              {data.imdb_rating}
            </Descriptions.Item>
            <Descriptions.Item
              label={intl.formatMessage({ id: "detail.imdb_votes" })}
            >
              {data.imdb_votes}
            </Descriptions.Item>
            <Descriptions.Item
              label={intl.formatMessage({ id: "detail.plot" })}
            >
              {data.plot}
            </Descriptions.Item>
          </Descriptions>
        </Flex>
      )}
    </Layout>
  );
};

export default MovieDetailPage;
