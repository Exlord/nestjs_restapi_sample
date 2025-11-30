import { Controller, Post, Body, UseGuards, Request, Get, Query, Param, Put, Delete } from '@nestjs/common';
import { EvaluationsService } from './evaluations.service';
import { AuthGuard } from '@nestjs/passport';
import { RolesGuard } from '../common/guards/roles.guard';
import { Roles } from '../common/decorators/roles.decorator';
import { CreateEvaluationDto } from './dto/create-evaluation.dto';
import { UpdateEvaluationDto } from './dto/update-evaluation.dto';
import { ApiBearerAuth, ApiTags } from '@nestjs/swagger';

@ApiTags('evaluations')
@ApiBearerAuth()
@Controller('evaluations')
export class EvaluationsController {
  constructor(private svc: EvaluationsService) {}

  @UseGuards(AuthGuard('jwt'))
  @Post()
  create(@Body() dto: CreateEvaluationDto, @Request() req) {
    return this.svc.create(dto, req.user?.id);
  }

  @UseGuards(AuthGuard('jwt'))
  @Get()
  findAll(@Query('page') page = '1', @Query('limit') limit = '10') {
    const p = parseInt(page as string, 10) || 1;
    const l = Math.min(parseInt(limit as string, 10) || 10, 100);
    return this.svc.findAll(p, l);
  }

  @UseGuards(AuthGuard('jwt'))
  @Get(':id')
  findOne(@Param('id') id: string) {
    return this.svc.findOne(id);
  }

  @UseGuards(AuthGuard('jwt'))
  @Put(':id')
  update(@Param('id') id: string, @Body() dto: UpdateEvaluationDto) {
    return this.svc.update(id, dto);
  }

  @UseGuards(AuthGuard('jwt'), RolesGuard)
  @Roles('admin')
  @Delete(':id')
  remove(@Param('id') id: string) {
    return this.svc.remove(id);
  }
}
