<?php

declare(strict_types=1);

namespace App\DTOs;

readonly class MovieSearchResultDto
{
    public function __construct(
        public string $imdbId,
        public string $title,
        public string $year,
        public string $type,
        public string $poster,
    ) {}

    /** @param array<string, mixed> $data */
    public static function fromOmdb(array $data): self
    {
        return new self(
            imdbId: $data['imdbID'],
            title: $data['Title'],
            year: $data['Year'],
            type: $data['Type'],
            poster: $data['Poster'],
        );
    }

    /** @return array<string, string> */
    public function toArray(): array
    {
        return [
            'imdb_id' => $this->imdbId,
            'title' => $this->title,
            'year' => $this->year,
            'type' => $this->type,
            'poster' => $this->poster,
        ];
    }
}
