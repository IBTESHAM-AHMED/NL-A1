# Access Modifiers in TypeScript

## Introduction

In object oriented programming, not every property should be open to everyone. Access modifiers let us decide who can read or change the data inside a class. TypeScript gives us 4 types of access modifiers: `public`, `private`, `protected` and `readonly`.

## Example

```ts
class BankAccount {
  public owner: string;
  private balance: number;
  protected accountType: string = "General";
  readonly accountNumber: string;

  constructor(owner: string, balance: number, accountNumber: string) {
    this.owner = owner;
    this.balance = balance;
    this.accountNumber = accountNumber;
  }

  public getBalance(): number {
    return this.balance;
  }
}

class SavingsAccount extends BankAccount {
  public getAccountType(): string {
    return this.accountType;
  }
}
```

## What Each Access Modifier Does

`public` can be used from anywhere, so `owner` is open to all. It is also the default access, if we dont write any modifier before a property.

`private` can only be used inside the same class. We cannot read or modify `balance` directly from outside, so we use `getBalance()` instead.

`protected` works inside the class and its child classes only. That is why `SavingsAccount` can read `accountType`, but outside code cannot.

`readonly` means the value can be set when the object is created, but not changed later. An account number is a good example. It controls changing, not visibility, so we can combine it with the others.

One thing to remember is that TypeScript checks these rules while compiling. They don't fully protect data when the JavaScript is running.

## Conclusion

Access modifiers help protect our data and make our classes easier to understand and access accordingly.