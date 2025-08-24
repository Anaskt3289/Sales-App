import { IsString, IsNumber, IsOptional, IsEnum, IsArray } from 'class-validator';
import { OrderStatus } from '../entities/order.entity';

export class CreateOrderItemDto {
  @IsString()
  productName: string;

  @IsNumber()
  price: number;

  @IsNumber()
  quantity: number;

  @IsNumber()
  total: number;
}

export class CreateOrderDto {
  @IsString()
  orderNumber: string;

  @IsNumber()
  customerId: number;

  @IsNumber()
  salespersonId: number;

  @IsOptional()
  @IsEnum(OrderStatus)
  status?: OrderStatus;

  @IsNumber()
  totalAmount: number;

  @IsOptional()
  @IsArray()
  items?: CreateOrderItemDto[];

  @IsOptional()
  @IsString()
  notes?: string;

  @IsOptional()
  @IsString()
  shippingAddress?: string;

  @IsOptional()
  @IsString()
  billingAddress?: string;
} 