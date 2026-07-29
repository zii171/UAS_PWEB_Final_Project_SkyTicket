import {
  Controller,
  Get,
  Post,
  Put,
  Delete,
  Body,
  Param,
  Query,
  UseGuards,
  ParseIntPipe,
} from '@nestjs/common';
import { FlightsService } from './flights.service';
import { CreateFlightDto } from './dto/create-flight.dto';
import { UpdateFlightDto } from './dto/update-flight.dto';
import { JwtAuthGuard } from '../auth/guards/jwt-auth.guard';
import { RolesGuard } from '../auth/guards/roles.guard';
import { Roles } from '../common/decorators/roles.decorator';

@Controller('flights')
export class FlightsController {
  constructor(private readonly flightsService: FlightsService) {}

  @Get()
  findAll(
    @Query('originCity') originCity?: string,
    @Query('destinationCity') destinationCity?: string,
    @Query('departureDate') departureDate?: string,
    @Query('tripType') tripType?: string,
    @Query('isDomestic') isDomestic?: string,
    @Query('isPopular') isPopular?: string,
    @Query('destinationCountry') destinationCountry?: string,
    @Query('airline') airline?: string,
    @Query('isDirect') isDirect?: string,
    @Query('refundable') refundable?: string,
    @Query('minPrice') minPrice?: string,
    @Query('maxPrice') maxPrice?: string,
    @Query('minDuration') minDuration?: string,
    @Query('maxDuration') maxDuration?: string,
    @Query('departureTimeFrom') departureTimeFrom?: string,
    @Query('departureTimeTo') departureTimeTo?: string,
    @Query('minBaggage') minBaggage?: string,
    @Query('hideSoldOut') hideSoldOut?: string,
    @Query('sortBy') sortBy?: 'price_asc' | 'price_desc' | 'duration_asc' | 'departure_asc',
  ) {
    return this.flightsService.findAll({
      originCity,
      destinationCity,
      departureDate,
      tripType,
      isDomestic,
      isPopular,
      destinationCountry,
      airline,
      isDirect,
      refundable,
      minPrice,
      maxPrice,
      minDuration,
      maxDuration,
      departureTimeFrom,
      departureTimeTo,
      minBaggage,
      hideSoldOut,
      sortBy,
    });
  }

  @Get(':id')
  findOne(@Param('id', ParseIntPipe) id: number) {
    return this.flightsService.findOne(id);
  }

  @UseGuards(JwtAuthGuard, RolesGuard)
  @Roles('admin')
  @Post()
  create(@Body() dto: CreateFlightDto) {
    return this.flightsService.create(dto);
  }

  @UseGuards(JwtAuthGuard, RolesGuard)
  @Roles('admin')
  @Put(':id')
  update(@Param('id', ParseIntPipe) id: number, @Body() dto: UpdateFlightDto) {
    return this.flightsService.update(id, dto);
  }

  @UseGuards(JwtAuthGuard, RolesGuard)
  @Roles('admin')
  @Delete(':id')
  remove(@Param('id', ParseIntPipe) id: number) {
    return this.flightsService.remove(id);
  }
}