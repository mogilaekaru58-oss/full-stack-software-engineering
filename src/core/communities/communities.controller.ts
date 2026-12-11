import {
  Body,
  Controller,
  Get,
  Inject,
  Param,
  Post,
  Query,
} from '@nestjs/common';

import { CommunitiesService } from './communities.service';
import { CreateCommunityInput } from './community.type';

@Controller('api/communities')
export class CommunitiesController {
  constructor(
    @Inject(CommunitiesService)
    private readonly communitiesService: CommunitiesService,
  ) {}

  @Get()
  findAll(@Query('search') search?: string) {
    return this.communitiesService.findAll(search);
  }

  @Get(':id')
  findOne(@Param('id') id: string) {
    return this.communitiesService.findOne(id);
  }

  @Post()
  create(@Body() body: CreateCommunityInput) {
    return this.communitiesService.create(body);
  }
}
