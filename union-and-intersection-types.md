# Using Union and Intersection Types Together

## Introduction

TypeScript has two handy symbols, `|` and `&`. `|` means "either one", and `&` means "all together". Lemme elaborate how they work by examples.

## A School Example

Lets think about a school app with students and teachers. Both have a name, but each one has different roles.

```ts
type Person = { name: string };

type Student = Person & { role: "student"; course: string };
type Teacher = Person & { role: "teacher"; subject: string };

type Member = Student | Teacher;
```

Here `&` adds the common `Person` fields to each type, so we don't have to write `name` twice. Then `|` says a `Member` can be either a student or a teacher.

## Using It in a Function

```ts
function introduce(member: Member): string {
  if (member.role === "student") {
    return `${member.name} is studying ${member.course}`;
  }
  return `${member.name} teaches ${member.subject}`;
}
```

We can use `name` anytime because both types have it. On the contrary, for `course` or `subject`, we gotta check the `role` first. After that check, TypeScript knows which type we are working with. But if we try to read `course` from a teacher, it will throw an error.

## Conclusion

So basically we use `&` to share common fields and `|` to allow different options. This keeps our code short, clear and safe.
