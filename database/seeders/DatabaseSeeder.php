<?php

namespace Database\Seeders;

use App\Models\Client;
use App\Models\Invoice;
use App\Models\InvoiceItem;
use App\Models\User;
use App\Services\InvoiceCalculator;
use Illuminate\Database\Console\Seeds\WithoutModelEvents;
use Illuminate\Database\Seeder;

class DatabaseSeeder extends Seeder
{
    use WithoutModelEvents;

    public function run(): void
    {
        $calculator = new InvoiceCalculator();

        $user = User::factory()->create([
            'name' => 'Demo User',
            'email' => 'demo@invoxa.test',
            'business_name' => 'Invoxa Demo Corp',
            'business_address' => "123 Main Street\nSuite 100\nNew York, NY 10001",
            'business_phone' => '+1 (555) 123-4567',
            'invoice_prefix' => 'INV',
            'next_invoice_number' => 11,
            'default_tax_rate' => 10.00,
            'default_currency' => 'USD',
        ]);

        $clients = Client::factory(5)->create([
            'user_id' => $user->id,
        ]);

        $statuses = ['draft', 'sent', 'viewed', 'paid', 'overdue', 'paid', 'sent', 'draft', 'paid', 'overdue'];

        foreach ($statuses as $index => $status) {
            $client = $clients->random();

            $items = [];
            $itemCount = fake()->numberBetween(1, 5);

            for ($i = 0; $i < $itemCount; $i++) {
                $qty = fake()->numberBetween(1, 10);
                $price = fake()->randomFloat(2, 25, 500);
                $items[] = [
                    'description' => fake()->sentence(3),
                    'quantity' => $qty,
                    'unit_price' => $price,
                ];
            }

            $totals = $calculator->calculate($items, 10, 0);

            $invoice = Invoice::factory()
                ->{$status}()
                ->create([
                    'user_id' => $user->id,
                    'client_id' => $client->id,
                    'invoice_number' => sprintf('INV-%04d', $index + 1),
                    'subtotal' => $totals['subtotal'],
                    'tax_rate' => 10,
                    'tax_amount' => $totals['tax_amount'],
                    'total' => $totals['total'],
                ]);

            foreach ($items as $sortOrder => $item) {
                InvoiceItem::factory()->create([
                    'invoice_id' => $invoice->id,
                    'description' => $item['description'],
                    'quantity' => $item['quantity'],
                    'unit_price' => $item['unit_price'],
                    'amount' => round($item['quantity'] * $item['unit_price'], 2),
                    'sort_order' => $sortOrder,
                ]);
            }
        }
    }
}
