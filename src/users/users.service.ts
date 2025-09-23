import { Injectable, NotFoundException, UnprocessableEntityException, HttpException } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository } from 'typeorm';
import { User, UserRole } from './entities/user.entity';
import { CreateUserDto } from './dto/create-user.dto';
import { UpdateUserDto } from './dto/update-user.dto';
import { MailService } from 'src/common/mail.service';
@Injectable()
export class UsersService {
  constructor(
    @InjectRepository(User)
    private usersRepository: Repository<User>,
    private mailService : MailService
  ) {}

  async create(createUserDto: CreateUserDto){
    try{
      let userExist = await this.findByEmail(createUserDto?.email);
      if (userExist) throw new UnprocessableEntityException("Email already registered , please login using credentials.")
      let password = createUserDto.password
      const user = this.usersRepository.create(createUserDto);
      const user_details = await this.usersRepository.save(user);
      this.mailService.sendMail(
      user.email,
      {email : user.email, user_name : user.name, password}
      );
      return {
        status : 1,
        message : "User registered successfully",
        resultSet: user_details
      }
    }catch(err){
      console.log("error in user create function >>>", err);
      throw new HttpException(
        (err.response && err.response.message) || err.message || 'Failed to register the user.',
        err.status || 0,
      );
    }
  }

  async findAll(): Promise<User[]> {
    return await this.usersRepository.find({
      where: { isActive: true },
      order: { createdAt: 'DESC' },
    });
  }

  async findOne(id: string): Promise<User> {
    const user = await this.usersRepository.findOne({
      where: { id, isActive: true },
    });
    if (!user) {
      throw new NotFoundException(`User with ID ${id} not found`);
    }
    return user;
  }

  async findByEmail(email: string): Promise<User | null> {
    return await this.usersRepository.findOne({
      where: { email, isActive: true },
    });
  }

  async update(id: string, updateUserDto: UpdateUserDto): Promise<User> {
    const user = await this.findOne(id);
    Object.assign(user, updateUserDto);
    return await this.usersRepository.save(user);
  }

  async remove(id: string): Promise<void> {
    const user = await this.findOne(id);
    user.isActive = false;
    await this.usersRepository.save(user);
  }

  async findByRole(role: UserRole): Promise<User[]> {
    return await this.usersRepository.find({
      where: { role, isActive: true },
      order: { name: 'ASC' },
    });
  }

  async updateLastLogin(id: string): Promise<void> {
    await this.usersRepository.update(id, {
      lastLoginAt: new Date(),
    });
  }
} 