export interface Coupon {
  code: string;
  discountPercentage: number;
  maxDiscountAmount?: number;
  validFrom: Date;
  validUntil: Date;
  isActive?: boolean;
}