<?php

namespace App\Http\Requests;

use Illuminate\Foundation\Http\FormRequest;

class StoreNoteRequest extends FormRequest
{
    public function authorize(): bool
    {
        return true;
    }

    public function rules(): array
    {
        return [
            'evaluation_id' => 'required|exists:evaluations,id',
            'inscription_id' => 'required|exists:inscriptions,id',
            'valeur' => 'required|numeric|min:0|max:20'
        ];
    }
}