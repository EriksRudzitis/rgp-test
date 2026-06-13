<?php

declare(strict_types=1);

namespace App\DTOs;

readonly class MovieDetailDto
{
    public function __construct(
        public string $imdbId,
        public string $title,
        public string $year,
        public string $rated,
        public string $released,
        public string $runtime,
        public string $genre,
        public string $director,
        public string $actors,
        public string $plot,
        public string $language,
        public string $country,
        public string $poster,
        public string $imdbRating,
        public string $imdbVotes,
        public string $type,
    ) {}

    /** @param array<string, mixed> $data */
    public static function fromOmdb(array $data): self
    {
        return new self(
            imdbId: $data['imdbID'],
            title: $data['Title'],
            year: $data['Year'],
            rated: $data['Rated'],
            released: $data['Released'],
            runtime: $data['Runtime'],
            genre: $data['Genre'],
            director: $data['Director'],
            actors: $data['Actors'],
            plot: $data['Plot'],
            language: $data['Language'],
            country: $data['Country'],
            poster: $data['Poster'],
            imdbRating: $data['imdbRating'],
            imdbVotes: $data['imdbVotes'],
            type: $data['Type'],
        );
    }

    /** @return array<string, string> */
    public function toArray(): array
    {
        return [
            'imdb_id' => $this->imdbId,
            'title' => $this->title,
            'year' => $this->year,
            'rated' => $this->rated,
            'released' => $this->released,
            'runtime' => $this->runtime,
            'genre' => $this->genre,
            'director' => $this->director,
            'actors' => $this->actors,
            'plot' => $this->plot,
            'language' => $this->language,
            'country' => $this->country,
            'poster' => $this->poster,
            'imdb_rating' => $this->imdbRating,
            'imdb_votes' => $this->imdbVotes,
            'type' => $this->type,
        ];
    }
}
