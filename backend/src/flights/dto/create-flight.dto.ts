import {
  IsNotEmpty,
  IsNumber,
  IsOptional,
  IsEnum,
  IsBoolean,
  IsDateString,
  Min,
} from 'class-validator';
import { TripType, SeatClass } from '../entities/flight.entity';

export class CreateFlightDto {
  @IsNotEmpty({ message: 'Nama maskapai tidak boleh kosong' })
  airline: string;

  @IsNotEmpty({ message: 'Nomor penerbangan tidak boleh kosong' })
  flightNumber: string;

  @IsNotEmpty({ message: 'Kota asal tidak boleh kosong' })
  originCity: string;

  @IsNotEmpty({ message: 'Kode bandara asal tidak boleh kosong' })
  originCode: string;

  @IsNotEmpty({ message: 'Kota tujuan tidak boleh kosong' })
  destinationCity: string;

  @IsNotEmpty({ message: 'Kode bandara tujuan tidak boleh kosong' })
  destinationCode: string;

  @IsNotEmpty({ message: 'Negara tujuan tidak boleh kosong' })
  destinationCountry: string;

  @IsEnum(TripType, { message: 'Tipe trip tidak valid' })
  tripType: TripType;

  @IsDateString({}, { message: 'Tanggal berangkat harus format YYYY-MM-DD' })
  departureDate: string;

  @IsNotEmpty({ message: 'Jam berangkat tidak boleh kosong' })
  departureTime: string;

  @IsOptional()
  @IsDateString({}, { message: 'Tanggal pulang harus format YYYY-MM-DD' })
  returnDate?: string;

  @IsEnum(SeatClass, { message: 'Kelas kursi tidak valid' })
  seatClass: SeatClass;

  @IsNumber({}, { message: 'Harga harus berupa angka' })
  @Min(0, { message: 'Harga tidak boleh negatif' })
  price: number;

  @IsOptional()
  @IsNumber()
  @Min(0)
  availableSeats?: number;

  @IsOptional()
  @IsBoolean()
  isDomestic?: boolean;

  @IsOptional()
  @IsBoolean()
  isPopular?: boolean;

  @IsNotEmpty({ message: 'URL gambar tidak boleh kosong' })
  imageUrl: string;

  @IsOptional()
  @IsBoolean()
  isDirect?: boolean;
}
