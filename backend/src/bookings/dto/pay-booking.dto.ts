import { IsEnum } from 'class-validator';
import { PaymentMethod } from '../entities/booking.entity';

export class PayBookingDto {
  @IsEnum(PaymentMethod, { message: 'Metode pembayaran tidak valid' })
  paymentMethod!: PaymentMethod;
}