<?php

namespace Database\Seeders;

use Illuminate\Database\Seeder;
use App\Models\Evaluation;

class EvaluationSeeder extends Seeder
{
    public function run(): void
    {
        Evaluation::factory()->create([
            'titre'=>'DS1 Math',
            'date'=>'2025-06-01',
            'matiere_id'=>1,
            'user_id'=>2
        ]);
    }
}
