import {
  Body,
  Controller,
  Get,
  Param,
  ParseIntPipe,
  Patch,
  Post,
  Query,
  UseGuards,
} from '@nestjs/common';
import { ApiKeyGuard } from '../common/guards/api-key.guard.js';
import { CourcesService } from './cources.service.js';
import { CreateCourseDto } from './dtos/create-course.dto.js';
import { UpdateCourseDto } from './dtos/update-course.dto.js';
import type { Course } from './cources.service.js';

@Controller('courses')
@UseGuards(ApiKeyGuard)
export class CourcesController {
  private courseService: CourcesService;

  constructor(courseService: CourcesService) {
    this.courseService = courseService;
  }

  @Get()
  public getCourses(@Query('search') search?: string): Course[] {
    return this.courseService.getAllCourses(search);
  }

  @Get('/:id')
  public getCourseById(@Param('id', ParseIntPipe) id: number): Course {
    return this.courseService.getCourseById(id);
  }

  @Post()
  public createCourse(@Body() body: CreateCourseDto): Course {
    return this.courseService.createNewCourse(body);
  }

  @Patch('/:id')
  public updateCourse(
    @Param('id', ParseIntPipe) id: number,
    @Body() body: UpdateCourseDto,
  ): Course {
    return this.courseService.updateCourse(id, body);
  }
}