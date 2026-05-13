-- CreateTable
CREATE TABLE "simulation_settings" (
    "id" TEXT NOT NULL,
    "userId" TEXT NOT NULL,
    "initialStress" DOUBLE PRECISION NOT NULL,
    "externalPressure" DOUBLE PRECISION NOT NULL,
    "recoveryRate" DOUBLE PRECISION NOT NULL,
    "duration" DOUBLE PRECISION NOT NULL,
    "timeStep" DOUBLE PRECISION NOT NULL,
    "createdAt" TIMESTAMP(3) NOT NULL DEFAULT CURRENT_TIMESTAMP,
    "updatedAt" TIMESTAMP(3) NOT NULL,

    CONSTRAINT "simulation_settings_pkey" PRIMARY KEY ("id")
);

-- CreateIndex
CREATE UNIQUE INDEX "simulation_settings_userId_key" ON "simulation_settings"("userId");

-- AddForeignKey
ALTER TABLE "simulation_settings" ADD CONSTRAINT "simulation_settings_userId_fkey" FOREIGN KEY ("userId") REFERENCES "users"("id") ON DELETE CASCADE ON UPDATE CASCADE;
