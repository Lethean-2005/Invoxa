<?php

namespace App\Listeners;

use App\Events\InvoicePaid;
use App\Services\PdfGenerator;

class GenerateInvoicePdf
{
    public function __construct(
        protected PdfGenerator $pdfGenerator,
    ) {}

    public function handle(InvoicePaid $event): void
    {
        $this->pdfGenerator->generate($event->invoice);
    }
}
