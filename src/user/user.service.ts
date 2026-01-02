import { BadRequestException, Injectable } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import type { Request } from 'express';
import { User } from 'src/entities/user.entity';
import { Repository } from 'typeorm';
import { CreateUserDto } from './dto/create-user.dto';
import { UpdateUserDto } from './dto/update-user.dto';

@Injectable()
export class UserService {
  constructor(
    @InjectRepository(User)
    private userRepo: Repository<User>,
  ) {}

  async updateHashedRefreshToken(
    userId: string,
    hashedRefreshToken: string | null,
  ) {
    const result = await this.userRepo.update(
      { id: userId },
      { hashedRefreshToken: hashedRefreshToken! },
    );

    return result;
  }

  async create(createUserDto: CreateUserDto) {
    const user = this.userRepo.create(createUserDto);
    const savedUser = await this.userRepo.save(user);
    // omit password before returning
    Object.assign(savedUser, { password: undefined, updatedAt: undefined });
    return savedUser;
  }

  async findAll() {
    return await this.userRepo.find();
  }

  async findOne(id: string) {
    return await this.userRepo.findOne({ where: { id } });
  }

  async findByEmail(email: string) {
    return await this.userRepo.findOne({ where: { email } });
  }

  async getProfile(req: Request) {
    const userId = (req.user as { id: string }).id;
    const user = await this.userRepo.findOne({
      where: { id: userId },
      select: [
        'firstName',
        'lastName',
        'email',
        'avatarUrl',
        'id',
        'createdAt',
      ],
    });

    if (!user) {
      throw new BadRequestException('User not found');
    }

    // Object.assign(user, { password: undefined, updatedAt: undefined });
    return user;
  }

  async update(id: string, updateUserDto: UpdateUserDto) {
    return await this.userRepo.update(id, updateUserDto);
  }

  async remove(id: string) {
    return await this.userRepo.delete(id);
  }
}
