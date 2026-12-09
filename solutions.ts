export function multiplyValue(value: number, multiplier?: number) {
    if (multiplier === undefined)
        return value * 2;
    return value * multiplier;
};

export function processInput(value: string | number | boolean) {
    if (typeof value === "string") {

        return value.trim().toLowerCase();
    } else if (typeof value === "number") {
        return value * 10;
    } else if (typeof value === "boolean") {
        if (value === true) {
            return value = "Active"
        } else {
            return value = "Inactive"
        }
    }
}

export function formatCoordinate(location:readonly[number, number, string]){

    const [latitude, longitude, locationName]= location;
    return `Location: ${locationName} (${latitude}, ${longitude})`
}

export function concatenateArrays <T>(...arrays:T[][]){
    const result: T[]=[];
    for (const element of arrays){ 
        result.push(...element);
    }
    return result;
}


export interface Course{
    title :string,
    students :number,
    isPublished :boolean
}
export function getPopularCourses(courses: Course[],minStudents :number){

     return courses.filter(
        (course)=>course.students>=minStudents && course.isPublished===true
     )
}


export function pluckValues<T,K extends keyof T>(items: T[],key:K){

    return items.map((item)=>{
        return item[key];
    })
}