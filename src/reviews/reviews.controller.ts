import { Body, Controller , Post, Req} from '@nestjs/common';
import { ReviewsService } from './reviews.service';
import { reviewsDto } from './reviews.dto';
import type { Request } from 'supertest';

@Controller('reviews')
export class ReviewsController {
    constructor(private reviewService:ReviewsService){
    }

    @Post("post")
    async postReview(@Body() dto:reviewsDto, @Req() req:Request){
        const token = req.cookies['token'];
        return await this.reviewService.SubmitReview(dto,token);
    }
}
