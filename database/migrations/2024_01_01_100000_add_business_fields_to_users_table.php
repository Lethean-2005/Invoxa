<?php

use Illuminate\Database\Migrations\Migration;
use Illuminate\Database\Schema\Blueprint;
use Illuminate\Support\Facades\Schema;

return new class extends Migration
{
    public function up(): void
    {
        Schema::table('users', function (Blueprint $table) {
            $table->string('business_name', 255)->nullable();
            $table->text('business_address')->nullable();
            $table->string('business_phone', 50)->nullable();
            $table->string('business_logo', 255)->nullable();
            $table->string('stripe_connect_id', 255)->nullable();
            $table->boolean('stripe_connect_onboarded')->default(false);
            $table->string('invoice_prefix', 10)->default('INV');
            $table->unsignedInteger('next_invoice_number')->default(1);
            $table->decimal('default_tax_rate', 5, 2)->default(0);
            $table->string('default_currency', 3)->default('USD');
        });
    }

    public function down(): void
    {
        Schema::table('users', function (Blueprint $table) {
            $table->dropColumn([
                'business_name',
                'business_address',
                'business_phone',
                'business_logo',
                'stripe_connect_id',
                'stripe_connect_onboarded',
                'invoice_prefix',
                'next_invoice_number',
                'default_tax_rate',
                'default_currency',
            ]);
        });
    }
};
