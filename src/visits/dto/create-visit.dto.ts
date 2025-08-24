import { IsString, IsNumber, IsOptional, IsEnum, IsDateString } from 'class-validator';
import { VisitStatus } from '../entities/visit.entity';

export class CreateVisitDto {
  @IsNumber()
  salespersonId: number;

  @IsNumber()
  customerId: number;

  @IsString()
  purpose: string;

  @IsOptional()
  @IsString()
  notes?: string;

  @IsDateString()
  scheduledDate: Date;

  @IsOptional()
  @IsEnum(VisitStatus)
  status?: VisitStatus;

  @IsOptional()
  @IsString()
  location?: string;

  @IsOptional()
  latitude?: number;

  @IsOptional()
  longitude?: number;
} 