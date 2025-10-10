<?php

namespace App\Http\Controllers;

use App\Models\Note;
use App\Http\Requests\StoreNoteRequest;
use App\Http\Requests\UpdateNoteRequest;

class NoteController extends Controller
{
    public function index() {
        return response()->json(Note::with(['inscription.student','evaluation.matiere'])->get());
    }

    public function store(StoreNoteRequest $req) {
        return response()->json(Note::create($req->validated()),201);
    }

    public function show(Note $note) {
        return response()->json($note->load(['inscription.student','evaluation.matiere']));
    }

    public function update(UpdateNoteRequest $req, Note $note) {
        $note->update($req->validated());
        return response()->json($note);
    }

    public function destroy(Note $note) {
        $note->delete();
        return response()->json(['message'=>'Deleted']);
    }
}
