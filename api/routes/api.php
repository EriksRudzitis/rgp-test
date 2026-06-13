<?php

declare(strict_types=1);

use App\Http\Controllers\MovieController;
use App\Http\Controllers\SearchQueryController;
use Illuminate\Support\Facades\Route;

Route::middleware('throttle:movies')->group(function () {
    Route::get('/movies/search', [MovieController::class, 'search']);
    Route::get('/movies/{imdbId}', [MovieController::class, 'show']);
});

Route::get('/searches/recent', [SearchQueryController::class, 'recent']);
