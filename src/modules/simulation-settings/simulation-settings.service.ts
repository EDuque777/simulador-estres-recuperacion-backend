import { Injectable } from '@nestjs/common';
import { PrismaService } from '../prisma/prisma.service';
import { UpdateSimulationSettingsDto } from './dto/update-simulation-settings.dto';

export type SimulationSettingsValues = {
  initialStress: number;
  externalPressure: number;
  recoveryRate: number;
  duration: number;
  timeStep: number;
};

export type SavedSimulationSettings = SimulationSettingsValues & {
  id: string;
  userId: string;
  createdAt: Date;
  updatedAt: Date;
};

export type SaveSimulationSettingsResponse = {
  status: number;
  message: string;
  settings: SavedSimulationSettings;
};

const DEFAULT_SIMULATION_SETTINGS: SimulationSettingsValues = {
  initialStress: 60,
  externalPressure: 1.2,
  recoveryRate: 0.04,
  duration: 60,
  timeStep: 1,
};

@Injectable()
export class SimulationSettingsService {
  constructor(private readonly prisma: PrismaService) {}

  async getSettings(userId: string): Promise<SimulationSettingsValues> {
    const settings = await this.prisma.simulationSettings.findUnique({
      where: { userId },
    });

    if (!settings) {
      return DEFAULT_SIMULATION_SETTINGS;
    }

    return this.mapSettingsValues(settings);
  }

  async saveSettings(
    userId: string,
    dto: UpdateSimulationSettingsDto,
  ): Promise<SaveSimulationSettingsResponse> {
    const data = this.mapDtoToSettingsValues(dto);
    const settings = await this.prisma.simulationSettings.upsert({
      where: { userId },
      create: {
        userId,
        ...data,
      },
      update: data,
    });

    return {
      status: 200,
      message: 'Simulation settings saved successfully',
      settings,
    };
  }

  private mapDtoToSettingsValues(
    dto: UpdateSimulationSettingsDto,
  ): SimulationSettingsValues {
    return {
      initialStress: dto.initialStress,
      externalPressure: dto.externalPressure,
      recoveryRate: dto.recoveryRate,
      duration: dto.duration,
      timeStep: dto.timeStep,
    };
  }

  private mapSettingsValues(
    settings: SavedSimulationSettings,
  ): SimulationSettingsValues {
    return {
      initialStress: settings.initialStress,
      externalPressure: settings.externalPressure,
      recoveryRate: settings.recoveryRate,
      duration: settings.duration,
      timeStep: settings.timeStep,
    };
  }
}
