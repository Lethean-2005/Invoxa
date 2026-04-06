<?php

namespace Database\Factories;

use App\Models\Client;
use App\Models\Invoice;
use App\Models\User;
use Illuminate\Database\Eloquent\Factories\Factory;
use Illuminate\Support\Str;

/** @extends Factory<Invoice> */
class InvoiceFactory extends Factory
{
    protected $model = Invoice::class;

    public function definition(): array
    {
        $subtotal = fake()->randomFloat(2, 100, 10000);
        $taxRate = fake()->randomElement([0, 5, 10, 15, 20]);
        $discountAmount = fake()->randomElement([0, 0, 0, 50, 100, 200]);
        $taxAmount = round(($subtotal - $discountAmount) * ($taxRate / 100), 2);
        $total = round($subtotal - $discountAmount + $taxAmount, 2);

        return [
            'user_id' => User::factory(),
            'client_id' => Client::factory(),
            'invoice_number' => 'INV-' . str_pad(fake()->unique()->numberBetween(1, 9999), 4, '0', STR_PAD_LEFT),
            'status' => 'draft',
            'issue_date' => now()->toDateString(),
            'due_date' => now()->addDays(30)->toDateString(),
            'subtotal' => $subtotal,
            'tax_rate' => $taxRate,
            'tax_amount' => max(0, $taxAmount),
            'discount_amount' => $discountAmount,
            'total' => max(0, $total),
            'currency' => 'USD',
            'notes' => fake()->optional(0.5)->sentence(),
            'terms' => fake()->optional(0.3)->sentence(),
            'public_token' => Str::random(64),
        ];
    }

    public function draft(): static
    {
        return $this->state(fn () => ['status' => 'draft']);
    }

    public function sent(): static
    {
        return $this->state(fn () => [
            'status' => 'sent',
            'sent_at' => now()->subDays(fake()->numberBetween(1, 14)),
        ]);
    }

    public function viewed(): static
    {
        return $this->state(fn () => [
            'status' => 'viewed',
            'sent_at' => now()->subDays(fake()->numberBetween(7, 21)),
        ]);
    }

    public function paid(): static
    {
        return $this->state(fn () => [
            'status' => 'paid',
            'sent_at' => now()->subDays(fake()->numberBetween(14, 30)),
            'paid_at' => now()->subDays(fake()->numberBetween(1, 7)),
        ]);
    }

    public function overdue(): static
    {
        return $this->state(fn () => [
            'status' => 'overdue',
            'sent_at' => now()->subDays(fake()->numberBetween(30, 60)),
            'due_date' => now()->subDays(fake()->numberBetween(1, 30)),
        ]);
    }

    public function cancelled(): static
    {
        return $this->state(fn () => ['status' => 'cancelled']);
    }
}
