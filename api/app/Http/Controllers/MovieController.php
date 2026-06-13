<?php

declare(strict_types=1);

namespace App\Http\Controllers;

use App\Exceptions\OmdbNotFoundException;
use App\Exceptions\OmdbServiceException;
use App\Http\Requests\SearchMovieRequest;
use App\Services\OmdbService;
use App\Services\SearchQueryService;
use Illuminate\Http\JsonResponse;

class MovieController extends Controller
{
    public function __construct(
        private readonly OmdbService $omdbService,
        private readonly SearchQueryService $searchQueriesService,
    ) {}

    public function search(SearchMovieRequest $request): JsonResponse
    {
        $query = $request->string('q')->toString();

        try {
            $results = $this->omdbService->search($query);
        } catch (OmdbNotFoundException) {
            return response()->json(['results' => []]);
        } catch (OmdbServiceException $e) {
            return response()->json(['message' => $e->getMessage()], 502);
        }

        $this->searchQueriesService->record($query);

        return response()->json([
            'results' => array_map(fn ($dto) => $dto->toArray(), $results),
        ]);
    }

    public function show(string $imdbId): JsonResponse
    {
        try {
            $movie = $this->omdbService->find($imdbId);
        } catch (OmdbNotFoundException $e) {
            return response()->json(['message' => $e->getMessage()], 404);
        } catch (OmdbServiceException $e) {
            return response()->json(['message' => $e->getMessage()], 502);
        }

        return response()->json($movie->toArray());
    }
}
