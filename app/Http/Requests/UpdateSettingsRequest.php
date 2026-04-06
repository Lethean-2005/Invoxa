<?php

namespace App\Http\Requests;

use Illuminate\Foundation\Http\FormRequest;

class UpdateSettingsRequest extends FormRequest
{
    public function authorize(): bool
    {
        return true;
    }

    public function rules(): array
    {
        return [
            'business_name' => ['nullable', 'string', 'max:255'],
            'business_address' => ['nullable', 'string'],
            'business_phone' => ['nullable', 'string', 'max:50'],
            'business_logo' => ['nullable', 'image', 'max:2048'],
            'invoice_prefix' => ['nullable', 'string', 'max:10'],
            'default_tax_rate' => ['nullable', 'numeric', 'min:0', 'max:100'],
            'default_currency' => ['nullable', 'string', 'size:3'],
        ];
    }
}
