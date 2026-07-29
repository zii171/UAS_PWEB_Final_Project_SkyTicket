import {
  Entity,
  PrimaryGeneratedColumn,
  Column,
  CreateDateColumn,
} from 'typeorm';

export enum DiscountType {
  PERCENTAGE = 'percentage',
  FIXED = 'fixed',
}

@Entity('promo_codes')
export class PromoCode {
  @PrimaryGeneratedColumn()
  id!: number;

  @Column({ unique: true, length: 30 })
  code!: string;

  @Column({ length: 150 })
  description!: string;

  @Column({ type: 'enum', enum: DiscountType, default: DiscountType.PERCENTAGE })
  discountType!: DiscountType;

  @Column('decimal', { precision: 12, scale: 2 })
  discountValue!: number;

  @Column('decimal', { precision: 12, scale: 2, nullable: true })
  maxDiscount!: number | null;

  @Column({ default: true })
  isActive!: boolean;

  @Column({ type: 'date', nullable: true })
  expiresAt!: string | null;

  @CreateDateColumn()
  createdAt!: Date;
}