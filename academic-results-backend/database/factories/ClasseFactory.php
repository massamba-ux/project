<?php
namespace Database\Factories;

use Illuminate\Database\Eloquent\Factories\Factory;

class ClasseFactory extends Factory
{
    protected $model = \App\Models\Classe::class;

    public function definition()
    {
        return [
            'nom' => $this->faker->randomElement(['Terminale S','Première ES','Seconde']),
            'annee_academique' => '2025',
        ];
    }
}
