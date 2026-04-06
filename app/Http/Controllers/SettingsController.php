<?php

namespace App\Http\Controllers;

use App\Http\Requests\UpdateSettingsRequest;
use Illuminate\Http\RedirectResponse;
use Illuminate\Http\Request;
use Inertia\Inertia;
use Inertia\Response;

class SettingsController extends Controller
{
    public function edit(Request $request): Response
    {
        return Inertia::render('Settings/Edit', [
            'user' => $request->user()->only([
                'business_name',
                'business_address',
                'business_phone',
                'business_logo',
                'invoice_prefix',
                'default_tax_rate',
                'default_currency',
                'stripe_connect_onboarded',
                'stripe_connect_id',
            ]),
        ]);
    }

    public function update(UpdateSettingsRequest $request): RedirectResponse
    {
        $validated = $request->validated();
        $user = $request->user();

        if ($request->hasFile('business_logo')) {
            $path = $request->file('business_logo')->store('logos', 'public');
            $validated['business_logo'] = $path;
        }

        // Remove the file from validated data if it wasn't uploaded
        unset($validated['business_logo_file']);

        $user->update(array_filter($validated, fn ($value) => $value !== null));

        return redirect()->route('settings.edit')
            ->with('success', 'Settings updated successfully.');
    }
}
