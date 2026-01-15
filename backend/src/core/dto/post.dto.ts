import { User } from '../../modules/user/user.entity';

export interface PostDto {
  title: string;
  content: string;
  user?: User;
  userId: number;
}
