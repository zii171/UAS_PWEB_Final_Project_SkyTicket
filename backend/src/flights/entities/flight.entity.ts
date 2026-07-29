import {
  Entity,
  PrimaryGeneratedColumn,
  Column,
  CreateDateColumn,
  UpdateDateColumn,
  OneToMany,
} from 'typeorm';
import { Booking } from '../../bookings/entities/booking.entity';

export enum TripType {
  ONE_WAY = 'one_way',
  ROUND_TRIP = 'round_trip',
}

export enum SeatClass {
  ECONOMY = 'Economy',
  PREMIUM_ECONOMY = 'Premium Economy',
  BUSINESS = 'Business',
}

@Entity('flights')
export class Flight {
  @PrimaryGeneratedColumn()
  id!: number;

  @Column({ length: 100 })
  airline!: string;

  @Column({ length: 20 })
  flightNumber!: string;

  @Column({ length: 100 })
  originCity!: string;

  @Column({ length: 10 })
  originCode!: string;

  @Column({ length: 100 })
  destinationCity!: string;

  @Column({ length: 10 })
  destinationCode!: string;

  @Column({ length: 100 })
  destinationCountry!: string;

  @Column({ type: 'enum', enum: TripType, default: TripType.ONE_WAY })
  tripType!: TripType;

  @Column({ type: 'date' })
  departureDate!: string;

  @Column({ length: 10 })
  departureTime! : string;

  @Column({ type: 'date', nullable: true })
  returnDate!: string | null;

  @Column({ type: 'enum', enum: SeatClass, default: SeatClass.ECONOMY })
  seatClass!: SeatClass;

  @Column('decimal', { precision: 12, scale: 2 })
  price!: number;

  @Column({ type: 'int', default: 50 })
  availableSeats!: number;

  @Column({ default: true })
  isDomestic!: boolean;

  @Column({ default: false })
  isPopular!: boolean;

  @Column({ length: 500 })
  imageUrl!: string;

  @Column({ default: true })
  isDirect!: boolean;

  @Column({ type: 'int', nullable: true })
  durationMinutes!: number | null;

  @Column({ default: false })
  refundable!: boolean;

  @Column({ type: 'int', nullable: true })
  baggageKg!: number | null;

  @CreateDateColumn()
  createdAt!: Date;

  @UpdateDateColumn()
  updatedAt!: Date;

  @OneToMany(() => Booking, (booking) => booking.flight)
  bookings!: Booking[];
}
