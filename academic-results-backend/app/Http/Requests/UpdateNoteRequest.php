<?php

namespace App\Http\Requests;

use Illuminate\Foundation\Http\FormRequest;

class UpdateNoteRequest extends FormRequest
{
    public function authorize(): bool
    {
        return true;
    }

    public function rules(): array
    {
        return [
            'evaluation_id' => 'sometimes|exists:evaluations,id',
            'inscription_id' => 'sometimes|exists:inscriptions,id',
            'valeur' => 'sometimes|numeric|min:0|max:20'
        ];
    }
}