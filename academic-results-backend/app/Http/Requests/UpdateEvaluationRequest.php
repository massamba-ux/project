<?php

namespace App\Http\Requests;

use Illuminate\Foundation\Http\FormRequest;

class UpdateEvaluationRequest extends FormRequest
{
    public function authorize(): bool
    {
        return true;
    }

    public function rules(): array
    {
        return [
            'titre' => 'sometimes|string|max:255',
            'date' => 'sometimes|date',
            'matiere_id' => 'sometimes|exists:matieres,id',
            'user_id' => 'sometimes|exists:users,id'
        ];
    }
}