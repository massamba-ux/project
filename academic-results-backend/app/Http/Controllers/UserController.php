<?php

namespace App\Http\Controllers;

use App\Models\User;
use App\Http\Requests\StoreUserRequest;
use App\Http\Requests\UpdateUserRequest;

class UserController extends Controller
{
    public function index() {
        return response()->json(User::all());
    }

    public function store(StoreUserRequest $req) {
        $user = User::create(array_merge(
            $req->validated(),
            ['password'=>bcrypt($req->password)]
        ));
        return response()->json($user,201);
    }

    public function show(User $user) {
        return response()->json($user);
    }

    public function update(UpdateUserRequest $req, User $user) {
        $data = $req->validated();
        if(isset($data['password'])) $data['password']=bcrypt($data['password']);
        $user->update($data);
        return response()->json($user);
    }

    public function destroy(User $user) {
        $user->delete();
        return response()->json(['message'=>'Deleted']);
    }
}
