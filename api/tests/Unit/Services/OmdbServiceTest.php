<?php

declare(strict_types=1);

namespace Tests\Unit\Services;

use App\DTOs\MovieDetailDto;
use App\DTOs\MovieSearchResultDto;
use App\Exceptions\OmdbNotFoundException;
use App\Http\Clients\OmdbClient;
use App\Services\OmdbService;
use PHPUnit\Framework\TestCase;

class OmdbServiceTest extends TestCase
{
    public function test_search_returns_array_of_dtos(): void
    {
        $client = $this->createMock(OmdbClient::class);
        $client->method('request')
            ->with(['s' => 'extraction', 'type' => 'movie'])
            ->willReturn([
                'Search' => [[
                    'imdbID' => 'tt8936646',
                    'Title' => 'Extraction',
                    'Year' => '2020',
                    'Type' => 'movie',
                    'Poster' => 'N/A',
                ]],
            ]);

        $results = (new OmdbService($client))->search('extraction');

        $this->assertCount(1, $results);
        $this->assertInstanceOf(MovieSearchResultDto::class, $results[0]);
        $this->assertSame('tt8936646', $results[0]->imdbId);
    }

    public function test_find_returns_detail_dto(): void
    {
        $client = $this->createMock(OmdbClient::class);
        $client->method('request')
            ->with(['i' => 'tt8936646', 'plot' => 'full'])
            ->willReturn([
                'imdbID' => 'tt8936646',
                'Title' => 'Extraction',
                'Year' => '2020',
                'Rated' => 'R',
                'Released' => '24 Apr 2020',
                'Runtime' => '116 min',
                'Genre' => 'Action, Thriller',
                'Director' => 'Sam Hargrave',
                'Actors' => 'Chris Hemsworth, Bryon Lerum, Ryder Lerum',
                'Plot' => 'A hardened mercenary\'s mission.',
                'Language' => 'English, Hindi, Bengali',
                'Country' => 'United States',
                'Poster' => 'N/A',
                'imdbRating' => '6.7',
                'imdbVotes' => '265,000',
                'Type' => 'movie',
            ]);

        $result = (new OmdbService($client))->find('tt8936646');

        $this->assertInstanceOf(MovieDetailDto::class, $result);
        $this->assertSame('tt8936646', $result->imdbId);
        $this->assertSame('Extraction', $result->title);
    }

    public function test_search_propagates_client_exceptions(): void
    {
        $client = $this->createMock(OmdbClient::class);
        $client->method('request')->willThrowException(new OmdbNotFoundException('Movie not found!'));

        $this->expectException(OmdbNotFoundException::class);
        (new OmdbService($client))->search('xyzxyz');
    }
}
