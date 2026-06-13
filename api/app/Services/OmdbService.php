<?php

declare(strict_types=1);

namespace App\Services;

use App\DTOs\MovieDetailDto;
use App\DTOs\MovieSearchResultDto;
use App\Http\Clients\OmdbClient;

class OmdbService
{
    public function __construct(private readonly OmdbClient $ombdClient) {}

    /** @return MovieSearchResultDto[] */
    public function search(string $query): array
    {
        $data = $this->ombdClient->request(['s' => $query, 'type' => 'movie']);

        return array_map(
            fn (array $item) => MovieSearchResultDto::fromOmdb($item),
            $data['Search'] ?? [],
        );
    }

    public function find(string $imdbId): MovieDetailDto
    {
        $data = $this->ombdClient->request(['i' => $imdbId, 'plot' => 'full']);

        return MovieDetailDto::fromOmdb($data);
    }
}
