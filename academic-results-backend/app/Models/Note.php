<?php
namespace App\Models;

use Illuminate\Database\Eloquent\Factories\HasFactory;
use Illuminate\Database\Eloquent\Model;

class Note extends Model
{
    use HasFactory;

    protected $fillable = [
        'evaluation_id',
        'inscription_id',
        'valeur',
    ];

    public function evaluation()
    {
        return $this->belongsTo(Evaluation::class);
    }

    public function inscription()
    {
        return $this->belongsTo(Inscription::class);
    }
}
