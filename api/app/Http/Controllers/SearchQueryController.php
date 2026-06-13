<?php

declare(strict_types=1);

namespace App\Http\Controllers;

use App\Services\SearchQueryService;
use Illuminate\Http\JsonResponse;

class SearchQueryController extends Controller
{
    public function __construct(private readonly SearchQueryService $searchQueriesService) {}

    public function recent(): JsonResponse
    {
        return response()->json([
            'queries' => $this->searchQueriesService->recent(),
        ]);
    }
}
