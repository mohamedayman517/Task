import { Injectable } from '@nestjs/common';
import { InjectModel } from '@nestjs/mongoose';
import { Model } from 'mongoose';
import { Section, SectionDocument } from './schemas/section.schema';
import { CreateSectionDto } from './dto/create-section.dto';
import { WebsiteIdeaDto } from './dto/website-idea.dto';

@Injectable()
export class SectionsService {
  constructor(
    @InjectModel(Section.name) private sectionModel: Model<SectionDocument>,
  ) {}

  async create(createSectionDto: CreateSectionDto): Promise<Section> {
    const createdSection = new this.sectionModel(createSectionDto);
    return createdSection.save();
  }

  async findAll(): Promise<Section[]> {
    return this.sectionModel.find().exec();
  }

  async generateSections(websiteIdeaDto: WebsiteIdeaDto): Promise<Section[]> {
    // في الواقع، هنا يمكن استخدام AI لتوليد محتوى حقيقي بناءً على الفكرة
    // لكن حسب المتطلبات، سنقوم بإرجاع أقسام وهمية
    
    // إنشاء أقسام وهمية بناءً على الفكرة المقدمة
    const dummySections = [
      { title: 'Hero', content: `Welcome to our ${websiteIdeaDto.idea || 'website'}!` },
      { title: 'About', content: `We are the best in ${websiteIdeaDto.idea || 'our business'}.` },
      { title: 'Contact', content: 'Email us at contact@example.com' },
    ];
    
    // حفظ الأقسام في قاعدة البيانات
    const createdSections = await this.sectionModel.insertMany(dummySections);
    
    // إرجاع الأقسام المنشأة حديثًا فقط
    return createdSections;
  }
}