import type { FastifyRequest } from 'fastify';
import type { JwtPayload } from '../../modules/auth/types/jwt-payload.type';

export type AuthenticatedRequest = FastifyRequest & {
  cookies: {
    refreshToken?: string;
  };
};

export type AuthenticatedUserRequest = FastifyRequest & {
  user: JwtPayload;
};
