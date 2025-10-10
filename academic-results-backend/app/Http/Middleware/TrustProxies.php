<?php

namespace App\Http\Middleware;

use Illuminate\Http\Middleware\TrustProxies as Middleware;
use Illuminate\Http\Request;

class TrustProxies extends Middleware
{
    /**
     * Les proxies autorisés.
     */
    protected $proxies = '*';

    /**
     * Types de headers à utiliser pour les proxies.
     */
    protected $headers = Request::HEADER_X_FORWARDED_ALL;
}
