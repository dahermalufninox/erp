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
import { ProvinciasService } from './provincias.service';
import { CreateProvinciaDto, UpdateProvinciaDto } from './dto/provincia.dto';
import { JwtAuthGuard } from '../../auth/guards/jwt-auth.guard';

@Controller('provincias')
@UseGuards(JwtAuthGuard)
export class ProvinciasController {
  constructor(private readonly provinciasService: ProvinciasService) {}

  @Post()
  create(@Body() createProvinciaDto: CreateProvinciaDto) {
    return this.provinciasService.create(createProvinciaDto);
  }

  @Get()
  findAll() {
    return this.provinciasService.findAll();
  }

  @Get(':id')
  findOne(@Param('id', ParseIntPipe) id: number) {
    return this.provinciasService.findOne(id);
  }

  @Patch(':id')
  update(
    @Param('id', ParseIntPipe) id: number,
    @Body() updateProvinciaDto: UpdateProvinciaDto,
  ) {
    return this.provinciasService.update(id, updateProvinciaDto);
  }

  @Delete(':id')
  remove(@Param('id', ParseIntPipe) id: number) {
    return this.provinciasService.remove(id);
  }
}
