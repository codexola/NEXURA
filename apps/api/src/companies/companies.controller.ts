import {
  Body,
  Controller,
  Get,
  Param,
  Post,
  UseGuards,
} from '@nestjs/common';
import { ApiBearerAuth, ApiOperation, ApiTags } from '@nestjs/swagger';
import { CompaniesService } from './companies.service';
import { CreateCompanyDto } from './dto/create-company.dto';
import { CurrentUser } from '../common/decorators/current-user.decorator';
import { Roles } from '../common/decorators/roles.decorator';
import { RolesGuard } from '../common/guards/roles.guard';
import type { AuthUser } from '../common/types';

@ApiTags('companies')
@ApiBearerAuth()
@Controller('companies')
export class CompaniesController {
  constructor(private readonly companies: CompaniesService) {}

  @Post()
  @UseGuards(RolesGuard)
  @Roles('super-admin')
  @ApiOperation({ summary: 'Create a company / tenant (super admin)' })
  create(@Body() dto: CreateCompanyDto) {
    return this.companies.create(dto);
  }

  @Get()
  @ApiOperation({ summary: 'List companies I can access' })
  list(@CurrentUser() user: AuthUser) {
    return this.companies.listForUser(user);
  }

  @Get(':id')
  @ApiOperation({ summary: 'Get a company I am a member of' })
  get(@Param('id') id: string, @CurrentUser() user: AuthUser) {
    return this.companies.getForUser(id, user);
  }
}
