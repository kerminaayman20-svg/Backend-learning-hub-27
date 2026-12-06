import { Body, Controller, Delete, Get, Param, Patch, Post } from '@nestjs/common';
import { LessonsService } from './lessons.service.js';
import { CreateCourseDto } from '../cources/dtos/create-course.dto.js';
import { CreateLessonDto } from './dtos/create-lesson.dto.js';

@Controller()
export class LessonsController {
    private lessonService:LessonsService;
    constructor(lessonService:LessonsService){
        this.lessonService=lessonService;
    }
    @Get("/courses/:courseId/lessons")
    public getAlllessons(@Param("courseId") id:string){
        return this.lessonService.getAllLessons(id);
    }
    @Patch("/courses/:courseId/lessons/reorder")
    public reorderLessons(@Param('courseId') courseId: string,@Body('lessonIds') lessonIds: number[]){
        return this.lessonService.reorderLessons(courseId,lessonIds);
    }
    @Delete("/lessons/:id")
    public deletsLesson(@Param("id") id:string){
        return this.lessonService.deleteLesson(id);
    }
    @Post("/courses/:courseId/lessons")
    public addLesson(@Param("courseId") courseId :string,@Body() data:CreateLessonDto){
        return this.lessonService.addLesson(courseId,data);
    }

}
