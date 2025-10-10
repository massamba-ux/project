<?php

namespace App\Http\Requests;

use Illuminate\Foundation\Http\FormRequest;

class StoreEvaluationRequest extends FormRequest
{
    public function authorize(): bool
    {
        return true;
    }

    public function rules(): array
    {
        return [
            'titre' => 'required|string|max:255',
            'date' => 'required|date',
            'matiere_id' => 'required|exists:matieres,id',
            'user_id' => 'required|exists:users,id'
        ];
    }
}