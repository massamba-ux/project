<?php

namespace App\Http\Requests;

use Illuminate\Foundation\Http\FormRequest;

class StoreMatiereRequest extends FormRequest
{
    public function authorize(): bool
    {
        // Autorise tous les utilisateurs connectés
        return true;
    }

    public function rules(): array
    {
        return [
            'nom' => 'required|string|max:255',
            'classe_id' => 'required|exists:classes,id',
        ];
    }
}
