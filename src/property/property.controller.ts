import {
  Body,
  Controller,
  Delete,
  Get,
  Param,
  Patch,
  Post,
  Query,
  ValidationPipe,
} from '@nestjs/common';
import { CreatePropertyDto } from './dto/createProperty-dto';
import { IdParamDto } from './dto/idParams.dto';
import { PaginationDto } from './dto/pagination.dto';
import { UpdatePropertyDto } from './dto/updateProperty.dto';
import { PropertyService } from './property.service';

@Controller('property')
export class PropertyController {
  constructor(private propertyService: PropertyService) {}

  @Get()
  findAll(@Query() paginationDTO: PaginationDto) {
    return this.propertyService.findAll(paginationDTO);
  }

  @Post()
  // @UsePipes(new ValidationPipe({ whitelist: true, forbidNonWhitelisted: true }))
  // @HttpCode(202)
  // create(@Req() request: Request) {
  create(
    @Body(
      new ValidationPipe({
        whitelist: true,
        forbidNonWhitelisted: true,
        groups: ['create'],
        always: true,
      }),
    )
    dto: CreatePropertyDto,
  ) {
    return this.propertyService.create(dto);
  }

  @Patch(':id')
  update(
    @Param() param: IdParamDto,
    // @Param('id', ParseIdPipe) id, // using custom pipe
    @Body() body: UpdatePropertyDto,
  ) {
    return this.propertyService.update(param, body);
  }

  @Get(':id')
  // findOne(@Req() request: Request) {
  // findOne(@Param('id', ParseIntPipe) id, @Query('sort', ParseBoolPipe) sort) {
  //   return this.propertyService.findOne(id);
  // }
  findOne(@Param() param: IdParamDto) {
    return this.propertyService.findOne(param);
  }

  @Delete(':id')
  // destroy(@Req() request: Request) {
  // destroy(@Param('id', ParseIntPipe) id) {
  //   return this.propertyService.destroy();
  // }
  destroy(@Param() param: IdParamDto) {
    return this.propertyService.destroy(param);
  }
}
