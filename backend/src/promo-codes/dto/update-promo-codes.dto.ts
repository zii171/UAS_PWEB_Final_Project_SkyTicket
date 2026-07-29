import { PartialType } from '@nestjs/mapped-types';
import { CreatePromoCodeDto } from './create-promo-codes.dto';

export class UpdatePromoCodeDto extends PartialType(CreatePromoCodeDto) {}