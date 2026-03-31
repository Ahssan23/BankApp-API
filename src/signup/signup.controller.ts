import { Controller, Post ,Body} from '@nestjs/common';
import { SignupService } from './signup.service';
import { CreateUserDto } from './create-user.dto';

@Controller('auth')
export class SignupController {
    constructor(private readonly signupService:SignupService){}
    
    @Post('signup')
    createUser(
        @Body() createUserDto:CreateUserDto,
    ){
        console.log(createUserDto);
        return this.signupService.createUser(createUserDto);
    }
}
