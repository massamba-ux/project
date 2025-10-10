<?php

namespace App\Http\Controllers;

use App\Models\Matiere;
use App\Http\Requests\StoreMatiereRequest;
use App\Http\Requests\UpdateMatiereRequest;

class MatiereController extends Controller
{
    public function index() {
        return response()->json(Matiere::with('classe')->get());
    }

    public function store(StoreMatiereRequest $req) {
        return response()->json(Matiere::create($req->validated()),201);
    }

    public function show(Matiere $matiere) {
        return response()->json($matiere->load('classe'));
    }

    public function update(UpdateMatiereRequest $req, Matiere $matiere) {
        $matiere->update($req->validated());
        return response()->json($matiere);
    }

    public function destroy(Matiere $matiere) {
        $matiere->delete();
        return response()->json(['message'=>'Deleted']);
    }
}
