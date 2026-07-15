import {
  Body,
  Controller,
  Get,
  Param,
  Patch,
  Query,
  UseGuards,
} from '@nestjs/common';
import { ApiBearerAuth, ApiOperation, ApiTags } from '@nestjs/swagger';
import { UserStatus } from '@prisma/client';
import { UsersService } from './users.service';
import { UpdateProfileDto } from './dto/update-profile.dto';
import { CurrentUser } from '../common/decorators/current-user.decorator';
import { Roles } from '../common/decorators/roles.decorator';
import { RolesGuard } from '../common/guards/roles.guard';
import type { AuthUser } from '../common/types';

@ApiTags('users')
@ApiBearerAuth()
@Controller('users')
export class UsersController {
  constructor(private readonly users: UsersService) {}

  @Get('me/profile')
  @ApiOperation({ summary: 'Get my full profile' })
  getMyProfile(@CurrentUser('id') userId: string) {
    return this.users.getProfile(userId);
  }

  @Patch('me/profile')
  @ApiOperation({ summary: 'Update my profile' })
  updateMyProfile(
    @CurrentUser('id') userId: string,
    @Body() dto: UpdateProfileDto,
  ) {
    return this.users.updateProfile(userId, dto);
  }

  @Get()
  @UseGuards(RolesGuard)
  @Roles('super-admin', 'hr')
  @ApiOperation({ summary: 'List users (admin/HR)' })
  list(@Query('status') status?: UserStatus) {
    return this.users.list(status);
  }

  @Patch(':id/status')
  @UseGuards(RolesGuard)
  @Roles('super-admin', 'hr')
  @ApiOperation({ summary: 'Approve/suspend a user (admin/HR)' })
  setStatus(
    @Param('id') id: string,
    @Body('status') status: UserStatus,
    @CurrentUser() _actor: AuthUser,
  ) {
    return this.users.setStatus(id, status);
  }
}
