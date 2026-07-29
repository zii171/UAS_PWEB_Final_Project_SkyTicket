import { NestFactory } from '@nestjs/core';
import { getRepositoryToken } from '@nestjs/typeorm';
import * as bcrypt from 'bcrypt';
import { AppModule } from '../app.module';
import { Flight, TripType, SeatClass } from '../flights/entities/flight.entity';
import { User, UserRole } from '../users/entities/user.entity';
import { PromoCode, DiscountType } from '../promo-codes/entities/promo-codes.entity';

const promoCodesSeed = [
  {
    code: 'SKYHEMAT10',
    description: 'Diskon 10% untuk semua penerbangan (maks Rp150.000)',
    discountType: DiscountType.PERCENTAGE,
    discountValue: 10,
    maxDiscount: 150000,
    isActive: true,
    expiresAt: null,
  },
  {
    code: 'SKYFLAT50K',
    description: 'Potongan langsung Rp50.000',
    discountType: DiscountType.FIXED,
    discountValue: 50000,
    maxDiscount: null,
    isActive: true,
    expiresAt: null,
  },
];

const domesticFlights = [
  {
    airline: 'Garuda Indonesia',
    flightNumber: 'GA-402',
    originCity: 'Jakarta',
    originCode: 'CGK',
    destinationCity: 'Bali / Denpasar',
    destinationCode: 'DPS',
    destinationCountry: 'Indonesia',
    tripType: TripType.ONE_WAY,
    departureDate: '2026-09-29',
    departureTime: '07:15',
    returnDate: null,
    seatClass: SeatClass.ECONOMY,
    price: 1370168,
    availableSeats: 42,
    isDomestic: true,
    isPopular: false,
    isDirect: true,
    imageUrl: 'https://images.unsplash.com/photo-1537996194471-e657df975ab4',
  },
  {
    airline: 'Lion Air',
    flightNumber: 'JT-780',
    originCity: 'Jakarta',
    originCode: 'CGK',
    destinationCity: 'Bali / Denpasar',
    destinationCode: 'DPS',
    destinationCountry: 'Indonesia',
    tripType: TripType.ONE_WAY,
    departureDate: '2026-09-15',
    departureTime: '10:30',
    returnDate: null,
    seatClass: SeatClass.ECONOMY,
    price: 1420000,
    availableSeats: 35,
    isDomestic: true,
    isPopular: false,
    isDirect: true,
    imageUrl: 'https://images.unsplash.com/photo-1537996194471-e657df975ab4',
  },
  {
    airline: 'Citilink',
    flightNumber: 'QG-934',
    originCity: 'Jakarta',
    originCode: 'CGK',
    destinationCity: 'Bali / Denpasar',
    destinationCode: 'DPS',
    destinationCountry: 'Indonesia',
    tripType: TripType.ONE_WAY,
    departureDate: '2026-09-25',
    departureTime: '14:00',
    returnDate: null,
    seatClass: SeatClass.ECONOMY,
    price: 1439400,
    availableSeats: 28,
    isDomestic: true,
    isPopular: false,
    isDirect: true,
    imageUrl: 'https://images.unsplash.com/photo-1537996194471-e657df975ab4',
  },
  {
    airline: 'Batik Air',
    flightNumber: 'ID-6890',
    originCity: 'Jakarta',
    originCode: 'CGK',
    destinationCity: 'Bali / Denpasar',
    destinationCode: 'DPS',
    destinationCountry: 'Indonesia',
    tripType: TripType.ONE_WAY,
    departureDate: '2026-07-29',
    departureTime: '19:20',
    returnDate: null,
    seatClass: SeatClass.ECONOMY,
    price: 1444000,
    availableSeats: 50,
    isDomestic: true,
    isPopular: false,
    isDirect: true,
    imageUrl: 'https://images.unsplash.com/photo-1537996194471-e657df975ab4',
  },
  {
    airline: 'Garuda Indonesia',
    flightNumber: 'GA-212',
    originCity: 'Jakarta',
    originCode: 'CGK',
    destinationCity: 'Yogyakarta',
    destinationCode: 'YIA',
    destinationCountry: 'Indonesia',
    tripType: TripType.ROUND_TRIP,
    departureDate: '2026-08-12',
    departureTime: '08:45',
    returnDate: '2026-08-15',
    seatClass: SeatClass.ECONOMY,
    price: 980000,
    availableSeats: 40,
    isDomestic: true,
    isPopular: false,
    isDirect: true,
    imageUrl: 'https://images.unsplash.com/photo-1596422846543-75c6fc197f07',
  },
  {
    airline: 'Lion Air',
    flightNumber: 'JT-330',
    originCity: 'Jakarta',
    originCode: 'CGK',
    destinationCity: 'Medan',
    destinationCode: 'KNO',
    destinationCountry: 'Indonesia',
    tripType: TripType.ROUND_TRIP,
    departureDate: '2026-08-05',
    departureTime: '06:00',
    returnDate: '2026-08-12',
    seatClass: SeatClass.ECONOMY,
    price: 1250000,
    availableSeats: 33,
    isDomestic: true,
    isPopular: false,
    isDirect: true,
    imageUrl: 'https://images.unsplash.com/photo-1580746738099-1006ba8f4718',
  },
];

