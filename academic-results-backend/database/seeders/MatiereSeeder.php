<?php

namespace Database\Seeders;

use Illuminate\Database\Seeder;
use App\Models\Matiere;

class MatiereSeeder extends Seeder
{
    public function run(): void
    {
        Matiere::factory()->create(['nom'=>'Mathématiques','classe_id'=>1]);
        Matiere::factory()->create(['nom'=>'Physique','classe_id'=>1]);
    }
}
