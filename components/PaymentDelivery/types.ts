export interface PaymentMethod {
  id: string;
  name: string;
  icon: React.ReactNode;
  description: string;
  processingTime: string;
  fee: string;
  security: string;
  popular: boolean;
}

export interface DeliveryOption {
  id: string;
  name: string;
  icon: React.ReactNode;
  description: string;
  time: string;
  fee: number;
  reliability: string;
  popular: boolean;
}

export interface SecurityFeature {
  icon: React.ReactNode;
  title: string;
  description: string;
}

export interface FormData {
  recipientName: string;
  recipientEmail: string;
  recipientPhone: string;
  recipientAddress: string;
  amount: string;
  currency: string;
  paymentMethod: string;
  deliveryOption: string;
  scheduledDate: string;
  cardNumber: string;
  cardExpiry: string;
  cardCvv: string;
  cardholderName: string;
  showCardDetails: boolean;
}

export interface Fees {
  paymentFee: number;
  deliveryFee: number;
  total: number;
}
