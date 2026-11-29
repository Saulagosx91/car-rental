import { IsDateString, IsNumber, IsNotEmpty, IsOptional, IsEnum } from 'class-validator';

export class CreateReservationDto {
  @IsDateString()
  @IsNotEmpty()
  start_date: string;

  @IsDateString()
  @IsNotEmpty()
  return_date: string;

  @IsNumber()
  @IsNotEmpty()
  carId: number;

  @IsNumber()
  @IsOptional()
  userId?: number;
}

export class UpdateReservationStatusDto {
  @IsEnum(['SOLICITED', 'CANCELLED', 'COMPLETED'])
  @IsNotEmpty()
  status: 'SOLICITED' | 'CANCELLED' | 'COMPLETED';
}
