<?php

namespace App\Http\Middleware;

use Illuminate\Foundation\Http\Middleware\TrimStrings as Middleware;

class TrimStrings extends Middleware
{
    /**
     * Les champs à ne pas tronquer.
     */
    protected $except = [
        //
    ];
}
