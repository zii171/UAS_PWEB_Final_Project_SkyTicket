import {
  IsArray,
  IsBoolean,
  IsEmail,
  IsNotEmpty,
  IsOptional,
  IsString,
  ValidateNested,
} from 'class-validator';
import { Type } from 'class-transformer';
import { PassengerDto } from './passenger.dto';

export class CheckoutBookingDto {
  @IsNotEmpty({ message: 'Nama kontak tidak boleh kosong' })
  contactName!: string;

  @IsNotEmpty({ message: 'Nomor HP tidak boleh kosong' })
  contactPhone!: string;

  @IsEmail({}, { message: 'Format email tidak valid' })
  contactEmail!: string;

  @IsArray({ message: 'Data penumpang harus berupa daftar' })
  @ValidateNested({ each: true })
  @Type(() => PassengerDto)
  passengers!: PassengerDto[];

  @IsOptional()
  @IsBoolean()
  extraBaggage?: boolean;

  @IsOptional()
  @IsBoolean()
  moneyBackGuarantee?: boolean;

  @IsOptional()
  @IsString()
  promoCode?: string;
}