<?php

namespace Database\Seeders;

use Illuminate\Database\Seeder;
use App\Models\Classe;

class ClasseSeeder extends Seeder
{
    public function run(): void
    {
        Classe::factory()->create(['nom'=>'Terminale S','annee_academique'=>'2025']);
        Classe::factory()->create(['nom'=>'Première ES','annee_academique'=>'2025']);
    }
}
