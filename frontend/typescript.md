---
title: "TypeScript 手册"
---

# TypeScript手册

## 基础

TypeScript的目标是成为JavaScript程序的静态类型检查器，也就是说在你的代码运行之前（静态）运行的工具，确保程序的类型是正确的（类型检查）。

类型注解并不属于JavaScript的内容，没有任何浏览器能够直接执行不经处理的TypeScript代码。它需要经过编译才能去除或者转换TypeScript独有的代码从而让这些代码可以在浏览器上运行。

### 降级

TypeScript可以将高版本ECMAScript的代码重写为类似ECMAScript3或者ES5这样较低版本的代码，类似这样将更新或者“更高”的ES版本向下降级为更旧或者“更低”版本的代码就是所谓的**降级**。

默认情况下，TS会转化为ES3代码。可以使用 [target](https://www.typescriptlang.org/tsconfig#target) 选项将代码往较新的 ECMAScript 版本转换。

## 常见的类型

* 基本类型：string、number和boolean
* 数组
* any ：如果你不希望特定值引起类型检查错误的话可以使用它。
* 函数
* 对象类型
* 联合类型

### 变量的类型注解

```ts
let myName: string = "Alice";
```

大多数情况下不必显式声明，TypeScript会尽可能自动根据代码推断类型，

### 函数

TS允许你指定函数的输入和输出值的类型。

* 参数类型注解。

```ts
// 参数类型注解
function greet(name: string) {

console.log("你好，" + name.toUpperCase() + "！！");

}
```

* 函数类型注解。

```ts
function getFavoriteNumber(): number {
 
 return 26;
 }
```

### 对象类型

对象类型可以指定它们的某些或所有属性是*可选的*。只需要在属性名后加上 **?:**

```ts
function printName(obj: { first: string; last?: string }) {

  // ...

}

// 都是有效的

printName({ first: "Bob" });

printName({ first: "Alice", last: "Alisson" });
```

### 联合类型

​*联合*​（Union）类型是组合类型的一种方式。联合类型是由两个或更多其他类型形成的类型，表示值可以是这些类型中的​*任意一个*​。

```ts
function printId(id: number | string) {

  console.log("你的 ID 是：" + id);

}

// 正常运行

printId(101);

// 正常运行

printId("202");
```

只有当某个操作对联合的每个成员都有效时，TypeScript 才允许你对联合类型值进行操作。例如，如果你有一个 `string | number` 的联合类型，那么你不能使用仅适用于 `string` 的方法：

```ts
function printId(id: number | string) {

  console.log(id.toUpperCase());
Property 'toUpperCase' does not exist on type 'string | number'. Property 'toUpperCase' does not exist on type 'number'.
}
```

解决方法是使用代码来**紧缩**联合类型的范围：

TypeScript 知道只有 `string` 的 `typeof` 值为 `"string"`

```ts
function printId(id: number | string) {

  if (typeof id === "string") {

    // 在这个分支中，id 的类型是 'string'

    console.log(id.toUpperCase());

  } else {

    // 在这里，id 的类型是 'number'

    console.log(id);

  }

}
```

### 类型别名

```ts
type Point = {

  x: number;

  y: number;

};

// 与前面的示例完全相同

function printCoord(pt: Point) {

  console.log("x 的坐标值是 " + pt.x);

  console.log("y 的坐标值是 " + pt.y);

}
```

类型别名可以命名联合类型:

```ts
type ID = number | string;
```

### 接口

*接口声明*是命名对象类型的另一种方式：

```ts
interface Point {

  x: number;

  y: number;

}
```

👀️类型别名和接口的区别
几乎所有的 `interface` 功能都可以在 `type` 中使用，关键区别在于不能重新开放类型以添加新的属性，而接口始终是可扩展的。

Interface 扩展接口

```ts
interface Animal {
name: string
}
interface Bear extends Animal {
honey: boolean
}

const bear = getBear()
bear.name
bear.honey
```

Type 通过“&”扩展类型

```ts
type Animal = {
  name: string
}

type Bear = Animal & { 
  honey: Boolean 
}

const bear = getBear();
bear.name;
bear.honey;
```

### 类型断言

* 可以使用*类型断言*来指定更具体的类型:

```ts
const myCanvas = document.getElementById("main_canvas") as HTMLCanvasElement;
```

你也可以使用尖括号语法（除非代码在 `.tsx` 文件中），效果是一样的：

```ts
const myCanvas = <HTMLCanvasElement>document.getElementById("main_canvas");
```

* 非空断言操作符（后缀！）
  
  ```ts
  function liveDangerously(x?: number | null) {
  
  // 没有错误
  
  console.log(x!.toFixed());
  
  }
  ```
* 定义用户自定义的类型守卫：
  只需定义一个返回类型为*类型断言*的函数:

```ts
function isFish(pet: Fish | Bird): pet is Fish {

  return (pet as Fish).swim !== undefined;

}
```

`pet is Fish` 是我们的类型断言。

### never类型

TypeScript使用`never`类型来表示一个不应存在的状态。

* `never`类型可以赋值给任何类型，然而，没有任何类型可以赋值给`never`（除了never本身）。

## 函数进阶

### 约束

有时候我们想要关联两个值，但只能对某个子集的类型的值进行操作。

* 使用*约束*来限制类型参数可以接受的类型的子集。

```ts
function longest<Type extends { length: number }>(a: Type, b: Type) {

  if (a.length >= b.length) {

    return a;

  } else {

    return b;

  }

}
```

由于我们在上述例子中将`Type`约束为{`length:number`}，我们可以访问`a`和`b`参数的`.length`属性。如果没有类型约束，我们可能将无法访问这些属性，因为这些传入的值可能是没有`length`属性的其他类型。

### 指定类型参数

```ts
const arr = combine<string | number>([1, 2, 3], ["hello"]);
```

类型参数是用于*关联多个值的类型*，如果类型参数在函数签名中只被使用一次，它就没有任何关联内容。

### 可选参数

在TypeScript中使用`?`将参数标记为*可选的*：

```ts
function f(x?: number) {

  // ...

}

f(); // 可以

f(10); // 可以
```

👀️在 JavaScript 中，如果你用比参数多的实参调用一个函数，多余的实参会被忽略。TypeScript 的行为也是一样的。参数较少（类型相同）的函数总是可以替代参数较多的函数。

### 函数重载

在 TypeScript 中，我们可以通过编写*重载签名*来指定可以以不同方式调用的函数。为此，我们先编写一些函数签名（通常是两个或更多），然后再编写函数的具体实现。

```ts
function makeDate(timestamp: number): Date;

function makeDate(m: number, d: number, y: number): Date;

function makeDate(mOrTimestamp: number, d?: number, y?: number): Date {

  if (d !== undefined && y !== undefined) {

    return new Date(y, mOrTimestamp, d);

  } else {

    return new Date(mOrTimestamp);

  }

}
```

🚀️TypeScript只能解析函数调用为单个重载，因此不能用可能返回其中某一个类型的值调用它。

```ts
function len(s: string): number;

function len(arr: any[]): number;

function len(x: any) {

  return x.length;

}
```

```ts
len(""); // OK

len([0]); // OK

len(Math.random() > 0.5 ? "hello" : [0]);

No overload matches this call. Overload 1 of 2, '(s: string): number', gave the following error.
```

### 其他需要了解的类型

* void ：在Js中，不返回任何值的函数会隐式返回`undefined`值。然而，在TypeScript中，`void`和`undefined`并不相同。
* object：特殊类型`object`指代任何非原始类型的值。`object` 不是 `Object`。请**总是**使用 `object`！在 TypeScript 中，函数类型被认为是 `object` 类型。
* unknown：表示任意值。这与any类型类似，但更安全，因为无法对unknown值进行任何操作。
* never：表示永远不会观察到的值。当ts确定联合类型中没有剩余的选项时，也会出现never。
* Function：全局类型的Function描述了Js中所有函数值的属性，如bind、call、apply等。这些Function类型的属性值总是可以调用，这些调用返回 `any`：

```ts
function doSomething(f: Function) {

  return f(1, 2, 3);

}
```

### 剩余参数

除了使用可选参数和重载来实现函数接受任意数量的参数外，我们还可以使用*剩余参数*定义接受**不确定数量**实参的函数。

剩余参数位于其他参数之后，使用`...`语法：

```ts
function multiply(n: number, ...m: number[]) {

  return m.map((x) => n * x);

}
```

### 函数的可赋值性

* 对于返回类型为`void`的上下文类型并不会强制函数不返回任何值。当实现一个带有`void`返回类型的上下文函数类型时（

```ts
type voidFunc=()=>void
```

），它可以返回任何其他值，但是该返回值会被忽略。

**存在一种特殊情况，** 当字面函数定义的返回类型为void时，该函数必须不返回任何内容:

```ts
function f2(): void {

  // @ts-expect-error

  return true;

}
```

## 对象类型

对象类型可以是匿名的、可以通过接口命名、可以通过类型别名命名。

### 属性修饰符

* 可选属性：在属性名末尾添加？表示属性是可选的。
  在js中即使属性从未被设置，我们仍然可以访问它——它只会给我们返回undefined的值。
* 只读属性：可以标记为`readonly`，标记的属性在类型检查期间无法被写入。但这并要不意味着它的内部内容无法改变，只是表示该属性本身无法被改变。

```ts
interface Home {

  readonly resident: { name: string; age: number };

}

function visitForBirthday(home: Home) {

  // 我们可以读取和更新‘home.resident’的属性。

  console.log(`生日快乐，${home.resident.name}！`);

  home.resident.age++;

}

function evict(home: Home) {

  // 但是我们无法直接写入‘Home’的‘resident’属性本身。

  home.resident = {

Cannot assign to 'resident' because it is a read-only property.    name: "Victor the Evictor",

    age: 42,

  };

}
```

使用映射修饰符可以去除`readonly`特性。

### 多余属性检查

在对象创建并赋值给对象类型时更加彻底地验证对象。

如果确定对象还可以具有一些额外的属性，那么我们可以这样定义它:

```ts
interface SquareConfig {

  color?: string;

  width?: number;

  [propName: string]: any;

}
```

将对象赋值给另一个变量可以绕过这样的检查。

### 扩展类型

在interface上使用`extends`关键字可以复制其他命名成员。`interface` 也可以从多个类型进行扩展。

### 交叉类型

* 使用`&`运算符进行定义，新类型具有**Colorful**和**Circle**的所有成员：

```ts
interface Colorful {

  color: string;

}

interface Circle {

  radius: number;

}

type ColorfulCircle = Colorful & Circle;
```

### ReadonlyArray类型

* `ReadonlyArray` 是一种特殊类型，用于描述不应该被修改的数组。
* 与属性的 `readonly` 修饰符不同，普通的 `Array` 和 `ReadonlyArray` 之间的可赋值性不是双向的。

```ts
let x: readonly string[] = [];

let y: string[] = [];

x = y;

y = x;

The type 'readonly string[]' is 'readonly' and cannot be assigned to the mutable type 'string[]'.
```

### 元组类型

元组类型是另一种Array类型，它确切地知道它包含多少个元素，以及在特定位置包含的确切类型。

```ts
type StringNumberPair = [string, number];
```

* 元组可以通过在元素类型后面写一个问号 (`?`) 来拥有可选属性。可选的元组元素只能出现在末尾。
* 元组还可以拥有剩余元素，它们必须是数组/元组类型。

```ts
type StringNumberBooleans = [string, number, ...boolean[]];

type StringBooleansNumber = [string, ...boolean[], number];

type BooleansStringNumber = [...boolean[], string, number];
```

元组类型有readonly变体，可以通过在前面加上`readonly`修饰符来指定：

```
function doSomething(pair: readonly [string, number]) {

  // ...

}
```

但不允许在`readonly`元组的任何属性上进行写操作。

## 类型操作

### 泛型

泛型类只能在实例方面使用泛型。

### 通用约束

通过创建具有某个属性的接口。然后使用这个接口和`extends`关键字来表示我们的约束:

```ts
interface Lengthwise {

  length: number;

}

function loggingIdentity<Type extends Lengthwise>(arg: Type): Type {

  console.log(arg.length); // 现在我们知道它有 .length 属性，所以不会再出现错误

  return arg;

}
```

### 在泛型约束中使用类型参数

比如，我们想根据对象的属性名获取对象的属性，确保不会意外地获取一个在`obj`上不存在地属性：

```ts
function getProperty<Type, Key extends keyof Type>(obj: Type, key: Key) {

  return obj[key];

}

let x = { a: 1, b: 2, c: 3, d: 4 };

getProperty(x, "a");

getProperty(x, "m");

Argument of type '"m"' is not assignable to parameter of type '"a" | "b" | "c" | "d"'.
```

### typeof运算符

值和类型不是相同的东西。

### 索引访问类型

在进行索引时，你只能使用类型，这意味着不能使用`const`来进行变量引用。但是可以使用类型别名来进行类似的重构：

```ts
const key = "age";

type Age = Person[key];

Type 'key' cannot be used as an index type.
'key' refers to a value, but is being used as a type here. Did you mean 'typeof key'?
```

```ts
type key = "age";

type Age = Person[key];
```

## 类

* 通过构造函数以外的方式明确初始化字段，可以使用
  
  ### 类继承
  
  可以使用`implements`子句来**检查**一个类是否满足特定的接口。若类未能正确实现接口，将会发出错误地提示:

```ts
class Ball implements Pingable {

Class 'Ball' incorrectly implements interface 'Pingable'. Property 'ping' is missing in type 'Ball' but required in type 'Pingable'.  pong() {

    console.log("pong!");

  }

}
```

类也可以实现多个接口，例如 `class C implements A, B{`。

类还可以使用`extends`从基类继承。派生类具有其基类的所有属性和方法。

### 成员可见性

* 类成员的默认可见性是`public`。
* `protected`成员只对自己、以及声明它们的子类可见。
* `private`跟`protected`类似但不允许从子类中访问该成员：

```ts
class Base {

  private x = 0;

}

const b = new Base();

// 无法从类外部访问

console.log(b.x);

Property 'x' is private and only accessible within class 'Base'.
```

### 类的运行时this

* 箭头函数：如果一个函数再调用时经常丢失其`this`上下文，那么使用箭头函数属性。

## 模块

### 非模块文件

* 任何没有`import`声明、`export`声明或顶级`await`的JavaScript文件都应被视为脚本而不是模块。
* 脚本文件中声明的变量和类型处于共享的全局作用域。
  如果你有一个当前没有任何`import`或`export`声明的文件，但你希望将其视为一个 模块，可以添加以下代码行：
  ```ts
  export {};
  ```

这将使文件成为一个不导出任何内容的模块。

### ES模块语法

* 使用以下格式讲导入进行重命名: `import { old as new } :`

```ts
import { pi as π } from "./maths.js";
```

* 使用声明`* as name`讲所有导出的对象放入单个命名空间中：

```ts
// @filename: app.ts

import * as math from "./maths.js";

console.log(math.pi);

const positivePhi = math.absolute(math.phi);

          const positivePhi: number
```


---

## 相关文档

- JavaScript文档学习 — TypeScript 的基础
- [React学习](./react.md) — TypeScript 在 React 中的应用
- Excalidraw项目拷打 — TS 大型项目实战分析
- Excalidraw项目优化方向 — TS 类型系统设计优化
- React面试题 — TS 相关面试题补充
- AI Agent学习路线 — Agent 开发中 TS 的应用
- 前端学习索引 — 编程学习总导航
