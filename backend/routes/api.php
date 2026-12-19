<?php

use App\Http\Controllers\LivreController;
use Illuminate\Support\Facades\Route;

Route::get('/livres', [LivreController::class, 'index']);
Route::get('/livres/{id}', [LivreController::class, 'show'])->whereNumber('id');
Route::post('/livres', [LivreController::class, 'store']);
Route::put('/livres/{id}', [LivreController::class, 'update'])->whereNumber('id');
Route::patch('/livres/{id}', [LivreController::class, 'update'])->whereNumber('id');
Route::delete('/livres/{id}', [LivreController::class, 'destroy'])->whereNumber('id');