import { BadRequestException, Body, Controller, Delete, Get, Param, Post, UseGuards } from '@nestjs/common';

@Controller('/orders')
export class AppController {
  // GET HELLOWORLD
  @Get()
  helloWorld() {
    return "Hello World"
  }
}
