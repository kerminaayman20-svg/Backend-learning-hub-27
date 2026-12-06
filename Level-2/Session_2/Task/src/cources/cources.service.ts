import { Injectable, NotFoundException } from '@nestjs/common';
import { CreateCourseDto } from './dtos/create-course.dto.js';
import { UpdateCourseDto } from './dtos/update-course.dto.js';

export interface Course{
    id: number,
    title: string,
    description: string,
    instructor: string,
    category: string,
    duration: number,
}
export const courses:Course[]=[
    {
        id:1,
        title:"Introduction to TypeScript",
        description:"Learn TypeScript fundamentals",
        category:"programming",
        duration:20,
        instructor:"Ahmed",
    }
]
@Injectable()
export class CourcesService {
    // Create new course
    public createNewCourse(data:CreateCourseDto):Course{
        const newCourse:Course={
            id:courses.length +1,
            title:data.title,
            description:data.description,
            duration:data.duration,
            instructor:data.instructor,
            category:data.category,
        }
        courses.push(newCourse);
        return newCourse;
    }
    // Get all courses
    public getAllCourses(search?:string):Course[]{
        if(!search)
            return courses;

        const normalizedSearch = search.toLowerCase().trim();
        return courses.filter(c =>
        c.title.toLowerCase().includes(normalizedSearch));
        
    }

    // get course by id
    public getCourseById(id:string):Course{
        const course=courses.find(c=>c.id===parseInt(id));
        if(!course)
            throw new NotFoundException("Course not found");
        return course;
    }

    // update course by id
    public updateCourse(id:string,data:UpdateCourseDto):Course{
        const course=courses.find(c=>c.id===parseInt(id));
        if(!course)
            throw new NotFoundException("Course not found");
        if(data.category!== undefined)
            course.category=data.category;
        if(data.description!== undefined)
            course.description=data.description;
        if(data.duration !== undefined)
            course.duration=data.duration;
        if(data.instructor!== undefined)
            course.instructor=data.instructor;
        if(data.title!== undefined)
            course.title=data.title;

        return course;

    }

}
