<?php

use App\Http\Resources\UserResource;
use Illuminate\Http\Request;
use Illuminate\Support\Facades\Route;

/*
|--------------------------------------------------------------------------
| API Routes
|--------------------------------------------------------------------------
|
| The SPA authenticates through Sanctum's stateful (cookie based) flow.
| The /me endpoint returns the currently authenticated user.
|
*/

Route::get('/me', function (Request $request) {
    return new UserResource($request->user());
})->middleware('auth:sanctum')->name('api.me');
