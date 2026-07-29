import {
  Injectable,
  NotFoundException,
  ForbiddenException,
  BadRequestException,
} from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository } from 'typeorm';
import { Booking, BookingStatus } from './entities/booking.entity';
import { CreateBookingDto } from './dto/create-booking.dto';
import { UpdateBookingDto } from './dto/update-booking.dto';
import { CheckoutBookingDto } from './dto/checkout-booking.dto';
import { PayBookingDto } from './dto/pay-booking.dto';
import { FlightsService } from '../flights/flights.service';
import { PromoCodesService } from '../promo-codes/promo-codes.service';
import { ETicketPdfService } from './pdf/eticket-pdf.service';

const PAYMENT_WINDOW_MINUTES = 60;
const EXTRA_BAGGAGE_PRICE = 150000;
const MONEY_BACK_GUARANTEE_PRICE = 50000;
const TAX_RATE = 0.05; // Pajak & biaya layanan 5%

@Injectable()
export class BookingsService {
  constructor(
    @InjectRepository(Booking)
    private bookingsRepository: Repository<Booking>,
    private flightsService: FlightsService,
    private promoCodesService: PromoCodesService,
    private eTicketPdfService: ETicketPdfService,
  ) {}

  private generateBookingCode(): string {
    const random = Math.random().toString(36).substring(2, 7).toUpperCase();
    return `SKY-${random}`;
  }

  private async applyExpiryIfNeeded(booking: Booking): Promise<Booking> {
    if (
      booking.status === BookingStatus.CONFIRMED &&
      booking.paymentDeadline &&
      new Date(booking.paymentDeadline).getTime() < Date.now()
    ) {
      booking.status = BookingStatus.EXPIRED;
      return this.bookingsRepository.save(booking);
    }
    return booking;
  }

  async create(userId: number, dto: CreateBookingDto) {
    const flight = await this.flightsService.findOne(dto.flightId);

    const adultCount = dto.adultCount;
    const childCount = dto.childCount ?? 0;
    const infantCount = dto.infantCount ?? 0;
    const totalPassengers = adultCount + childCount + infantCount;

    if (totalPassengers > flight.availableSeats) {
      throw new BadRequestException(
        `Kursi tersedia hanya ${flight.availableSeats}, tidak cukup untuk ${totalPassengers} penumpang`,
      );
    }

    const payingPassengers = adultCount + childCount;
    const subtotal = payingPassengers * Number(flight.price);
    const taxAmount = Math.round(subtotal * TAX_RATE);

    const booking = this.bookingsRepository.create({
      bookingCode: this.generateBookingCode(),
      userId,
      flightId: dto.flightId,
      adultCount,
      childCount,
      infantCount,
      subtotal,
      taxAmount,
      addOnsTotal: 0,
      discountAmount: 0,
      totalPrice: subtotal + taxAmount,
      status: BookingStatus.PENDING,
    });

    return this.bookingsRepository.save(booking);
  }

  async findAllForUser(userId: number, role: string) {
    const bookings =
      role === 'admin'
        ? await this.bookingsRepository.find({
            relations: { flight: true, user: true },
            order: { createdAt: 'DESC' },
          })
        : await this.bookingsRepository.find({
            where: { userId },
            relations: { flight: true },
            order: { createdAt: 'DESC' },
          });

    return Promise.all(bookings.map((b) => this.applyExpiryIfNeeded(b)));
  }

  async findOne(id: number) {
    const booking = await this.bookingsRepository.findOne({
      where: { id },
      relations: { flight: true, user: true },
    });
    if (!booking) {
      throw new NotFoundException(`Booking dengan id ${id} tidak ditemukan`);
    }
    return this.applyExpiryIfNeeded(booking);
  }

  private assertOwnerOrAdmin(booking: Booking, userId: number, role: string) {
    if (role !== 'admin' && booking.userId !== userId) {
      throw new ForbiddenException('Anda tidak berhak mengakses booking ini');
    }
  }

  async confirm(id: number) {
    const booking = await this.findOne(id);
    if (booking.status !== BookingStatus.PENDING) {
      throw new BadRequestException(
        'Hanya booking berstatus "Menunggu Konfirmasi" yang bisa dikonfirmasi',
      );
    }
    booking.status = BookingStatus.CONFIRMED;
    booking.confirmedAt = new Date();
    booking.paymentDeadline = new Date(
      Date.now() + PAYMENT_WINDOW_MINUTES * 60 * 1000,
    );
    return this.bookingsRepository.save(booking);
  }

