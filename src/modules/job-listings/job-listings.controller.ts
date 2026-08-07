import { Controller } from '@nestjs/common';
import { JobListingsService } from './job-listings.service';

@Controller('job-listings')
export class JobListingsController {
  constructor(private readonly service: JobListingsService) {}
}
