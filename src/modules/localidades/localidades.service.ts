import { Injectable, NotFoundException } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository } from 'typeorm';
import { Localidad } from '../../entities/localidad.entity';
import { CreateLocalidadDto, UpdateLocalidadDto } from './dto/localidad.dto';

@Injectable()
export class LocalidadesService {
  constructor(
    @InjectRepository(Localidad)
    private localidadRepository: Repository<Localidad>,
  ) {}

  async create(createLocalidadDto: CreateLocalidadDto): Promise<Localidad> {
    const localidad = this.localidadRepository.create(createLocalidadDto);
    return await this.localidadRepository.save(localidad);
  }

  async findAll(): Promise<Localidad[]> {
    return await this.localidadRepository.find({
      relations: ['provincia'],
    });
  }

  async findByProvincia(provinciaId: number): Promise<Localidad[]> {
    return await this.localidadRepository.find({
      where: { provinciaId },
      relations: ['provincia'],
    });
  }

  async findOne(id: number): Promise<Localidad> {
    const localidad = await this.localidadRepository.findOne({
      where: { localidadId: id },
      relations: ['provincia'],
    });

    if (!localidad) {
      throw new NotFoundException(`Localidad con ID ${id} no encontrada`);
    }

    return localidad;
  }

  async update(
    id: number,
    updateLocalidadDto: UpdateLocalidadDto,
  ): Promise<Localidad> {
    const localidad = await this.findOne(id);
    Object.assign(localidad, updateLocalidadDto);
    return await this.localidadRepository.save(localidad);
  }

  async remove(id: number): Promise<void> {
    const localidad = await this.findOne(id);
    await this.localidadRepository.remove(localidad);
  }
}
