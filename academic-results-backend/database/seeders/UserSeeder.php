<?php

namespace Database\Seeders;

use Illuminate\Database\Seeder;
use App\Models\User;

class UserSeeder extends Seeder
{
    public function run(): void
    {
        User::factory()->create([
            'name'=>'Admin',
            'email'=>'admin@test.com',
            'password'=>bcrypt('password'),
            'role'=>'admin'
        ]);

        User::factory()->count(5)->create(['role'=>'enseignant']);
        User::factory()->count(20)->create(['role'=>'etudiant']);
    }
}
