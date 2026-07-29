import { Module } from '@nestjs/common';
import { TypeOrmModule } from '@nestjs/typeorm';
import { BookingsService } from './bookings.service';
import { BookingsController } from './bookings.controller';
import { Booking } from './entities/booking.entity';
import { FlightsModule } from '../flights/flights.module';
import { PromoCodesModule } from '../promo-codes/promo-codes.module';
import { ETicketPdfService } from './pdf/eticket-pdf.service';

@Module({
  imports: [TypeOrmModule.forFeature([Booking]), FlightsModule, PromoCodesModule],
  controllers: [BookingsController],
  providers: [BookingsService, ETicketPdfService],
})
export class BookingsModule {}