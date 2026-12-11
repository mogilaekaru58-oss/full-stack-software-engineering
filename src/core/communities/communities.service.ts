import { Injectable, NotFoundException } from '@nestjs/common';
import { randomUUID } from 'crypto';
import { Community, CreateCommunityInput } from './community.type';

@Injectable()
export class CommunitiesService {
  private communities: Community[] = [];

  findAll(search?: string): Community[] {
    if (!search) {
      return this.communities;
    }

    return this.communities.filter((community) =>
      community.name.toLowerCase().includes(search.toLowerCase()),
    );
  }

  findOne(id: string): Community {
    const community = this.communities.find((item) => item.id === id);

    if (!community) {
      throw new NotFoundException('Community not found');
    }

    return community;
  }

  create(input: CreateCommunityInput): Community {
    const community: Community = {
      id: randomUUID(),
      name: input.name,
      description: input.description,
      type: input.type,
      createdAt: new Date(),
    };

    this.communities.push(community);

    return community;
  }
}
