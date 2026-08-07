import { Controller } from '@nestjs/common';
import { SquadsService } from './squads.service';

@Controller('squads')
export class SquadsController {
  constructor(private readonly service: SquadsService) {}
}
