<?php

use Illuminate\Support\Facades\Route;
use Inertia\Inertia;

Route::get('/', function () {
    // If the user is authenticated, show dashboard/home page.
    // Otherwise redirect to the login page so first-time visitors land there.
    return redirect()->route('dashboard');
})->name('home');

Route::get('dashboard', function () {
    return Inertia::render('dashboard');
})->name('dashboard');
Route::get('/about', function () {
    return Inertia::render('about');
})->name('about');
Route::get('/creatives', function () {
    return Inertia::render('creatives');
})->name('creatives');
require __DIR__.'/settings.php';
require __DIR__.'/auth.php';
