<?php

declare(strict_types=1);

namespace Tests\Unit\DTOs;

use App\DTOs\MovieDetailDto;
use PHPUnit\Framework\TestCase;

class MovieDetailDtoTest extends TestCase
{
    public function test_from_omdb_and_to_array_map_fields_correctly(): void
    {
        $dto = MovieDetailDto::fromOmdb([
            'imdbID' => 'tt8936646',
            'Title' => 'Extraction',
            'Year' => '2020',
            'Rated' => 'R',
            'Released' => '24 Apr 2020',
            'Runtime' => '116 min',
            'Genre' => 'Action, Thriller',
            'Director' => 'Sam Hargrave',
            'Actors' => 'Chris Hemsworth, Bryon Lerum, Ryder Lerum',
            'Plot' => 'A hardened mercenary\'s mission becomes a soul-searching race to survive when he\'s sent into Bangladesh to rescue a drug lord\'s kidnapped son.',
            'Language' => 'English, Hindi, Bengali',
            'Country' => 'United States',
            'Poster' => 'N/A',
            'imdbRating' => '6.7',
            'imdbVotes' => '265,000',
            'Type' => 'movie',
        ]);

        $this->assertSame([
            'imdb_id' => 'tt8936646',
            'title' => 'Extraction',
            'year' => '2020',
            'rated' => 'R',
            'released' => '24 Apr 2020',
            'runtime' => '116 min',
            'genre' => 'Action, Thriller',
            'director' => 'Sam Hargrave',
            'actors' => 'Chris Hemsworth, Bryon Lerum, Ryder Lerum',
            'plot' => 'A hardened mercenary\'s mission becomes a soul-searching race to survive when he\'s sent into Bangladesh to rescue a drug lord\'s kidnapped son.',
            'language' => 'English, Hindi, Bengali',
            'country' => 'United States',
            'poster' => 'N/A',
            'imdb_rating' => '6.7',
            'imdb_votes' => '265,000',
            'type' => 'movie',
        ], $dto->toArray());
    }
}
