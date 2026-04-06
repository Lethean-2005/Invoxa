<?php

namespace App\Providers;

use App\Events\InvoiceOverdue;
use App\Events\InvoicePaid;
use App\Events\InvoiceSent;
use App\Listeners\GenerateInvoicePdf;
use App\Listeners\LogInvoicePaidActivity;
use App\Listeners\LogInvoiceSentActivity;
use App\Listeners\LogOverdueActivity;
use App\Listeners\SendInvoiceEmail;
use App\Listeners\SendPaymentReceivedEmail;
use App\Models\Client;
use App\Models\Invoice;
use App\Policies\ClientPolicy;
use App\Policies\InvoicePolicy;
use Illuminate\Support\Facades\Event;
use Illuminate\Support\Facades\Gate;
use Illuminate\Support\Facades\Vite;
use Illuminate\Support\ServiceProvider;

class AppServiceProvider extends ServiceProvider
{
    /**
     * Register any application services.
     */
    public function register(): void
    {
        //
    }

    /**
     * Bootstrap any application services.
     */
    public function boot(): void
    {
        Vite::prefetch(concurrency: 3);

        // Register policies
        Gate::policy(Client::class, ClientPolicy::class);
        Gate::policy(Invoice::class, InvoicePolicy::class);

        // Register event listeners
        Event::listen(InvoiceSent::class, [
            SendInvoiceEmail::class,
            LogInvoiceSentActivity::class,
        ]);

        Event::listen(InvoicePaid::class, [
            SendPaymentReceivedEmail::class,
            LogInvoicePaidActivity::class,
            GenerateInvoicePdf::class,
        ]);

        Event::listen(InvoiceOverdue::class, [
            LogOverdueActivity::class,
        ]);
    }
}
