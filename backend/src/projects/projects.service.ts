import { Injectable, NotFoundException } from '@nestjs/common';
import { PrismaService } from '../prisma/prisma.service.js';
import { CreateProjectDto } from './dto/create-project.dto.js';
import { UpdateProjectDto } from './dto/update-project.dto.js';

@Injectable()
export class ProjectsService {
  constructor(private readonly prisma: PrismaService) {}

  findPublished() {
    return this.prisma.project.findMany({
      where: { published: true },
      orderBy: { createdAt: 'desc' },
    });
  }

  async findPublishedById(id: string) {
    const project = await this.prisma.project.findFirst({
      where: { id, published: true },
    });
    if (!project) throw new NotFoundException('Loyiha topilmadi');
    return project;
  }

  findAllForAdmin() {
    return this.prisma.project.findMany({
      orderBy: { createdAt: 'desc' },
    });
  }

  async findByIdForAdmin(id: string) {
    const project = await this.prisma.project.findUnique({ where: { id } });
    if (!project) throw new NotFoundException('Loyiha topilmadi');
    return project;
  }

  create(dto: CreateProjectDto) {
    return this.prisma.project.create({
      data: {
        name: dto.name,
        type: dto.type,
        category: dto.category ?? '',
        description: dto.description,
        tech: dto.tech ?? [],
        demo: dto.demo ?? '',
        github: dto.github ?? '',
        image: dto.image ?? '',
        published: dto.published ?? true,
      },
    });
  }

  async update(id: string, dto: UpdateProjectDto) {
    await this.findByIdForAdmin(id);
    return this.prisma.project.update({
      where: { id },
      data: {
        ...dto,
        category: dto.category ?? undefined,
        tech: dto.tech ?? undefined,
        demo: dto.demo ?? undefined,
        github: dto.github ?? undefined,
        image: dto.image ?? undefined,
      },
    });
  }

  async remove(id: string) {
    await this.findByIdForAdmin(id);
    await this.prisma.project.delete({ where: { id } });
    return { success: true };
  }
}
