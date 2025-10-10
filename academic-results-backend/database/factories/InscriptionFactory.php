<?php
namespace Database\Factories;

use Illuminate\Database\Eloquent\Factories\Factory;

class InscriptionFactory extends Factory
{
    protected $model = \App\Models\Inscription::class;

    public function definition()
    {
        return [
            'user_id' => \App\Models\User::factory()->state(['role'=>'etudiant']),
            'classe_id' => \App\Models\Classe::factory(),
            'annee_academique' => '2025',
        ];
    }
}
