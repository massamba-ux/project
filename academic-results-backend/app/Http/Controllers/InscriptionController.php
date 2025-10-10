<?php

namespace App\Http\Controllers;

use App\Http\Controllers\Controller;
use Illuminate\Http\Request;
use App\Models\Inscription;

class InscriptionController extends Controller
{
    public function index() {
        return response()->json(Inscription::with(['student','classe'])->get());
    }

    public function store(Request $req) {
        $req->validate([
            'user_id' => 'required|exists:users,id',
            'classe_id' => 'required|exists:classes,id',
            'annee_academique' => 'required|string'
        ]);

        $inscription = Inscription::create($req->only(['user_id','classe_id','annee_academique']));
        return response()->json($inscription, 201);
    }

    public function show(Inscription $inscription) {
        return response()->json($inscription->load(['student','classe','notes']));
    }

    public function update(Request $req, Inscription $inscription) {
        $inscription->update($req->only(['user_id','classe_id','annee_academique']));
        return response()->json($inscription);
    }

    public function destroy(Inscription $inscription) {
        $inscription->delete();
        return response()->json(['message' => 'Deleted']);
    }
}
