import { Controller, Get , Query} from '@nestjs/common';
import { ProfileDto} from './profile.dto';
import { ProfileService } from './profile.service';

@Controller('profile')
export class ProfileController {
    constructor(private readonly profileService:ProfileService){}

    @Get("get")
    async getProfile(@Query() dto:ProfileDto){
        
        return this.profileService.getProfile(dto);
    }
}
