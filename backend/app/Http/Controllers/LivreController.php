<?php

namespace App\Http\Controllers;

use App\Models\Livre;
use Illuminate\Http\JsonResponse;
use Illuminate\Http\Request;

class LivreController extends Controller
{
    public function index(): JsonResponse
    {
        $livres = Livre::query()
            ->orderBy('id')
            ->get(['id', 'titre', 'auteur', 'prix', 'quantite']);

        return response()->json($livres);
    }

    public function show(int $id): JsonResponse
    {
        $livre = Livre::query()->findOrFail(
            $id,
            ['id', 'titre', 'auteur', 'prix', 'quantite']
        );

        return response()->json($livre);
    }
    public function store(Request $request): JsonResponse
    {
        $donnees = $request->validate([
            'titre' => ['required', 'string', 'max:255'],
            'auteur' => ['required', 'string', 'max:150'],
            'prix' => ['required', 'numeric', 'min:0', 'max:99999999.99', 'decimal:0,2'],
            'quantite' => ['required', 'integer', 'min:0', 'max:4294967295'],
        ]);

        $livre = Livre::create($donnees);

        return response()->json(
            $livre->only(['id', 'titre', 'auteur', 'prix', 'quantite']),
            201
        );
    }
    public function update(Request $request, int $id): JsonResponse
    {
        $livre = Livre::query()->findOrFail($id);
        $presence = $request->isMethod('patch') ? 'sometimes' : 'required';

        $donnees = $request->validate([
    'titre' => [$presence, 'required', 'string', 'max:255'],
    'auteur' => [$presence, 'required', 'string', 'max:150'],
    'prix' => [$presence, 'required', 'numeric', 'min:0', 'max:99999999.99', 'decimal:0,2'],
    'quantite' => [$presence, 'required', 'integer', 'min:0', 'max:4294967295'],
]);

        $livre->update($donnees);

        return response()->json(
            $livre->refresh()->only(['id', 'titre', 'auteur', 'prix', 'quantite'])
        );
    }
    public function destroy(int $id): \Illuminate\Http\Response
    {
        $livre = Livre::query()->findOrFail($id);
        $livre->delete();

        return response()->noContent();
    }
}