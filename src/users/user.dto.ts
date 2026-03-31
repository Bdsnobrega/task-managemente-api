//export class UserDto {
//[x: string]: any;
//id: string;
//username: string;
//password: string;
//}

import { IsNotEmpty, IsString } from 'class-validator';

export class UserDto {
  id: string;

  @IsString()
  @IsNotEmpty()
  username: string;

  @IsString()
  @IsNotEmpty()
  password: string;
}
