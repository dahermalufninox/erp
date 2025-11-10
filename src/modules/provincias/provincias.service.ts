import { Injectable, NotFoundException } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository } from 'typeorm';
import { Provincia } from '../../entities/provincia.entity';
import { CreateProvinciaDto, UpdateProvinciaDto } from './dto/provincia.dto';

@Injectable()
export class ProvinciasService {
  constructor(
    @InjectRepository(Provincia)
    private provinciaRepository: Repository<Provincia>,
  ) {}

  async create(createProvinciaDto: CreateProvinciaDto): Promise<Provincia> {
    const provincia = this.provinciaRepository.create(createProvinciaDto);
    return await this.provinciaRepository.save(provincia);
  }

  async findAll(): Promise<Provincia[]> {
    return await this.provinciaRepository.find({
      relations: ['localidades'],
    });
  }

  async findOne(id: number): Promise<Provincia> {
    const provincia = await this.provinciaRepository.findOne({
      where: { provinciaId: id },
      relations: ['localidades'],
    });

    if (!provincia) {
      throw new NotFoundException(`Provincia con ID ${id} no encontrada`);
    }

    return provincia;
  }

  async update(
    id: number,
    updateProvinciaDto: UpdateProvinciaDto,
  ): Promise<Provincia> {
    const provincia = await this.findOne(id);
    Object.assign(provincia, updateProvinciaDto);
    return await this.provinciaRepository.save(provincia);
  }

  async remove(id: number): Promise<void> {
    const provincia = await this.findOne(id);
    await this.provinciaRepository.remove(provincia);
  }
}
