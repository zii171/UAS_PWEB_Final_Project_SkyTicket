import { Injectable, NotFoundException } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository } from 'typeorm';
import { Flight } from './entities/flight.entity';
import { CreateFlightDto } from './dto/create-flight.dto';
import { UpdateFlightDto } from './dto/update-flight.dto';

export interface FindFlightsQuery {
  originCity?: string;
  destinationCity?: string;
  departureDate?: string;
  tripType?: string;
  isDomestic?: string;
  isPopular?: string;
  destinationCountry?: string;
  airline?: string; 
  isDirect?: string; 
  refundable?: string; 
  minPrice?: string;
  maxPrice?: string;
  minDuration?: string;
  maxDuration?: string;
  departureTimeFrom?: string; 
  departureTimeTo?: string;
  minBaggage?: string;
  hideSoldOut?: string; 
  sortBy?: 'price_asc' | 'price_desc' | 'duration_asc' | 'departure_asc';
}

@Injectable()
export class FlightsService {
  constructor(
    @InjectRepository(Flight)
    private flightsRepository: Repository<Flight>,
  ) {}

  async findAll(query: FindFlightsQuery = {}) {
    const qb = this.flightsRepository.createQueryBuilder('flight');

    if (query.originCity) {
      qb.andWhere('flight.originCity LIKE :originCity', { originCity: `%${query.originCity}%` });
    }
    if (query.destinationCity) {
      qb.andWhere('flight.destinationCity LIKE :destinationCity', { destinationCity: `%${query.destinationCity}%` });
    }
    if (query.destinationCountry) {
      qb.andWhere('flight.destinationCountry LIKE :destinationCountry', { destinationCountry: `%${query.destinationCountry}%` });
    }
    if (query.departureDate) {
      qb.andWhere('flight.departureDate = :departureDate', { departureDate: query.departureDate });
    }
    if (query.tripType) {
      qb.andWhere('flight.tripType = :tripType', { tripType: query.tripType });
    }
    if (query.isDomestic !== undefined) {
      qb.andWhere('flight.isDomestic = :isDomestic', { isDomestic: query.isDomestic === 'true' });
    }
    if (query.isPopular !== undefined) {
      qb.andWhere('flight.isPopular = :isPopular', { isPopular: query.isPopular === 'true' });
    }
    if (query.airline) {
      const airlines = query.airline.split(',').map((a) => a.trim()).filter(Boolean);
      if (airlines.length === 1) {
        qb.andWhere('flight.airline LIKE :airline', { airline: `%${airlines[0]}%` });
      } else if (airlines.length > 1) {
        qb.andWhere('flight.airline IN (:...airlines)', { airlines });
      }
    }
    if (query.isDirect !== undefined) {
      qb.andWhere('flight.isDirect = :isDirect', { isDirect: query.isDirect === 'true' });
    }
    if (query.refundable !== undefined) {
      qb.andWhere('flight.refundable = :refundable', { refundable: query.refundable === 'true' });
    }
    if (query.minPrice) {
      qb.andWhere('flight.price >= :minPrice', { minPrice: Number(query.minPrice) });
    }
    if (query.maxPrice) {
      qb.andWhere('flight.price <= :maxPrice', { maxPrice: Number(query.maxPrice) });
    }
    if (query.minDuration) {
      qb.andWhere('flight.durationMinutes >= :minDuration', { minDuration: Number(query.minDuration) });
    }
    if (query.maxDuration) {
      qb.andWhere('flight.durationMinutes <= :maxDuration', { maxDuration: Number(query.maxDuration) });
    }
    if (query.departureTimeFrom) {
      qb.andWhere('flight.departureTime >= :timeFrom', { timeFrom: query.departureTimeFrom });
    }
    if (query.departureTimeTo) {
      qb.andWhere('flight.departureTime <= :timeTo', { timeTo: query.departureTimeTo });
    }
    if (query.minBaggage) {
      qb.andWhere('flight.baggageKg >= :minBaggage', { minBaggage: Number(query.minBaggage) });
    }
    if (query.hideSoldOut === 'true') {
      qb.andWhere('flight.availableSeats > 0');
    }

    switch (query.sortBy) {
      case 'price_asc':
        qb.orderBy('flight.price', 'ASC');
        break;
      case 'price_desc':
        qb.orderBy('flight.price', 'DESC');
        break;
      case 'duration_asc':
        qb.orderBy('flight.durationMinutes', 'ASC');
        break;
      default:
        qb.orderBy('flight.departureDate', 'ASC').addOrderBy('flight.departureTime', 'ASC');
    }

    return qb.getMany();
  }

  async findOne(id: number) {
    const flight = await this.flightsRepository.findOne({ where: { id } });
    if (!flight) {
      throw new NotFoundException(`Penerbangan dengan id ${id} tidak ditemukan`);
    }
    return flight;
  }

  async create(dto: CreateFlightDto) {
    const flight = this.flightsRepository.create(dto);
    return this.flightsRepository.save(flight);
  }

  async update(id: number, dto: UpdateFlightDto) {
    const flight = await this.findOne(id);
    Object.assign(flight, dto);
    return this.flightsRepository.save(flight);
  }

  async remove(id: number) {
    const flight = await this.findOne(id);
    await this.flightsRepository.remove(flight);
    return { message: 'Penerbangan berhasil dihapus' };
  }
}