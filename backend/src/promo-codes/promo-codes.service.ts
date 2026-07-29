import {
  Injectable,
  NotFoundException,
  BadRequestException,
} from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository } from 'typeorm';
import { PromoCode, DiscountType } from './entities/promo-codes.entity';
import { CreatePromoCodeDto } from './dto/create-promo-codes.dto';
import { UpdatePromoCodeDto } from './dto/update-promo-codes.dto';

@Injectable()
export class PromoCodesService {
  constructor(
    @InjectRepository(PromoCode)
    private promoCodesRepository: Repository<PromoCode>,
  ) {}

  findAll() {
    return this.promoCodesRepository.find({ order: { createdAt: 'DESC' } });
  }

  async findOne(id: number) {
    const promo = await this.promoCodesRepository.findOne({ where: { id } });
    if (!promo) throw new NotFoundException('Kode promo tidak ditemukan');
    return promo;
  }

  create(dto: CreatePromoCodeDto) {
    const promo = this.promoCodesRepository.create({
      ...dto,
      code: dto.code.toUpperCase(),
    });
    return this.promoCodesRepository.save(promo);
  }

  async update(id: number, dto: UpdatePromoCodeDto) {
    const promo = await this.findOne(id);
    Object.assign(promo, dto);
    if (dto.code) promo.code = dto.code.toUpperCase();
    return this.promoCodesRepository.save(promo);
  }

  async remove(id: number) {
    const promo = await this.findOne(id);
    await this.promoCodesRepository.remove(promo);
    return { message: 'Kode promo berhasil dihapus' };
  }

  
  async calculateDiscount(code: string, subtotal: number): Promise<{ promoCode: PromoCode; discountAmount: number }> {
    const promo = await this.promoCodesRepository.findOne({
      where: { code: code.toUpperCase() },
    });

    if (!promo || !promo.isActive) {
      throw new BadRequestException('Kode promo tidak valid atau sudah tidak aktif');
    }

    if (promo.expiresAt && new Date(promo.expiresAt) < new Date()) {
      throw new BadRequestException('Kode promo sudah kedaluwarsa');
    }

    let discountAmount = 0;
    if (promo.discountType === DiscountType.PERCENTAGE) {
      discountAmount = (Number(promo.discountValue) / 100) * subtotal;
      if (promo.maxDiscount) {
        discountAmount = Math.min(discountAmount, Number(promo.maxDiscount));
      }
    } else {
      discountAmount = Number(promo.discountValue);
    }

    discountAmount = Math.min(Math.round(discountAmount), subtotal);

    return { promoCode: promo, discountAmount };
  }
}