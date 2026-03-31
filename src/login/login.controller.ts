import { Controller,Post,Body ,Res} from '@nestjs/common';
import { LoginService } from './login.service';
import { LoginDto } from './login.dto';
import type { Response } from 'express';

@Controller('auth')
export class LoginController {
    constructor(private readonly loginService:LoginService){}

    @Post("login")
   async login(@Body() loginDto:LoginDto,@Res({ passthrough: true }) res: Response){

        // console.log(loginDto)
        const service= await this.loginService.login(loginDto)
        res.cookie('sessionId', service?.jwt, {
      httpOnly: true,   // JS can't touch it
      secure: true,     // HTTPS only
      sameSite: 'strict',
      maxAge: 7 * 24 * 60 * 60 * 1000, // 7 days
      path: '/',
    });
      // console.log(service?.jwt);
    return service;
    }
}
