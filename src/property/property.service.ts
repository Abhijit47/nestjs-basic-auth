import { Injectable, NotFoundException } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Property } from 'src/entities/property.entity';
import { DEFAULT_PAGE_SIZE } from 'src/utils/constants';
import { Repository } from 'typeorm';
import { CreatePropertyDto } from './dto/createProperty-dto';
import { IdParamDto } from './dto/idParams.dto';
import { PaginationDto } from './dto/pagination.dto';
import { UpdatePropertyDto } from './dto/updateProperty.dto';

@Injectable()
export class PropertyService {
  constructor(
    @InjectRepository(Property) private propertyRepo: Repository<Property>,
  ) {}

  async findAll(paginationDTO: PaginationDto) {
    const properties = await this.propertyRepo.find({
      skip: paginationDTO.skip,
      take: paginationDTO.limit ?? DEFAULT_PAGE_SIZE,
      comment: 'pagination example',
    });
    return properties;
  }

  async create(dto: CreatePropertyDto) {
    return await this.propertyRepo.save(dto);
  }

  async update({ id }: IdParamDto, dto: UpdatePropertyDto) {
    return await this.propertyRepo.update({ id }, dto);
  }

  async findOne({ id }: IdParamDto) {
    const property = await this.propertyRepo.findOne({
      where: { id },
    });

    if (!property) throw new NotFoundException('Property not found');

    return property;
  }

  async destroy({ id }: IdParamDto) {
    return await this.propertyRepo.delete({ id });
  }
}
