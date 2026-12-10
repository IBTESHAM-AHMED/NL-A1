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


class Employee {
    protected name : string;
    private baseSalary: number;
    constructor(name: string, baseSalary: number){
        this.name = name;
        this.baseSalary= baseSalary;
        
    }
    getDetails(){
        return `Employee: ${this.name}, Base Salary: ${this.baseSalary}`;
    }
}

export class Manager extends Employee{
    private department: string;
    constructor(name: string, baseSalary: number, department: string) {
        super (name, baseSalary);
        this.department= department;
    }
    getRoleInfo(){
        return `Manager of ${this.department}: ${this.name}`
    }
}

export async function validateAgeAsync(age: number): Promise<string>{

    return new Promise((resolve, reject)=>{
        if (age >= 18){
            setTimeout(()=>{
                resolve("Access Granted");
            }, 1000);
        }else{
            reject(new Error("Access Denied: Must be 18 or older"))
        }
    });
}