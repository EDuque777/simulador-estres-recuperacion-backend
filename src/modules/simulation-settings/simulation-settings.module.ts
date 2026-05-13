import { Module } from '@nestjs/common';
import { JwtModule } from '@nestjs/jwt';
import { JwtAuthGuard } from '../../common/guards/jwt-auth.guard';
import { SimulationSettingsController } from './simulation-settings.controller';
import { SimulationSettingsService } from './simulation-settings.service';

@Module({
  imports: [JwtModule.register({})],
  controllers: [SimulationSettingsController],
  providers: [SimulationSettingsService, JwtAuthGuard],
})
export class SimulationSettingsModule {}
