import {
  Controller,
  Get,
  Post,
  Body,
  Patch,
  Param,
  Delete,
  UseGuards,
  ParseIntPipe,
} from '@nestjs/common';
import { LocalidadesService } from './localidades.service';
import { CreateLocalidadDto, UpdateLocalidadDto } from './dto/localidad.dto';
import { JwtAuthGuard } from '../../auth/guards/jwt-auth.guard';

@Controller('localidades')
@UseGuards(JwtAuthGuard)
export class LocalidadesController {
  constructor(private readonly localidadesService: LocalidadesService) {}

  @Post()
  create(@Body() createLocalidadDto: CreateLocalidadDto) {
    return this.localidadesService.create(createLocalidadDto);
  }

  @Get()
  findAll() {
    return this.localidadesService.findAll();
  }

  @Get('provincia/:provinciaId')
  findByProvincia(@Param('provinciaId', ParseIntPipe) provinciaId: number) {
    return this.localidadesService.findByProvincia(provinciaId);
  }

  @Get(':id')
  findOne(@Param('id', ParseIntPipe) id: number) {
    return this.localidadesService.findOne(id);
  }

  @Patch(':id')
  update(
    @Param('id', ParseIntPipe) id: number,
    @Body() updateLocalidadDto: UpdateLocalidadDto,
  ) {
    return this.localidadesService.update(id, updateLocalidadDto);
  }

  @Delete(':id')
  remove(@Param('id', ParseIntPipe) id: number) {
    return this.localidadesService.remove(id);
  }
}
