<?php

namespace App\Http\Requests;

use Illuminate\Foundation\Http\FormRequest;

class UpdateClasseRequest extends FormRequest
{
    public function authorize(): bool
    {
        // Ici tu peux ajouter une logique d'autorisation spécifique (par ex. uniquement admin)
        return true;
    }

    public function rules(): array
    {
        return [
            'nom' => 'sometimes|string|max:255',
            'annee_academique' => 'sometimes|string|max:20',
        ];
    }
}
