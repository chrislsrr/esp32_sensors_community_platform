import { USER_REPOSITORY } from '../../core/constants';
import { User } from './user.entity';

export const userProvider = [
  {
    provide: USER_REPOSITORY,
    useValue: User,
  },
];
