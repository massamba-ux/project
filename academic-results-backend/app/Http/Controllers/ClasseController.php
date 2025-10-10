<?php

namespace App\Http\Controllers;

use App\Models\Classe;
use App\Http\Requests\StoreClasseRequest;
use App\Http\Requests\UpdateClasseRequest;

class ClasseController extends Controller
{
    public function index() {
        return response()->json(Classe::all());
    }

    public function store(StoreClasseRequest $req) {
        return response()->json(Classe::create($req->validated()),201);
    }

    public function show(Classe $classe) {
        return response()->json($classe);
    }

    public function update(UpdateClasseRequest $req, Classe $classe) {
        $classe->update($req->validated());
        return response()->json($classe);
    }

    public function destroy(Classe $classe) {
        $classe->delete();
        return response()->json(['message'=>'Deleted']);
    }
}
