<?php

use Illuminate\Database\Migrations\Migration;
use Illuminate\Database\Schema\Blueprint;
use Illuminate\Support\Facades\Schema;

return new class extends Migration
{
    public function up(): void
    {
        Schema::create('notes', function (Blueprint $table) {
            $table->id();
            $table->decimal('valeur', 4, 2); // Ex: 15.50
            $table->foreignId('evaluation_id')->constrained()->onDelete('cascade');
            $table->foreignId('inscription_id')->constrained()->onDelete('cascade');
            $table->timestamps();
            
            // Assure l'unicité d'une note par évaluation et inscription
            $table->unique(['evaluation_id', 'inscription_id']);
        });
    }

    public function down(): void
    {
        Schema::dropIfExists('notes');
    }
};