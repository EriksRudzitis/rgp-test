<?php

declare(strict_types=1);

namespace App\Http\Clients;

use App\Exceptions\OmdbNotFoundException;
use App\Exceptions\OmdbServiceException;
use Illuminate\Http\Client\RequestException;
use Illuminate\Support\Facades\Http;
use Illuminate\Support\Facades\Log;

class OmdbClient
{
    private string $apiKey;

    private string $baseUrl;

    public function __construct()
    {
        $this->apiKey = config('services.omdb.key');
        $this->baseUrl = config('services.omdb.url');
    }

    /**
     * @param  array<string, mixed>  $params
     * @return array<string, mixed>
     */
    public function request(array $params): array
    {
        try {
            $data = Http::get($this->baseUrl, array_merge(['apikey' => $this->apiKey], $params))
                ->throw()
                ->json();
        } catch (RequestException $e) {
            Log::error('OMDB HTTP error', [
                'status' => $e->response->status(),
                'body' => $e->response->body(),
                'params' => $params,
            ]);

            throw new OmdbServiceException('OMDB service unavailable.');
        }

        if (($data['Response'] ?? 'False') === 'False') {
            Log::warning('OMDB returned error response', [
                'error' => $data['Error'] ?? 'unknown',
                'params' => $params,
            ]);

            throw new OmdbNotFoundException($data['Error'] ?? 'OMDB request failed.');
        }

        return $data;
    }
}
