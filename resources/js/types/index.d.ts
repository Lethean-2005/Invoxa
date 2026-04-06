export interface User {
    id: number;
    name: string;
    email: string;
    email_verified_at?: string;
    business_name?: string;
    business_address?: string;
    business_phone?: string;
    business_logo?: string;
    stripe_connect_id?: string;
    stripe_connect_onboarded?: boolean;
    invoice_prefix?: string;
    next_invoice_number?: number;
    default_tax_rate?: number;
    default_currency?: string;
}

export type PageProps<
    T extends Record<string, unknown> = Record<string, unknown>,
> = T & {
    auth: {
        user: User;
    };
};

export interface Client {
    id: number;
    user_id: number;
    name: string;
    email: string;
    phone?: string;
    company?: string;
    address_line_1?: string;
    address_line_2?: string;
    city?: string;
    state?: string;
    postal_code?: string;
    country?: string;
    notes?: string;
    created_at: string;
    updated_at: string;
}

export interface InvoiceItem {
    id: number;
    invoice_id: number;
    description: string;
    quantity: number;
    unit_price: number;
    amount: number;
    sort_order: number;
}

export interface Payment {
    id: number;
    invoice_id: number;
    user_id: number;
    amount: number;
    currency: string;
    status: string;
    method: string;
    paid_at: string;
    created_at: string;
}

export type InvoiceStatus = 'draft' | 'sent' | 'viewed' | 'paid' | 'overdue' | 'cancelled';

export interface Invoice {
    id: number;
    user_id: number;
    client_id: number;
    invoice_number: string;
    status: InvoiceStatus;
    issue_date: string;
    due_date: string;
    subtotal: number;
    tax_rate: number;
    tax_amount: number;
    discount_amount: number;
    total: number;
    currency: string;
    notes?: string;
    terms?: string;
    public_token: string;
    sent_at?: string;
    paid_at?: string;
    reminded_at?: string;
    pdf_path?: string;
    client?: Client;
    items?: InvoiceItem[];
    payment?: Payment;
    created_at: string;
    updated_at: string;
}

export interface ActivityLog {
    id: number;
    user_id: number;
    subject_type: string;
    subject_id: number;
    action: string;
    description?: string;
    created_at: string;
}

export interface PaginatedData<T> {
    data: T[];
    links: {
        first?: string;
        last?: string;
        prev?: string;
        next?: string;
    };
    meta: {
        current_page: number;
        from?: number;
        last_page: number;
        per_page: number;
        to?: number;
        total: number;
    };
}

export interface DashboardStats {
    totalRevenue: number;
    pendingInvoices: number;
    paidInvoices: number;
    overdueInvoices: number;
    clientCount: number;
}

export interface MonthlyRevenue {
    month: string;
    revenue: number;
}

export interface Plan {
    id: string;
    name: string;
    price: number;
    features: string[];
}
