export interface StoreCoupon {
  code: string;
  title: string;
  description: string;
  discountPercent: number;
  maxDiscount: number;
  minOrderAmount: number;
  expiryDate: string;
  isGiftCoupon?: boolean;
  giftPublicId?: string;
  fixedBenefitAmount?: number;
}

export interface VerifiedHopKidGiftCoupon {
  valid: boolean;
  publicId: string;
  code: string;
  name: string;
  benefitAmount: number;
  currency: string;
  recipientName?: string;
  expiryDate: string;
  status: string;
}
