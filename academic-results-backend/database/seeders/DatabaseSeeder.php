<?php
namespace Database\Seeders;

use Illuminate\Database\Seeder;
use App\Models\User;
use App\Models\Classe;
use App\Models\Matiere;
use App\Models\Inscription;
use App\Models\Evaluation;
use App\Models\Note;

class DatabaseSeeder extends Seeder
{
    public function run()
    {
        // Admin
        User::factory()->create([
            'name'=>'Admin',
            'email'=>'admin@test.com',
            'password'=>bcrypt('password'),
            'role'=>'admin'
        ]);

        // Enseignants
        $enseignants = User::factory()->count(5)->state(['role'=>'enseignant'])->create();

        // Classes
        $classes = Classe::factory()->count(3)->create();

        // Matières
        foreach($classes as $classe){
            Matiere::factory()->count(4)->create(['classe_id'=>$classe->id]);
        }

        // Étudiants et inscriptions
        $etudiants = User::factory()->count(30)->state(['role'=>'etudiant'])->create();
        foreach($etudiants as $index => $etudiant){
            $classe = $classes[$index % count($classes)];
            Inscription::factory()->create([
                'user_id'=>$etudiant->id,
                'classe_id'=>$classe->id,
                'annee_academique'=>'2025'
            ]);
        }

        // Évaluations
        foreach($classes as $classe){
            foreach($classe->matieres as $matiere){
                foreach($enseignants as $prof){
                    Evaluation::factory()->count(2)->create([
                        'matiere_id'=>$matiere->id,
                        'user_id'=>$prof->id
                    ]);
                }
            }
        }

        // Notes
        $inscriptions = Inscription::all();
        $evaluations = Evaluation::all();
        foreach($inscriptions as $inscription){
            foreach($evaluations as $eval){
                if($eval->matiere->classe_id === $inscription->classe_id){
                    Note::factory()->create([
                        'inscription_id'=>$inscription->id,
                        'evaluation_id'=>$eval->id
                    ]);
                }
            }
        }
    }
}
