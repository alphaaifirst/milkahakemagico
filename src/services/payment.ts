export interface PaymentRequest {
    amount: number;
    method: 'pix' | 'card';
    description: string;
}

export interface PaymentResponse {
    id: string;
    status: 'pending' | 'approved' | 'rejected';
    qr_code?: string;
    qr_code_base64?: string;
    ticket_url?: string;
}

class PaymentService {
    private useMock: boolean = true;

    async createPayment(request: PaymentRequest): Promise<PaymentResponse> {
        if (this.useMock) {
            console.log('Mock Payment Request:', request);

            if (request.method === 'pix') {
                return {
                    id: `PAY_${Math.floor(Math.random() * 100000)}`,
                    status: 'pending',
                    qr_code: '00020101021226850014BR.GOV.BCB.PIX0111MYPIXKEY520400005303986540510.005802BR5913MILKSHAKEMAG6008CAPANEMA62070503***6304E2B1',
                    qr_code_base64: 'iVBORw0KGgoAAAANSUhEUgA...', // Placeholder
                    ticket_url: 'https://www.mercadopago.com.br/payments/123/ticket'
                };
            }

            return {
                id: `PAY_${Math.floor(Math.random() * 100000)}`,
                status: 'approved'
            };
        }

        throw new Error('MercadoPago não configurado');
    }

    async checkPaymentStatus(paymentId: string): Promise<'pending' | 'approved' | 'rejected'> {
        // paymentId will be used when MercadoPago integration is implemented
        console.log('Payment check for:', paymentId);
        if (this.useMock) {
            return 'approved'; // Simula aprovação rápida para testes
        }
        throw new Error('MercadoPago não configurado');
    }
}

export const paymentService = new PaymentService();
