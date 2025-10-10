<?php
namespace Database\Factories;

use Illuminate\Database\Eloquent\Factories\Factory;

class MatiereFactory extends Factory
{
    protected $model = \App\Models\Matiere::class;

    public function definition()
    {
        return [
            'nom' => $this->faker->randomElement(['Mathématiques','Physique','Chimie','Histoire']),
            'classe_id' => \App\Models\Classe::factory(),
        ];
    }
}