  async checkout(id: number, userId: number, role: string, dto: CheckoutBookingDto) {
    let booking = await this.findOne(id);
    this.assertOwnerOrAdmin(booking, userId, role);

    if (booking.status === BookingStatus.EXPIRED) {
      throw new BadRequestException('Batas waktu pembayaran sudah habis, silakan booking ulang');
    }
    if (booking.status !== BookingStatus.CONFIRMED) {
      throw new BadRequestException(
        'Booking ini belum dikonfirmasi admin, checkout belum bisa diakses',
      );
    }

    const expectedPassengerCount = booking.adultCount + booking.childCount;
    if (dto.passengers.length !== expectedPassengerCount) {
      throw new BadRequestException(
        `Jumlah data penumpang harus ${expectedPassengerCount} orang (dewasa + anak)`,
      );
    }

    let discountAmount = 0;
    let appliedPromoCode: string | null = null;
    if (dto.promoCode) {
      const result = await this.promoCodesService.calculateDiscount(
        dto.promoCode,
        Number(booking.subtotal),
      );
      discountAmount = result.discountAmount;
      appliedPromoCode = result.promoCode.code;
    }

    const addOnsTotal =
      (dto.extraBaggage ? EXTRA_BAGGAGE_PRICE : 0) +
      (dto.moneyBackGuarantee ? MONEY_BACK_GUARANTEE_PRICE : 0);

    booking.contactName = dto.contactName;
    booking.contactPhone = dto.contactPhone;
    booking.contactEmail = dto.contactEmail;
    booking.passengers = dto.passengers;
    booking.extraBaggage = !!dto.extraBaggage;
    booking.moneyBackGuarantee = !!dto.moneyBackGuarantee;
    booking.promoCode = appliedPromoCode || '';
    booking.discountAmount = discountAmount;
    booking.addOnsTotal = addOnsTotal;
    booking.totalPrice =
      Number(booking.subtotal) + Number(booking.taxAmount) + addOnsTotal - discountAmount;

    booking = await this.bookingsRepository.save(booking);
    return booking;
  }

  async previewPromoCode(id: number, userId: number, role: string, code: string) {
    const booking = await this.findOne(id);
    this.assertOwnerOrAdmin(booking, userId, role);
    const { promoCode, discountAmount } = await this.promoCodesService.calculateDiscount(
      code,
      Number(booking.subtotal),
    );
    return { code: promoCode.code, description: promoCode.description, discountAmount };
  }

  async pay(id: number, userId: number, role: string, dto: PayBookingDto) {
    let booking = await this.findOne(id);
    this.assertOwnerOrAdmin(booking, userId, role);

    if (booking.status === BookingStatus.EXPIRED) {
      throw new BadRequestException('Batas waktu pembayaran sudah habis, silakan booking ulang');
    }
    if (booking.status !== BookingStatus.CONFIRMED) {
      throw new BadRequestException('Booking belum siap untuk dibayar');
    }
    if (!booking.passengers || booking.passengers.length === 0) {
      throw new BadRequestException('Lengkapi data kontak & penumpang terlebih dahulu');
    }

    booking.paymentMethod = dto.paymentMethod;
    booking.status = BookingStatus.PAID;
    booking.paidAt = new Date();

    booking = await this.bookingsRepository.save(booking);
    return booking;
  }

  async getETicketPdf(id: number, userId: number, role: string): Promise<Buffer> {
    const booking = await this.findOne(id);
    this.assertOwnerOrAdmin(booking, userId, role);

    if (booking.status !== BookingStatus.PAID) {
      throw new BadRequestException('E-tiket hanya tersedia untuk booking yang sudah dibayar');
    }

    return this.eTicketPdfService.generate(booking);
  }

  async update(id: number, userId: number, role: string, dto: UpdateBookingDto) {
    const booking = await this.findOne(id);
    this.assertOwnerOrAdmin(booking, userId, role);
    Object.assign(booking, dto);
    return this.bookingsRepository.save(booking);
  }

  async remove(id: number, userId: number, role: string) {
    const booking = await this.findOne(id);
    this.assertOwnerOrAdmin(booking, userId, role);
    await this.bookingsRepository.remove(booking);
    return { message: 'Booking berhasil dibatalkan' };
  }
}