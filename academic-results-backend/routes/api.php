<?php

use Illuminate\Support\Facades\Route;
use App\Http\Controllers\AuthController;
use App\Http\Controllers\UserController;
use App\Http\Controllers\ClasseController;
use App\Http\Controllers\MatiereController;
use App\Http\Controllers\InscriptionController;
use App\Http\Controllers\EvaluationController;
use App\Http\Controllers\NoteController;

// ---------------------
// Auth Routes
// ---------------------
Route::post('login', [AuthController::class, 'login']);
Route::post('register', [AuthController::class, 'register']); // optionnel
Route::post('logout', [AuthController::class, 'logout'])->middleware('auth:sanctum');

// ---------------------
// Routes protégées
// ---------------------
Route::middleware('auth:sanctum')->group(function () {

    // Profil de l’utilisateur connecté
    Route::get('/user', function (\Illuminate\Http\Request $request) {
        return response()->json(['user' => $request->user()]);
    });

    // ---------------------
    // ADMIN uniquement
    // Préfixe: /api/admin/*
    // ---------------------
    Route::prefix('admin')->middleware('role:admin')->group(function () {
        Route::apiResource('users', UserController::class);
        Route::apiResource('inscriptions', InscriptionController::class);
    });

    // ---------------------
    // ADMIN + ENSEIGNANT
    // Préfixe: /api/management/*
    // ---------------------
    Route::prefix('management')->middleware('role:admin,enseignant')->group(function () {
        Route::apiResource('classes', ClasseController::class);
        Route::apiResource('matieres', MatiereController::class);
        Route::apiResource('evaluations', EvaluationController::class);
        Route::apiResource('notes', NoteController::class)->except(['index']);
    });

    // Notes pour un étudiant spécifique
    // Accessible par admin, enseignant et étudiant
    Route::get('notes/student/{student_id}', [NoteController::class, 'studentNotes'])
        ->middleware('role:admin,enseignant,etudiant');
});
