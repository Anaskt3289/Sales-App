import { Injectable, NotFoundException } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository } from 'typeorm';
import { Visit, VisitStatus } from './entities/visit.entity';
import { CreateVisitDto } from './dto/create-visit.dto';
import { UpdateVisitDto } from './dto/update-visit.dto';

@Injectable()
export class VisitsService {
  constructor(
    @InjectRepository(Visit)
    private visitsRepository: Repository<Visit>,
  ) {}

  async create(createVisitDto: CreateVisitDto): Promise<Visit> {
    const visit = this.visitsRepository.create(createVisitDto);
    return await this.visitsRepository.save(visit);
  }

  async findAll(): Promise<Visit[]> {
    return await this.visitsRepository.find({
      relations: ['salesperson', 'customer'],
    });
  }

  async findOne(id: number): Promise<Visit> {
    const visit = await this.visitsRepository.findOne({
      where: { id },
      relations: ['salesperson', 'customer'],
    });
    if (!visit) {
      throw new NotFoundException(`Visit with ID ${id} not found`);
    }
    return visit;
  }

  async update(id: number, updateVisitDto: UpdateVisitDto): Promise<Visit> {
    const visit = await this.findOne(id);
    Object.assign(visit, updateVisitDto);
    return await this.visitsRepository.save(visit);
  }

  async remove(id: number): Promise<void> {
    const visit = await this.findOne(id);
    await this.visitsRepository.remove(visit);
  }

  async findByStatus(status: VisitStatus): Promise<Visit[]> {
    return await this.visitsRepository.find({
      where: { status },
      relations: ['salesperson', 'customer'],
    });
  }

  async findBySalesperson(salespersonId: number): Promise<Visit[]> {
    return await this.visitsRepository.find({
      where: { salespersonId },
      relations: ['salesperson', 'customer'],
    });
  }
} 