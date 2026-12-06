import { Injectable, NotFoundException } from '@nestjs/common';
import { courses } from '../cources/cources.service.js';
import { CreateLessonDto } from './dtos/create-lesson.dto.js';
export interface Lesson{
    id: number,
    title: string,
    content: string,
    order: number,
    courseId: number,
}
export const lessons:Lesson[]=[
    {
        id:1,
        title:"TypeScript Interfaces",
        content:"Introduction to interfaces",
        courseId:1,
        order:1,
    },
    {
        id:2,
        title:"JavaScript Interfaces",
        content:"Introduction to interfaces",
        courseId:2,
        order:2,
    }
]
@Injectable()
export class LessonsService {
    // Get all lessons for a spesific course
    public getAllLessons(id:string):Lesson[]{
        const cource=courses.find(c=>c.id===parseInt(id));
        if(!cource)
            throw new NotFoundException("Course not found");
        const lesson= lessons.filter(l=>l.courseId===parseInt(id));
        if(lesson.length===0)
            throw new NotFoundException("No lessons found for this course");
        return lesson;
    }
    // Add a lesson to a course
    public addLesson(id:string,data:CreateLessonDto):Lesson{
        const cource=courses.find(c=>c.id===parseInt(id));
        if(!cource)
            throw new NotFoundException("Course not found");
        const newLesson:Lesson={
            id:lessons.length +1,
            order:data.order,
            title:data.title,
            content:data.content,
            courseId:parseInt(id),
        }
        lessons.push(newLesson);
        return newLesson;
    }
    // Delete lesson
    public deleteLesson(id:string):string{
        const lessonIndex=lessons.findIndex(l=>l.id===parseInt(id));
        if (lessonIndex === -1) 
            throw new NotFoundException('Lesson not found');

        lessons.splice(lessonIndex,1);
        return "Lesson Deleted successfully";
    }
    // Reorder lessons within a course
    public reorderLessons(courseId: string, lessonIds: number[]): Lesson[] {
        const numericCourseId = parseInt(courseId);

        const course = courses.find((c) => c.id === numericCourseId);
        if (!course) 
            throw new NotFoundException('Course not found');
            

        const courseLessons = lessons.filter((l) => l.courseId === numericCourseId);

        lessonIds.forEach((lessonId, index) => {
        const lesson = courseLessons.find((l) => l.id === lessonId);
        if (lesson) 
            lesson.order = index + 1;
    });

    return courseLessons.sort((a, b) => a.order - b.order);
    }
}
