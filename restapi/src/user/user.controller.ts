import { Body, ClassSerializerInterceptor, Controller, Get, Post, UseInterceptors } from '@nestjs/common';
import { UserService } from './user.service.js';
import { CreateUserDto } from './dto/create-user.dto.js';
import { UserResponseDto } from './dto/user-response.dto.js';

@Controller({ path: 'users', version: '2' })
export class UserController {
  constructor(private readonly userService: UserService) {}

  @Get()
  getAllUsers() {
    return this.userService.findAll()
  }

  @Post()
  createUser(@Body() body: CreateUserDto): UserResponseDto {
    // giả lập thêm mới user;
    return new UserResponseDto(body);
  }
}
