import { Module } from '@nestjs/common';
import { ConfigModule, ConfigService } from '@nestjs/config';
import { TypeOrmModule } from '@nestjs/typeorm';
import { AppController } from './app.controller';
import { AppService } from './app.service';
import { AuthModule } from './auth/auth.module';
import { FlightsModule } from './flights/flights.module';
import { BookingsModule } from './bookings/bookings.module';
import { PromoCodesModule } from './promo-codes/promo-codes.module';
import { User } from './users/entities/user.entity';
import { Flight } from './flights/entities/flight.entity';
import { Booking } from './bookings/entities/booking.entity';
import { PromoCode } from './promo-codes/entities/promo-codes.entity';

@Module({
  imports: [
    ConfigModule.forRoot({ isGlobal: true }),
    TypeOrmModule.forRootAsync({
      imports: [ConfigModule],
      inject: [ConfigService],
      useFactory: (config: ConfigService) => ({
        type: 'mysql',
        host: config.get<string>('DB_HOST', 'localhost'),
        port: config.get<number>('DB_PORT', 3306),
        username: config.get<string>('DB_USERNAME', 'root'),
        password: config.get<string>('DB_PASSWORD', ''),
        database: config.get<string>('DB_DATABASE', 'skyticket_db'),
        entities: [User, Flight, Booking, PromoCode],
        synchronize: true,
        ssl:
          config.get<string>('DB_SSL') === 'true'
            ? { minVersion: 'TLSv1.2', rejectUnauthorized: true }
            : undefined,
      }),
    }),
    AuthModule,
    FlightsModule,
    BookingsModule,
    PromoCodesModule,
  ],
  controllers: [AppController],
  providers: [AppService],
})
export class AppModule {}