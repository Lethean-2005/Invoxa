<?php

namespace App\Services;

use App\Models\User;
use Illuminate\Support\Facades\DB;

class InvoiceNumberGenerator
{
    public function generate(User $user): string
    {
        return DB::transaction(function () use ($user) {
            $lockedUser = User::where('id', $user->id)->lockForUpdate()->first();

            $number = $lockedUser->next_invoice_number;
            $prefix = $lockedUser->invoice_prefix;

            $lockedUser->increment('next_invoice_number');

            return sprintf('%s-%04d', $prefix, $number);
        });
    }
}
