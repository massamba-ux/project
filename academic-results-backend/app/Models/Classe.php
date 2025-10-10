<?php
namespace App\Models;

use Illuminate\Database\Eloquent\Factories\HasFactory;
use Illuminate\Database\Eloquent\Model;

class Classe extends Model
{
    use HasFactory;

    protected $fillable = [
        'nom',
        'annee_academique',
    ];

    public function matieres()
    {
        return $this->hasMany(Matiere::class);
    }

    public function inscriptions()
    {
        return $this->hasMany(Inscription::class);
    }
}
