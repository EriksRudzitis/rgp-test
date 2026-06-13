<?php

declare(strict_types=1);

namespace Tests\Unit\DTOs;

use App\DTOs\MovieSearchResultDto;
use PHPUnit\Framework\TestCase;

class MovieSearchResultDtoTest extends TestCase
{
    public function test_from_omdb_and_to_array_map_fields_correctly(): void
    {
        $dto = MovieSearchResultDto::fromOmdb([
            'imdbID' => 'tt8936646',
            'Title' => 'Extraction',
            'Year' => '2020',
            'Type' => 'movie',
            'Poster' => 'N/A',
        ]);

        $this->assertSame([
            'imdb_id' => 'tt8936646',
            'title' => 'Extraction',
            'year' => '2020',
            'type' => 'movie',
            'poster' => 'N/A',
        ], $dto->toArray());
    }
}
