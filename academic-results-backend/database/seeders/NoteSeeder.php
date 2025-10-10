<?php

namespace Database\Seeders;

use Illuminate\Database\Seeder;
use App\Models\Note;

class NoteSeeder extends Seeder
{
    public function run(): void
    {
        Note::factory()->create([
            'evaluation_id'=>1,
            'inscription_id'=>1,
            'valeur'=>15.5
        ]);
    }
}
