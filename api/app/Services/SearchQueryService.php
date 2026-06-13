<?php

declare(strict_types=1);

namespace App\Services;

use App\Models\SearchQuery;

class SearchQueryService
{
    private const int RECENT_LIMIT = 5;

    public function record(string $query): void
    {
        SearchQuery::query()->create(['query' => $query]);

        SearchQuery::query()->whereNotIn('id',
            SearchQuery::query()
                ->orderByDesc('created_at')
                ->limit(self::RECENT_LIMIT)
                ->select('id'),
        )->delete();
    }

    /** @return string[] */
    public function recent(): array
    {
        return SearchQuery::query()
            ->orderByDesc('created_at')
            ->limit(self::RECENT_LIMIT)
            ->pluck('query')
            ->all();
    }
}
