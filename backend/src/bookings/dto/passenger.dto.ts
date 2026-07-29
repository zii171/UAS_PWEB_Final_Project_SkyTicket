import { IsEnum, IsISO8601, IsNotEmpty } from 'class-validator';
import { SeatPreference } from '../entities/booking.entity';

export class PassengerDto {
  @IsNotEmpty({ message: 'Nama penumpang tidak boleh kosong' })
  name!: string;

  @IsNotEmpty({ message: 'NIK/Paspor tidak boleh kosong' })
  idNumber!: string;

  @IsNotEmpty({ message: 'Kewarganegaraan tidak boleh kosong' })
  nationality!: string;

  @IsISO8601({}, { message: 'Tanggal lahir harus format YYYY-MM-DD' })
  dateOfBirth!: string;

  @IsEnum(SeatPreference, { message: 'Preferensi kursi tidak valid' })
  seatPreference!: SeatPreference;
}