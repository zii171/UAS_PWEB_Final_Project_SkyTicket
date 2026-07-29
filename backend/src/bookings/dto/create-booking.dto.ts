import { IsNotEmpty, IsNumber, IsOptional, Min } from 'class-validator';

export class CreateBookingDto {
  @IsNumber({}, { message: 'flightId harus berupa angka' })
  flightId!: number;

  @IsNumber({}, { message: 'Jumlah dewasa harus berupa angka' })
  @Min(1, { message: 'Minimal 1 penumpang dewasa' })
  adultCount!: number;

  @IsOptional()
  @IsNumber()
  @Min(0)
  childCount?: number;

  @IsOptional()
  @IsNumber()
  @Min(0)
  infantCount?: number;
}
