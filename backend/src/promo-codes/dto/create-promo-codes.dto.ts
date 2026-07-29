import {
  IsBoolean,
  IsEnum,
  IsNotEmpty,
  IsNumber,
  IsOptional,
  IsDateString,
  Min,
} from 'class-validator';
import { DiscountType } from '../entities/promo-codes.entity';

export class CreatePromoCodeDto {
  @IsNotEmpty({ message: 'Kode promo tidak boleh kosong' })
  code!: string;

  @IsNotEmpty({ message: 'Deskripsi tidak boleh kosong' })
  description!: string;

  @IsEnum(DiscountType, { message: 'Tipe diskon tidak valid' })
  discountType!: DiscountType;

  @IsNumber({}, { message: 'Nilai diskon harus berupa angka' })
  @Min(0)
  discountValue!: number;

  @IsOptional()
  @IsNumber()
  @Min(0)
  maxDiscount?: number;

  @IsOptional()
  @IsBoolean()
  isActive?: boolean;

  @IsOptional()
  @IsDateString()
  expiresAt?: string;
}