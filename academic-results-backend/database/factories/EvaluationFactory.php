<?php
namespace Database\Factories;

use Illuminate\Database\Eloquent\Factories\Factory;

class EvaluationFactory extends Factory
{
    protected $model = \App\Models\Evaluation::class;

    public function definition()
    {
        return [
            'titre' => 'DS '.$this->faker->numberBetween(1,5),
            'date' => $this->faker->date(),
            'matiere_id' => \App\Models\Matiere::factory(),
            'user_id' => \App\Models\User::factory()->state(['role'=>'enseignant']),
        ];
    }
}
