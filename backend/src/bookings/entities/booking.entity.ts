import {
  Entity,
  PrimaryGeneratedColumn,
  Column,
  CreateDateColumn,
  ManyToOne,
  JoinColumn,
} from 'typeorm';
import { User } from '../../users/entities/user.entity';
import { Flight } from '../../flights/entities/flight.entity';

export enum BookingStatus {
  PENDING = 'pending', 
  CONFIRMED = 'confirmed', 
  PAID = 'paid', 
  EXPIRED = 'expired',
  CANCELLED = 'cancelled',
}

export enum SeatPreference {
  WINDOW = 'window',
  AISLE = 'aisle',
  ANY = 'any',
}

export enum PaymentMethod {
  BANK_TRANSFER = 'bank_transfer',
  E_WALLET = 'e_wallet',
  VIRTUAL_ACCOUNT = 'virtual_account',
  CREDIT_CARD = 'credit_card',
}

export interface PassengerData {
  name: string;
  idNumber: string;
  nationality: string;
  dateOfBirth: string;
  seatPreference: SeatPreference;
}

@Entity('bookings')
export class Booking {
  @PrimaryGeneratedColumn()
  id!: number;

  @Column({ unique: true, length: 20 })
  bookingCode!: string;

  @ManyToOne(() => User, (user) => user.bookings, { onDelete: 'CASCADE' })
  @JoinColumn({ name: 'userId' })
  user!: User;

  @Column()
  userId!: number;

  @ManyToOne(() => Flight, (flight) => flight.bookings, { onDelete: 'CASCADE' })
  @JoinColumn({ name: 'flightId' })
  flight!: Flight;

  @Column()
  flightId!: number;

  @Column({ type: 'int', default: 1 })
  adultCount!: number;

  @Column({ type: 'int', default: 0 })
  childCount!: number;

  @Column({ type: 'int', default: 0 })
  infantCount!: number;

  @Column({ length: 100, nullable: true })
  contactName!: string;

  @Column({ length: 20, nullable: true })
  contactPhone!: string;

  @Column({ length: 150, nullable: true })
  contactEmail!: string;

  @Column({ type: 'json', nullable: true })
  passengers!: PassengerData[] | null;

  @Column({ default: false })
  extraBaggage!: boolean;

  @Column({ default: false })
  moneyBackGuarantee!: boolean;

  @Column({ length: 30, nullable: true })
  promoCode!: string;

  @Column('decimal', { precision: 12, scale: 2, default: 0 })
  discountAmount!: number;

  @Column('decimal', { precision: 12, scale: 2 })
  subtotal!: number;

  @Column('decimal', { precision: 12, scale: 2, default: 0 })
  addOnsTotal!: number;

  @Column('decimal', { precision: 12, scale: 2, default: 0 })
  taxAmount!: number;

  @Column('decimal', { precision: 12, scale: 2 })
  totalPrice!: number;

  @Column({ type: 'enum', enum: PaymentMethod, nullable: true })
  paymentMethod!: PaymentMethod;

  @Column({
    type: 'enum',
    enum: BookingStatus,
    default: BookingStatus.PENDING,
  })
  status!: BookingStatus;

  @Column({ type: 'timestamp', nullable: true })
  confirmedAt!: Date;

  @Column({ type: 'timestamp', nullable: true })
  paymentDeadline!: Date;

  @Column({ type: 'timestamp', nullable: true })
  paidAt!: Date;

  @CreateDateColumn()
  createdAt!: Date;
}