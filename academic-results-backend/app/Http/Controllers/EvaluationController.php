<?php

namespace App\Http\Controllers;

use App\Models\Evaluation;
use App\Http\Requests\StoreEvaluationRequest;
use App\Http\Requests\UpdateEvaluationRequest;

class EvaluationController extends Controller
{
    public function index() {
        return response()->json(Evaluation::with(['matiere','enseignant'])->get());
    }

    public function store(StoreEvaluationRequest $req) {
        return response()->json(Evaluation::create($req->validated()),201);
    }

    public function show(Evaluation $evaluation) {
        return response()->json($evaluation->load(['matiere','enseignant','notes']));
    }

    public function update(UpdateEvaluationRequest $req, Evaluation $evaluation) {
        $evaluation->update($req->validated());
        return response()->json($evaluation);
    }

    public function destroy(Evaluation $evaluation) {
        $evaluation->delete();
        return response()->json(['message'=>'Deleted']);
    }
}
