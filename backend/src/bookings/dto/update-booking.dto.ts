import { IsEnum, IsOptional } from 'class-validator';
import { BookingStatus } from '../entities/booking.entity';

export class UpdateBookingDto {
  @IsOptional()
  @IsEnum(BookingStatus, { message: 'Status tidak valid' })
  status?: BookingStatus;
}
