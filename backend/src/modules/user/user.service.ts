import { Inject, Injectable } from '@nestjs/common';
import { User } from './user.entity';
import { USER_REPOSITORY } from '../../core/constants';
import { SignupUserDto } from '../../core/dto/signupUser.dto';
import { PayloadDto } from '../../core/dto/payload.dto';

@Injectable()
export class UserService {
  constructor(
    @Inject(USER_REPOSITORY) private readonly userRepository: typeof User,
  ) {}

  public async findOneByEmail(email: string): Promise<User> {
    return this.userRepository.findOne({ where: { email } });
  }

  public async create(user: SignupUserDto): Promise<User> {
    return this.userRepository.create(user);
  }

  public async findOneByPayload(payload: PayloadDto): Promise<User> {
    return this.userRepository.findOne({
      where: {
        id: payload.id,
        email: payload.email,
        password: payload.password,
        username: payload.username,
      },
    });
  }

  public async findAll(): Promise<User[]> {
    return this.userRepository.findAll();
  }

  /**
   * Get user by id
   * @param id Id of user
   */
  public async findOneById(id: number): Promise<User> {
    return this.userRepository.findOne({ where: { id: id } });
  }
}
