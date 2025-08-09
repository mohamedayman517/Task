import { Controller, Get, Post, Body, HttpException, HttpStatus } from '@nestjs/common';
import { SectionsService } from './sections.service';
import { CreateSectionDto } from './dto/create-section.dto';
import { WebsiteIdeaDto } from './dto/website-idea.dto';
import { Section } from './schemas/section.schema';

@Controller('sections')
export class SectionsController {
  constructor(private readonly sectionsService: SectionsService) {}

  @Post()
  create(@Body() createSectionDto: CreateSectionDto) {
    return this.sectionsService.create(createSectionDto);
  }

  @Get()
  findAll() {
    return this.sectionsService.findAll();
  }

  @Post('generate')
  async generateSections(@Body() websiteIdeaDto: WebsiteIdeaDto): Promise<Section[]> {
    try {
      return await this.sectionsService.generateSections(websiteIdeaDto);
    } catch (error) {
      throw new HttpException(
        'Failed to generate sections',
        HttpStatus.INTERNAL_SERVER_ERROR,
      );
    }
  }
}