const internationalFlights = [
  {
    airline: 'Scoot',
    flightNumber: 'TR-188',
    originCity: 'Jakarta',
    originCode: 'CGK',
    destinationCity: 'Singapore',
    destinationCode: 'SIN',
    destinationCountry: 'Singapura',
    tripType: TripType.ROUND_TRIP,
    departureDate: '2026-08-04',
    departureTime: '09:10',
    returnDate: '2026-08-07',
    seatClass: SeatClass.ECONOMY,
    price: 924310,
    availableSeats: 45,
    isDomestic: false,
    isPopular: true,
    isDirect: true,
    imageUrl: 'https://images.unsplash.com/photo-1525625293386-3f8f99389edd',
  },
  {
    airline: 'AirAsia Indonesia',
    flightNumber: 'QZ-502',
    originCity: 'Jakarta',
    originCode: 'CGK',
    destinationCity: 'Kuala Lumpur',
    destinationCode: 'KUL',
    destinationCountry: 'Malaysia',
    tripType: TripType.ROUND_TRIP,
    departureDate: '2026-08-27',
    departureTime: '11:25',
    returnDate: '2026-09-01',
    seatClass: SeatClass.ECONOMY,
    price: 886300,
    availableSeats: 38,
    isDomestic: false,
    isPopular: true,
    isDirect: true,
    imageUrl: 'https://images.unsplash.com/photo-1596422846543-75c6fc197f07',
  },
  {
    airline: 'AirAsia Indonesia',
    flightNumber: 'QZ-780',
    originCity: 'Jakarta',
    originCode: 'CGK',
    destinationCity: 'Penang',
    destinationCode: 'PEN',
    destinationCountry: 'Malaysia',
    tripType: TripType.ROUND_TRIP,
    departureDate: '2026-08-30',
    departureTime: '13:15',
    returnDate: '2026-09-06',
    seatClass: SeatClass.ECONOMY,
    price: 1146500,
    availableSeats: 30,
    isDomestic: false,
    isPopular: true,
    isDirect: true,
    imageUrl: 'https://images.unsplash.com/photo-1526481280693-3bfa7568e0f3',
  },
  {
    airline: 'Thai Lion Air',
    flightNumber: 'SL-206',
    originCity: 'Jakarta',
    originCode: 'CGK',
    destinationCity: 'Bangkok',
    destinationCode: 'DMK',
    destinationCountry: 'Thailand',
    tripType: TripType.ROUND_TRIP,
    departureDate: '2026-08-19',
    departureTime: '15:40',
    returnDate: '2026-08-22',
    seatClass: SeatClass.ECONOMY,
    price: 3948489,
    availableSeats: 25,
    isDomestic: false,
    isPopular: true,
    isDirect: false,
    imageUrl: 'https://images.unsplash.com/photo-1508009603885-50cf7c579365',
  },
  {
    airline: 'Korean Air',
    flightNumber: 'KE-628',
    originCity: 'Jakarta',
    originCode: 'CGK',
    destinationCity: 'Seoul',
    destinationCode: 'SEOA',
    destinationCountry: 'Korea Selatan',
    tripType: TripType.ROUND_TRIP,
    departureDate: '2026-08-03',
    departureTime: '23:15',
    returnDate: '2026-08-07',
    seatClass: SeatClass.ECONOMY,
    price: 4391210,
    availableSeats: 20,
    isDomestic: false,
    isPopular: true,
    isDirect: true,
    imageUrl: 'https://images.unsplash.com/photo-1517154421773-0529f29ea451',
  },
  {
    airline: 'Scoot',
    flightNumber: 'TR-899',
    originCity: 'Jakarta',
    originCode: 'CGK',
    destinationCity: 'Singapore',
    destinationCode: 'SIN',
    destinationCountry: 'Singapura',
    tripType: TripType.ONE_WAY,
    departureDate: '2026-08-05',
    departureTime: '17:00',
    returnDate: null,
    seatClass: SeatClass.ECONOMY,
    price: 2511400,
    availableSeats: 40,
    isDomestic: false,
    isPopular: true,
    isDirect: true,
    imageUrl: 'https://images.unsplash.com/photo-1525625293386-3f8f99389edd',
  },
];

async function seed() {
  const app = await NestFactory.createApplicationContext(AppModule);

  const flightRepo = app.get(getRepositoryToken(Flight));
  const userRepo = app.get(getRepositoryToken(User));

  const existingCount = await flightRepo.count();
  if (existingCount === 0) {
    const allFlights = [...domesticFlights, ...internationalFlights];
    await flightRepo.save(allFlights);
    console.log(`Berhasil menambahkan ${allFlights.length} penerbangan.`);
  } else {
    console.log('Data penerbangan sudah ada, skip seeding.');
  }

  const adminEmail = 'admin@skyticket.com';
  const existingAdmin = await userRepo.findOne({ where: { email: adminEmail } });
  if (!existingAdmin) {
    const hashedPassword = await bcrypt.hash('admin123', 10);
    await userRepo.save(
      userRepo.create({
        name: 'Admin SkyTicket',
        email: adminEmail,
        password: hashedPassword,
        role: UserRole.ADMIN,
      }),
    );
    console.log(`Admin dibuat -> email: ${adminEmail} | password: admin123`);
  } else {
    console.log('Admin sudah ada, skip seeding admin.');
  }

   const promoRepo = app.get(getRepositoryToken(PromoCode));
  const existingPromoCount = await promoRepo.count();
  if (existingPromoCount === 0) {
    await promoRepo.save(promoCodesSeed);
    console.log(`Berhasil menambahkan ${promoCodesSeed.length} kode promo.`);
  } else {
    console.log('Kode promo sudah ada, skip seeding.');
  }
  
  await app.close();
}

seed().catch((err) => {
  console.error('Seeding gagal:', err);
  process.exit(1);
});
