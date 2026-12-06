import { Controller, Get, Query ,Param,Post, Body, Patch, Search} from '@nestjs/common';
import { CourcesService, Course } from './cources.service.js';
import { CreateCourseDto } from './dtos/create-course.dto.js';
import { UpdateCourseDto } from './dtos/update-course.dto.js';

@Controller('courses')
export class CourcesController {
    private courseService:CourcesService;
    constructor(courseService:CourcesService){
        this.courseService=courseService;
    }

    @Get()
    public getCourses(@Query("search") search?:string){
        return this.courseService.getAllCourses(search);
    }

    @Get('/:id')
    public getCourseById(@Param("id") id:string){
        return this.courseService.getCourseById(id);
    }

    @Post()
    public createCourse(@Body() body:CreateCourseDto){
        return this.courseService.createNewCourse(body);
    }

    @Patch("/:id")
    public updateCourse(@Param("id") id:string,@Body() body:UpdateCourseDto){
        return this.courseService.updateCourse(id,body);
    }
}
