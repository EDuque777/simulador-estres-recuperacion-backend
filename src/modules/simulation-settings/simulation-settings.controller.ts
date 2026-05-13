import {
  Body,
  Controller,
  Get,
  HttpCode,
  HttpStatus,
  Put,
  Req,
  UseGuards,
} from '@nestjs/common';
import { JwtAuthGuard } from '../../common/guards/jwt-auth.guard';
import { UpdateSimulationSettingsDto } from './dto/update-simulation-settings.dto';
import {
  SaveSimulationSettingsResponse,
  SimulationSettingsService,
  SimulationSettingsValues,
} from './simulation-settings.service';
import type { AuthenticatedUserRequest } from '../../common/types/authenticated-request.type';

@Controller('simulation-settings')
@UseGuards(JwtAuthGuard)
export class SimulationSettingsController {
  constructor(
    private readonly simulationSettingsService: SimulationSettingsService,
  ) {}

  @Get()
  async getSettings(
    @Req() request: AuthenticatedUserRequest,
  ): Promise<SimulationSettingsValues> {
    return this.simulationSettingsService.getSettings(request.user.sub);
  }

  @Put()
  @HttpCode(HttpStatus.OK)
  async saveSettings(
    @Req() request: AuthenticatedUserRequest,
    @Body() dto: UpdateSimulationSettingsDto,
  ): Promise<SaveSimulationSettingsResponse> {
    return this.simulationSettingsService.saveSettings(request.user.sub, dto);
  }
}
