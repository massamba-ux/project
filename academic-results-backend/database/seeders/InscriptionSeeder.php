<?php

namespace Database\Seeders;

use Illuminate\Database\Seeder;
use App\Models\Inscription;

class InscriptionSeeder extends Seeder
{
    public function run(): void
    {
        Inscription::factory()->create([
            'user_id'=>6, // un étudiant créé par UserSeeder
            'classe_id'=>1,
            'annee_academique'=>'2025'
        ]);
    }
}
