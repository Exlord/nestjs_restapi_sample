import { Test, TestingModule } from '@nestjs/testing';
import { AuthService } from '../src/auth/auth.service';
import { UsersService } from '../src/users/users.service';
import { JwtService } from '@nestjs/jwt';

const mockUsers = {
  findByEmail: jest.fn().mockResolvedValue({ id: 'u1', email: 'a@b.com', password: '$2b$10$saltsaltsaltsalt' , role: 'user' })
};
const mockJwt = { sign: jest.fn().mockReturnValue('token') };
const bcrypt = require('bcrypt');
jest.spyOn(bcrypt, 'compare').mockImplementation(() => Promise.resolve(true));

describe('AuthService', () => {
  let service: AuthService;
  beforeEach(async () => {
    const module: TestingModule = await Test.createTestingModule({
      providers: [
        AuthService,
        { provide: UsersService, useValue: mockUsers },
        { provide: JwtService, useValue: mockJwt },
      ],
    }).compile();
    service = module.get<AuthService>(AuthService);
  });

  it('login returns token', async () => {
    const res = await service.login('a@b.com', 'pass');
    expect(res.access_token).toBeDefined();
  });
});
