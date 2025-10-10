<?php
namespace Database\Factories;

use Illuminate\Database\Eloquent\Factories\Factory;

class NoteFactory extends Factory
{
    protected $model = \App\Models\Note::class;

    public function definition()
    {
        return [
            'evaluation_id' => \App\Models\Evaluation::factory(),
            'inscription_id' => \App\Models\Inscription::factory(),
            'valeur' => $this->faker->randomFloat(2,0,20),
        ];
    }
}
