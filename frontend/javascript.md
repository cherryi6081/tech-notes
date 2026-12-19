---
title: "JavaScript 文档学习"
---

## 简介

### 在控制台中实现多行输入

* 如果你在按Enter的同时按住Shift，则控制台会将其视为换行符，并允许你键入另一行。

## 语法和类型

### 基础知识

* JavaScript区分大小写，并使用**Unicode**字符集。
  例如，单词 Früh（德语中意为“早”）可以用作变量名。

```js
const Früh = "foobar";
```

* 如果一个语句单独成行，则不需要分号。
* JavaScript的源代码从左到右进行扫描，并转换为一系列输入元素。这些元素是标记、控制字符、行中止符、注释或空白字符（**空格、制表符和换行符都被视为空白字符**）。

### 注释

* 嵌套快注释:

```js
/* You can /* nest comments *\/ by escaping slashes */
```

即，通过插入反斜杠将*/模式拆开。

🚀️ **注意:** JavaScript文件的开头看到这种注释语法:`#!usr/bin/env/ node`。这被称为**hashbang注释**语法，是一种特殊注释，用于指定应执行脚本的特定JavaScript引擎的路径。

### 声明与初始化

* **var**
  可选地将其初始化为一个值。可以用于声明**局部变量**和**全局变量**。
  **let**
  声明一个块作用域局部变量，可选地将其初始化为一个值。
  
  如果变量未带初始化器声明，则它被赋为undefined。
  
  **const**
  声明一个块作用域的只读常量。

变量在使用前应始终声明。在严格模式下，赋值给未声明的变量是一个错误（过去允许）。

### 标识符

* 通常以字母、下划线_或者美元符号$开头。后续字符可以是数字。

### 变量提升

用var声明的变量会被提升，这意味着可以在其作用域中的任何位置引用该变量，即使其声明尚未到达。但是，如果在变量声明之前访问它，其值始终为undefined，因为只有其声明和默认初始化会被提升。

* `var` 声明只提升声明而不提升其值。

### 全局变量

全局变量实际上是全局对象的属性。在网页中，全局对象是window。

### 常量

`const` 只阻止*重新赋值*，而不阻止*突变*。赋值给常量的对象的属性不受保护。

```js
const MY_OBJECT={ key : "value"};
MY_OBJECT.key="otherValue";
```

同样，数组的内容也不受保护。

```js
const MY_ARRAY = ["HTML", "CSS"];
MY_ARRAY.push("JAVASCRIPT");
console.log(MY_ARRAY); // ['HTML', 'CSS', 'JAVASCRIPT'];
```

## 数据结构和类型

### 数据类型（八种）

* 7种原始数据类型:

1. Boolean布尔值。true和false。
2. null。表示空值的特殊关键字。（因为JS区分大小写，null与Null、NULL或任何其他变体都不同）
3. undefined。一个顶级属性表示其值未定义。
4. Number数字。JS中Number是双精度64位浮点格式的数值类型。
5. BigInt。任意精度的整数。数字后面跟n表示这是一个BigInt类型的整数。
6. String字符串。
7. Symbol。一种实例唯一且不可变的数据类型。

* 对象。函数是该语言的另一个基本元素，在技术上函数也是一种对象。

### 数字与“+”运算符

* 数字+“字符串"时，JS会将数字值转换为字符串。
* 对于所有其他运算符，JS不将数字值转换为字符串。

```js
"37" - 7; // 30
"37" * 7; // 259
```

### 将字符串转换为数字

* parseInt( )只返回整数，最佳实践是始终包含基数参数。
  
  ```js
  parseInt("101", 2); // 5
  ```
* parseFloat( )
* Number( )
* 另一种方式是使用+（一元运算符）隐式执行数字转换。这与Number( )函数的过程相同。

## 字面量

### 数值字面量

* 整数字面量的前导 `0`（零），或前导 `0o`（或 `0O`）表示它是*八进制*。
* 前导 `0b`（或 `0B`）表示一个*二进制*整数字面量。
* 整数字面量上的尾随 `n` 后缀表示 [`BigInt`](https://mdn.org.cn/en-US/docs/Web/JavaScript/Reference/Global_Objects/BigInt) 字面量。[`BigInt`](https://mdn.org.cn/en-US/docs/Web/JavaScript/Reference/Global_Objects/BigInt) 字面量可以使用上述任何基数。请注意，不允许使用 `0123n` 这样的前导零八进制语法，但 `0o123n` 是可以的。

### 浮点字面量

浮点字面量必须至少有一个数字，并且要么有一个小数点，要么有一个 `e`（或 `E`）。

### 对象字面量

可以将数字或字符串字面量用作属性的名称。或者将一个对象嵌套在另一个对象中。

```js
`const car = { manyCars: { a: "Saab", b: "Jeep" }, 7: "Mazda" };`
```

对象属性名称可以是任何字符串，包括空字符串。如果属性名称不是有效的 JavaScript [标识符](https://mdn.org.cn/en-US/docs/Glossary/Identifier)或数字，则必须用引号括起来。

* 无效标识符的属性名称不能作为点 (`.`) 属性访问。它们必须使用方括号表示法 (`[]`) 访问。

```js
const unusualPropertyNames = {
  "": "An empty string",
  "!": "Bang!",
};
```

```js
console.log(unusualPropertyNames[""]); // An empty string
console.log(unusualPropertyNames["!"]); // Bang!
```

### 字符串字面量

字符串字面量是零个或多个字符，用双引号 (`"`) 或单引号 (`'`) 括起来。

### 模板字面量

模板字面量用反引号 (`` ` ``)（[重音符](https://zh.wikipedia.org/wiki/%E5%8F%8D%E5%BC%95%E5%8F%B7)）字符括起来。

```js
// String interpolation
const name = "Lev",
 time = "today";
`Hello ${name}, how are you ${time}?`;
```

```js
// 传统方式
const str = '第一行\n第二行\n第三行'

// 模板字面量方式
const str = `第一行
第二行
第三行`
```

### 在字符串中使用特殊字符

要在字符串中包含字面反斜杠，必须使用反斜杠字符（转义）。例如，要将文件路径 `c:\temp` 赋值给字符串，请使用以下内容：

```js
const home = "c:\\temp";
```

还可以通过在换行符前加上反斜杠来转义换行符。反斜杠和换行符都从字符串的值中移除。

```js
const str =
"this string  \
is broken  \
across multiple  \
lines.";
console.log(str); // this string is broken across multiple lines.
```

## 控制流和错误处理

* 不要将原始布尔值 `true` 和 `false` 与 [`Boolean`](https://mdn.org.cn/en-US/docs/Web/JavaScript/Reference/Global_Objects/Boolean) 对象的 true 和 false 值混淆！
  
  ```js
  const b = new Boolean(false);
  if (b) {
  // this condition evaluates to true
  }
  if (b == true) {
  // this condition evaluates to false
  }
  ```
* 如果 `finnally`块返回一个值，则该值将成为整个 `try...catch...finally`结构的返回值，无论 `try`和 `catch`块中是否存在任何 `return`语句。`finally` 块对返回值的覆盖也适用于在 `catch` 块内抛出或重新抛出的异常

## 循环和迭代

### label语句

label语句提供了一个标识符以便可以在程序的其他地方引用它。然后使用 `break`或 `continue`语句来指示程序中断循环或继续执行。如果 `continue` 带有label语句 的标签，程序将从 `label` 语句的顶部继续执行。

* label的值可以是任何不是保留字的JS标识符。

```js
break label;
```

### for...in语句

for...in语句会用一个指定的变量来迭代一个对象的所有可枚举**属性**。

```js
for (variable in object)
  statement
```

### for...of语句

for...of语句会创建一个循环用于迭代可迭代对象（包括Array、Map、Set、arguments对象等）。

* `for...in` 迭代属性名，而 `for...of` 迭代属性值：
  ```js
  const arr = [3, 5, 7];
  arr.foo = "hello";
  
  for (const i in arr) {
     console.log(i);
  }
  // "0" "1" "2" "foo"
  
  for(const i of arr){
  	console.log(i);
  }
  // Logs: 3 5 7
  ```

`for...of` 和 `for...in` 语句也可以与[解构](https://mdn.org.cn/en-US/docs/Web/JavaScript/Reference/Operators/Destructuring)一起使用。例如，你可以使用 [`Object.entries()`](https://mdn.org.cn/en-US/docs/Web/JavaScript/Reference/Global_Objects/Object/entries) 同时遍历对象的键和值。

```js
const obj = { foo: 1, bar: 2 };

for(const [key, val] of Object.entries(obj)){
console.log(key, val);
}
//"foo" 1
//"bar" 2
```

## 函数

函数声明和表达式可以嵌套，这形成了*作用域链*。

```js
function addSquares(a, b){
  function square(x){
//statements
	}
...
}
```

### 函数表达式

* 函数也可以通过函数表达式创建。这样的函数可以是匿名函数；它不必有名字。然而，函数表达式可以提供一个名称，以允许函数引用自身。
  
  ```js
  const square = function( number ) {
    return number*number;
  };
  ```
* 方法是作为对象属性的函数。
* 事实证明，函数本身就是对象——反过来，这些对象也具有方法。call（）和apply（）方法可以用于实现此目标。
  
  ### 函数提升
  
  JS解释器将整个函数声明提升到当前作用域的顶部。
  
  * 函数提升只适用于函数声明——**不适用于函数表达式**。下面的代码将不起作用：

```js
console.log(square(5)); // ReferenceError: Cannot access 'square' before initialization
const square = function (n) {
  return n * n;
};
```

### 立即调用的函数表达式（IIFE）

它直接调用定义为表达式的函数。它看起来像这样：

```js
(function () { 
// Do something 
})( );
```

```js
const value = (function () {
// Do something
return someValue;
})();
```

这几乎等同于直接编写函数体，但有一些独特的优点

* 它创建了一个额外的变量[作用域](https://mdn.org.cn/en-US/docs/Web/JavaScript/Guide/Functions#function_scopes_and_closures)，这有助于将变量限制在它们有用的地方。
* 它现在是一个*表达式*而不是一系列*语句*。这允许你在初始化变量时编写复杂的计算逻辑。

### 闭包

**闭包是任何引用某些变量的源代码片段**（最常见的是函数），即使声明这些变量的作用域已退出，闭包也会“记住”这些变量。

### 命名冲突

当闭包作用域中的两个参数或变量具有相同的名称时，会发生*命名冲突*。更深层嵌套的作用域具有优先权。这就是作用域链。链中的第一个是最内层的作用域，最后一个是最外层的作用域。

### 使用argument对象

使用 `arguments` 对象，你可以用比正式声明接受的参数更多的参数来调用函数。

* arguments变量是“类数组”的，但不是一个数组。因为它具有带编号的索引和 `length`属性。但是它又不具备所有数组的操作方法。

## 表达式和运算符

* `x++` 或 `++x`。`运算符 操作数` 形式称为**前缀**一元运算符，`操作数 运算符` 形式称为**后缀**一元运算符。`++` 和 `--` 是 JavaScript 中唯一的后缀运算符——所有其他运算符，如 `!`、`typeof` 等都是前缀的。

### 赋值运算符

仅当左侧操作数为[空值](https://mdn.org.cn/en-US/docs/Glossary/Nullish)（`null` 或 `undefined`）时，才会评估右侧操作数并将其赋值给左侧。

| 空值合并赋值 | x ??= f() | x ?? (x = f()) |
| ------------ | --------- | -------------- |

### 避免赋值链

只有最外层/最左侧的变量会被声明；赋值链中的其他变量**不会**被 `const`/`let`/`var` 语句声明。例如：

```js
const z = y = x = f( );
```

此语句似乎声明了变量 `x`、`y` 和 `z`。然而，它实际上只声明了变量 `z`。`y` 和 `x` 要么是对不存在变量的无效引用（在[严格模式](https://mdn.org.cn/en-US/docs/Web/JavaScript/Reference/Strict_mode)下），要么更糟糕的是，在[宽松模式](https://mdn.org.cn/en-US/docs/Glossary/Sloppy_mode)下会隐式为 `x` 和 `y` 创建[全局变量](https://mdn.org.cn/en-US/docs/Glossary/Global_variable)

### 比较运算符

在大多数情况下，如果两个操作数类型不同，JavaScript 会尝试将它们转换为适合比较的类型。此行为通常会导致对操作数进行数值比较。比较中类型转换的唯一例外是 `===` 和 `!==` 运算符，它们执行**严格相等和不等**比较。这些运算符在检查相等性之前不会尝试将操作数转换为兼容类型。

* 严格相等（===）：操作数相等且类型相同。

### 算术运算符

* 一元加号（+）：尝试将操作数转换为数字（如果它不是数字的话）。`+"3"` 返回 `3`。`+true` 返回 `1`。
* 幂运算符（**）：计算 `base` 的 `exponent` 次幂，即 `base^exponent`。`2 ** 3` 返回 `8`。`10 ** -1` 返回 `0.1`。

### 位运算符

* 零填充右移/无符号右移（a>>>b）：将 `a` 的二进制表示右移 `b` 位，丢弃移出的位，并从左侧移入零。

### 逻辑操作符

```
* 空值合并运算符（??）：expr1??expr2
  如果 `expr1` 既不是 `null` 也不是 `undefined`，则返回 `expr1`；否则，返回 `expr2`。
```

### BigInt运算符

* 无符号右移不接受 [BigInt](https://mdn.org.cn/en-US/docs/Web/JavaScript/Reference/Global_Objects/BigInt) 值。这是因为 BigInt 没有固定宽度，因此严格来说它没有“最高位”。
* BigInt 和数字不能相互替换——不能在计算中混合使用它们。

### 一元运算符

delete运算符删除对象的属性。

```js
delete object.property;
```

### 关系运算符

* in运算符
  如果指定属性在指定对象中则返回 `true`。
  ```js
  propNameOrNumber in objectName
  ```

其中 `propNameOrNumber` 是表示属性名或数组索引的字符串、数字或符号表达式，`objectName` 是对象的名称。

```js
const trees = ["redwood", "bay", "cedar", "oak", "maple"];0 in trees; // returns true
"bay" in trees; // returns false
// (you must specify the index number, not the value at that index)
"length" in trees; // returns true (length is an Array property)
```

### 可选链

[可选链](https://mdn.org.cn/en-US/docs/Web/JavaScript/Reference/Operators/Optional_chaining)语法 (`?.`) 在对象已定义且非 `null` 时执行链式操作，否则短路操作并返回 `undefined`。这允许您对可能为 `null` 或 `undefined` 的值进行操作而不会导致 `TypeError`。

```js
maybeObject?.property;
maybeFunction?.();
```

## 数字和字符串

### 数字

在JS中，数字采用双精度64位二进制格式实现。除了能够表示浮点数之外，数字类型还有三个符号值:Infinity、-Infinity和NaN。

### 十进制数字

十进制字面量可以以0开头，后跟另一个十进制数字。但如果前导0之后的所有数字都小于8，则该数字被解释为八进制数字。这被认为是遗留语法，在严格模式下会导致语法错误。

### 二进制数字

二进制数字语法使用前导0后跟b或B（0b或0B）。

### 八进制数字

八进制数字的标准语法前缀是0o

### 十六进制数字

十六进制数字语法使用前导0后跟x或者X（0x或0X）。

### 数字分隔符

可以在数字之间插入下划线（_）以提高可读性。

```js
1_000_000_000_000
1_050.95
0b1010_0001_1000_0101
```

### Number对象

内置的Number对象具有数值常数的属性，例如最大值、非数字和无穷大。

```js
const biggestNum = Number.MAX_VALUE;
```

### BigInts

数字值的一个缺点是它们只有64位。与数字相比，BigInt值在表示大整数时具有更高的精度。但是，它们不能表示浮点数。

```js
const bigintDiv=5n/2n;  //2n
```

Math函数不能用于BigInt值，它们只适用于数字。BigInt最适合处理二进制数据。

### 正则表达式

在 JavaScript 中，正则表达式也是对象。

* 使用正则表达式**字面量**，它由斜杠之间的模式组成，如下所示：

```js
const re = / ab+c /;
```

正则表达式字面量在脚本加载时编译正则表达式。如果正则表达式保持不变，使用这种方式可以提高性能。

* 或者调用 [`RegExp`](https://mdn.org.cn/en-US/docs/Web/JavaScript/Reference/Global_Objects/RegExp) 对象的构造函数，如下所示:
  ```js
  const re = new RegExp("ab+c");
  ```

使用构造函数提供正则表达式在运行时编译。当你知道正则表达式模式会改变（例如用户输入获取它时），请使用构造函数。

## 索引集合

如果你想用单个元素初始化一个数组并且该元素恰好是一个Number，你必须使用方括号语法。当一个单个Number值传递给Array（）构造函数时，它被解释为arrayLength。

```js
const arr = [42];  //这将创建一个只包含一个元素（数字42）的数组
```

```js
const arr = Array(42);  //这将创建一个没有元素且arr.length被设置为42的数组。
```

可以使用Array.of静态方法创建包含单个元素的数组。

```js
const arr = Array.of( 9.3);
```

### 引用数组元素

由于元素也是属性，所以你也可以使用属性访问器访问数组的其他属性。

```js
const arr = ["one", "two", "three"];
arr[2]; // three
arr["length"]; // 3
```

如果你向数组操作符提供一个非整数值，则会在表示数组的对象中创建一个属性，而不是数组元素。

```js
const arr = [];
arr[3.4] = "Oranges";
console.log(arr.length); // 0
```

你也可以给 `length`属性赋值，写入一个比存储项数量短的值会截断数组。写入0会完全清空数组。

```js
const cats = ["Dusty", "Misty", "Twiggy"];
console.log(cats.length); // 3
cats.length = 2;
console.log(cats); // [ 'Dusty', 'Misty' ]
```

### 迭代数组

传递给 `forEach` 的函数会为数组中的每个项执行一次，并将数组项作为参数传递给该函数。未赋值的值不会在 `forEach` 循环中迭代。

```js
const sparseArray = ["first", "second", , "fourth"];

sparseArray.forEach((element) => {
console.log(element);
});
// Logs:
// first
// second
// fourth
```

但如果手动将 `undefined` 赋给该元素，则*会*被列出。

### 数组方法

[`Array`](https://mdn.org.cn/en-US/docs/Web/JavaScript/Reference/Global_Objects/Array) 对象有以下方法：

[`pop()`](https://mdn.org.cn/en-US/docs/Web/JavaScript/Reference/Global_Objects/Array/pop) 方法从数组中移除最后一个元素并返回该元素。
[`shift()`](https://mdn.org.cn/en-US/docs/Web/JavaScript/Reference/Global_Objects/Array/shift) 方法从数组中移除第一个元素并返回该元素。
[`unshift()`](https://mdn.org.cn/en-US/docs/Web/JavaScript/Reference/Global_Objects/Array/unshift) 方法向数组前端添加一个或多个元素，并返回数组的新长度。
[`slice()`](https://mdn.org.cn/en-US/docs/Web/JavaScript/Reference/Global_Objects/Array/slice) 方法提取数组的一部分并返回一个新数组。
[`splice()`](https://mdn.org.cn/en-US/docs/Web/JavaScript/Reference/Global_Objects/Array/splice) 方法从数组中移除元素并（可选地）替换它们。它返回从数组中移除的项。
[`flat()`](https://mdn.org.cn/en-US/docs/Web/JavaScript/Reference/Global_Objects/Array/flat) 方法返回一个新数组，其中所有子数组元素都递归地连接到其中，直到指定深度。

```js
let myArray = [1, 2, [3, 4]];
myArray = myArray.flat(); // myArray is now [1, 2, 3, 4], since the [3, 4] subarray is flattened
```

[`indexOf()`](https://mdn.org.cn/en-US/docs/Web/JavaScript/Reference/Global_Objects/Array/indexOf) 方法在数组中搜索 `searchElement` 并返回第一个匹配项的索引。
[`lastIndexOf()`](https://mdn.org.cn/en-US/docs/Web/JavaScript/Reference/Global_Objects/Array/lastIndexOf) 方法类似于 `indexOf`，但从末尾开始向后搜索。
查找数组中给定元素**最后出现的位置索引。**
[`find()`](https://mdn.org.cn/en-US/docs/Web/JavaScript/Reference/Global_Objects/Array/find) 方法返回 `callback` 返回 `true` 的第一个项。
[`findLast()`](https://mdn.org.cn/en-US/docs/Web/JavaScript/Reference/Global_Objects/Array/findLast) 方法返回 `callback` 返回 `true` 的最后一个项。
[`findIndex()`](https://mdn.org.cn/en-US/docs/Web/JavaScript/Reference/Global_Objects/Array/findIndex) 方法返回 `callback` 返回 `true` 的第一个项的索引。
[`every()`](https://mdn.org.cn/en-US/docs/Web/JavaScript/Reference/Global_Objects/Array/every) 方法在数组中每个项的 `callback` 都返回 `true` 时返回 `true`。
[`some()`](https://mdn.org.cn/en-US/docs/Web/JavaScript/Reference/Global_Objects/Array/some) 方法在数组中至少一个项的 `callback` 返回 `true` 时返回 `true`。

### 稀疏数组

数组可以包含“空槽”，这与填充了 `undefined` 值的槽不同。
在其他操作中（最显著的是数组迭代方法），空槽会被跳过。

### 使用数组存储其他属性

数组也可以像对象一样使用，用于存储相关信息。

```js
const arr = [1, 2, 3];
arr.property = "value";
console.log(arr.property); // "value"
```

### 使用类数组对象

一些 JavaScript 对象，例如 [`NodeList`](https://mdn.org.cn/en-US/docs/Web/API/NodeList)（由 [`document.getElementsByTagName()`](https://mdn.org.cn/en-US/docs/Web/API/Document/getElementsByTagName) 返回）或在函数体内可用的 [`arguments`](https://mdn.org.cn/en-US/docs/Web/JavaScript/Reference/Functions/arguments) 对象，表面上看起来和行为都像数组，但并不共享它们的所有方法。`arguments` 对象提供了 [`length`](https://mdn.org.cn/en-US/docs/Web/JavaScript/Reference/Global_Objects/Function/length) 属性，但并未实现像 [`forEach()`](https://mdn.org.cn/en-US/docs/Web/JavaScript/Reference/Global_Objects/Array/forEach) 这样的数组方法。但你可以使用 [`Function.prototype.call()`](https://mdn.org.cn/en-US/docs/Web/JavaScript/Reference/Global_Objects/Function/call) 间接调用它们。

## 键控集合

### Object和Map的比较：

* Object的键是字符串或符号，而Map的键可以是任意值。
* Map的size可以轻松获取，而对于Object你必须手动跟踪大小。
* Map的迭代是按照元素的插入顺序进行的。
  当存在对单个元素进行操作的逻辑时，使用Object。

### WeakMap对象

一个 [`WeakMap`](https://mdn.org.cn/en-US/docs/Web/JavaScript/Reference/Global_Objects/WeakMap) 是一个键值对的集合，其键必须是对象或[未注册的符号](https://mdn.org.cn/en-US/docs/Web/JavaScript/Reference/Global_Objects/Symbol#shared_symbols_in_the_global_symbol_registry)，值可以是任何任意的[JavaScript 类型](https://mdn.org.cn/en-US/docs/Web/JavaScript/Guide/Data_structures)，并且它不会对其键创建强引用。也就是说，对象作为 `WeakMap` 中的键存在并不会阻止该对象被垃圾回收。

### Set对象

Set对象是唯一值的集合(任何类型的任意值的集合)。其中的值只能出现一次。

### Array和Set之间的转换

可以使用Array.from或展开语法从Set创建一个Array。

```js
Array.from(mySet);

mySet2 = new Set([1,2,3,4]);
```

### Map和Set的键值相等性

* 相等性类似于全等比较运算符 ===。
* -0和+0被认为是相等的。
* NaN被认为与自身相等。

## 使用对象

* 使用初始化器创建的对象称为*普通对象*，因为它们是 [`Object`](https://mdn.org.cn/en-US/docs/Web/JavaScript/Reference/Global_Objects/Object) 的实例，而不是任何其他对象类型。
* 你也可以使用 [`class`](https://mdn.org.cn/en-US/docs/Web/JavaScript/Reference/Classes) 语法而不是 `function` 语法来定义构造函数。
  
  ### 使用Object.create()方法
  
  它允许你为要创建的对象选择原型对象，而无需定义构造函数。
  
  ### 对象和属性
  
  JavaScript对象的属性与变量基本相同，只是它们与对象关联而不是与作用域关联。
  
  * 属性名称区分大小写。只能是字符串或Symbol。

### 访问属性

[属性访问器](https://mdn.org.cn/en-US/docs/Web/JavaScript/Reference/Operators/Property_accessors)有两种语法：*点表示法*和*方括号表示法*。

无论是可枚举的还是不可枚举的，字符串还是符号，自有属性还是继承属性，都可以通过[点表示法或方括号表示法](https://mdn.org.cn/en-US/docs/Web/JavaScript/Reference/Operators/Property_accessors)访问。

```js
myCar.make = "Ford";
myCar["make"] = "Ford";
```

* 不能使用点表示法访问名称不是有效JS标识符的属性。例如，包含空格或连字符、以数字开头只能使用方括号表示法访问。
* 将具有字符串值的属性存储在变量中，这允许在运行时访问任何确定的属性。【但尽量不要使用方括号来访问名称由外部输入提供的属性，这可能会使你的代码容易受到对象注入攻击】
* 对象的不存在属性的值为 [`undefined`](https://mdn.org.cn/en-US/docs/Web/JavaScript/Reference/Global_Objects/undefined)（而不是 [`null`](https://mdn.org.cn/en-US/docs/Web/JavaScript/Reference/Operators/null)）。
  
  ### 枚举属性
  
  有三种原生方法可以列出/遍历对象属性
* [`for...in`](https://mdn.org.cn/en-US/docs/Web/JavaScript/Reference/Statements/for...in) 循环。此方法遍历对象及其原型链的所有可枚举字符串属性。
* [`Object.keys()`](https://mdn.org.cn/en-US/docs/Web/JavaScript/Reference/Global_Objects/Object/keys)。此方法返回一个数组，其中仅包含对象 `myObj` 中可枚举的自有字符串属性名称（“键”），但**不包括原型链中的属性。**
* [`Object.getOwnPropertyNames()`](https://mdn.org.cn/en-US/docs/Web/JavaScript/Reference/Global_Objects/Object/getOwnPropertyNames)。此方法返回一个数组，其中包含对象 `myObj` 中所有自有字符串属性名称，无论它们是否可枚举。
  
  ```js
  Object.hasOwn() is used to exclude properties from the object's
  ```

### 删除属性

可以使用delete运算符删除**非继承属性**。

### 为某种类型的所有对象定义属性

使用prototype属性向通过特定构造函数创建的所有对象添加属性。这定义了一个由指定类型的所有对象共享的属性。

```js
Car.prototype.color = "red";
console.log(car1.color); // "red"
```

### 定义方法

```js
objectName.methodName = functionName;
```

其中 `objectName` 是现有对象，`methodName` 是你分配给方法的名称，而 `functionName` 是函数的名称。

然后，你可以在对象的上下文中按如下方式调用该方法:

```js
objectName.methodName(params);
```

方法通常在构造函数的 `prototype` 对象上定义，以便所有相同类型的对象共享相同的方法。

```js
Car.prototype.displayCar = function () {};
```

### 定义Getter和Setter

Getter 和 setter 可以是

* 在[对象初始化器](https://mdn.org.cn/en-US/docs/Web/JavaScript/Guide/Working_with_objects#using_object_initializers)中定义，或者
* 稍后添加到任何现有对象。
  使用 [`Object.defineProperties()`](https://mdn.org.cn/en-US/docs/Web/JavaScript/Reference/Global_Objects/Object/defineProperties) 方法在创建后的任何时间添加Getter和Setter到对象。此方法的第一个参数是要定义 getter 或 setter 的对象。第二个参数是一个对象，其属性名称是 getter 或 setter 名称，其属性值是用于定义 getter 或 setter 函数的对象。

## 使用类

### 类声明提升

与函数声明不同，类声明不会被提升。你不能在类声明之前使用它。

### 类表达式

与函数相似，类声明也有其表达式形式。

```js
const MyClass = class {
  //Class body...
};
```

类表达式也可以有名称。表达式的名称只在类的作用域内可见。

```js
const MyClass = class MyClassLongerName {};
new MyClassLongerName(); //ReferenceError
```

### 构造函数

在类构造函数中，`this` 的值指向新创建的实例。`this` 值将作为 `new` 的结果自动返回。建议不要从构造函数返回任何值——因为如果你返回一个非原始值，它将成为 `new` 表达式的值，并且 `this` 的值会被丢弃。

```js
class MyClass {
constructor() {
this.myField = "foo";
return {};
  }
}
console.log(new MyClass().myField); // undefined
```

### 私有字段

私有字段是带有 `#`（哈希符号）前缀的标识符。

```js
class Color {
  #values;
  constructor(){
  //...
}
```

一个类的方法可以读取其他实例的私有字段，只要它们属于同一个类。

### 静态属性

静态属性是一组**定义在类本身**而不是类的单个实例上的类特性。这些特性包括:

* 静态方法
* 静态字段
* 静态getter和setter

静态属性与它们的实例对应物非常相似，除了

* 它们都以 `static`为前缀，并且
* 它们不能从实例访问

#### 静态初始化块

它是一段在类首次加载时运行的代码块。静态初始化块几乎等同于在类声明后立即执行一些代码。唯一的区别是它们可以访问静态私有元素。

## extends和继承

在访问 `this` 之前调用[\`super()\`](https://mdn.org.cn/en-US/docs/Web/JavaScript/Reference/Operators/super)是语言要求。`super()` 调用父类的构造函数来初始化 `this`——这里大致等同于 `this = new Color(r, g, b)`。你可以在 `super()` 之前编写代码，但在 `super()` 之前不能访问 `this`。

* 派生类可以覆盖父类的方法。所有类都隐式地继承 `Object`类。
* 派生类无权访问父类地私有字段。私有字段地作用域仅限于类体本身。
* 派生类的实例也是基类的实例。

## 使用Promise

一个 [`Promise`](https://mdn.org.cn/en-US/docs/Web/JavaScript/Reference/Global_Objects/Promise) 是一个对象，表示一个异步操作的最终完成或失败。Promise的回调函数是附加到返回的Promise对象上的，而不是作为参数传递给函数。

一个Promise处于以下状态之一:

* 待定（pending）：初始状态。
* 已完成（fulfilled）：意味着操作成功完成。
* 已拒绝（rejected）：意味着操作失败。
  
  如果 Promise 已完成或已拒绝，但不是待定状态，则称其为*已敲定 (settled)*。你还会听到“已解决 (resolved)”一词用于 Promise——这意味着 Promise 已经敲定，或者“锁定”为匹配另一个 Promise 的最终状态，并且进一步解决或拒绝它没有效果。

一个待定 Promise 的*最终状态* 可以是带有值的*已完成*，也可以是带有原因（错误）的*已拒绝*。当出现这两种情况之一时，通过 Promise 的 `then` 方法排队的关联处理程序就会被调用。

### 链式Promise

Promise 方法 [`then()`](https://mdn.org.cn/en-US/docs/Web/JavaScript/Reference/Global_Objects/Promise/then)、[`catch()`](https://mdn.org.cn/en-US/docs/Web/JavaScript/Reference/Global_Objects/Promise/catch) 和 [`finally()`](https://mdn.org.cn/en-US/docs/Web/JavaScript/Reference/Global_Objects/Promise/finally) 用于将后续操作与已敲定的 Promise 关联起来。`then()` 方法最多接受两个参数；第一个参数是 Promise 完成情况的回调函数，第二个参数是拒绝情况的回调函数。

处理程序的完成决定了新 Promise 的敲定状态。

* 如果处理程序返回一个[thenable](https://mdn.org.cn/en-US/docs/Web/JavaScript/Reference/Global_Objects/Promise#thenables)值，则新 Promise 以返回值的相同状态敲定。
* 如果处理程序返回一个非 thenable 值，则新 Promise 以返回值完成。
* 如果处理程序抛出错误，则新 Promise 以抛出的错误拒绝。
* 如果初始 Promise 没有关联的相应处理程序，则新 Promise 将以与初始 Promise 相同的状态敲定——也就是说，如果没有拒绝处理程序，被拒绝的 Promise 将以相同的原因保持拒绝状态。

### 组合

有四个用于并发运行异步操作的组合工具:

* [`Promise.all()`](https://mdn.org.cn/en-US/docs/Web/JavaScript/Reference/Global_Objects/Promise/all)：当**所有** Promise 都完成时完成；当**任何一个** Promise 拒绝时拒绝。
* [`Promise.allSettled()`](https://mdn.org.cn/en-US/docs/Web/JavaScript/Reference/Global_Objects/Promise/allSettled)：当**所有** Promise 都敲定时完成。
* [`Promise.any()`](https://mdn.org.cn/en-US/docs/Web/JavaScript/Reference/Global_Objects/Promise/any)：当**任何一个** Promise 完成时完成；当**所有** Promise 都拒绝时拒绝。
* [`Promise.race()`](https://mdn.org.cn/en-US/docs/Web/JavaScript/Reference/Global_Objects/Promise/race)：当**任何一个** Promise 敲定时敲定。换句话说，当任何一个 Promise 完成时完成；当任何一个 Promise 拒绝时拒绝。

请注意，JavaScript 本质上是[单线程](https://mdn.org.cn/en-US/docs/Glossary/Thread)的，因此在给定瞬间，只有一个任务会执行，尽管控制可以在不同的 Promise 之间切换，使得 Promise 的执行看起来是并发的。JavaScript 中的[并行执行](https://en.wikipedia.org/wiki/Parallel_computing)只能通过[工作线程](https://mdn.org.cn/en-US/docs/Web/API/Web_Workers_API)来实现。

### 任务队列vs.微任务

Promise回调作为微任务处理，而setTimeout( )回调作为任务队列处理。

## JavaScript类型化数组

JS类型化数组是类数组对象。它将实现分为**缓冲区**和**视图**。缓冲区是表示数据块的对象，为了访问缓冲区中包含的内存，我们需要使用视图。视图提供了一个**上下文**——即数据类型、起始偏移量和元素数量。

## 迭代器和生成器

在JS中，迭代器是一个对象。它通过一个next()方法返回一个具有两个属性的对象:
`value` 迭代序列中的下一个值。
`done` 如果序列中的最后一个值已经被消费，则此属性为true。

### 生成器函数

**生成器函数**提供了一个强大的替代方案：它们允许您通过编写一个执行不是连续的函数来定义迭代算法。生成器函数使用 [`function*`](https://mdn.org.cn/en-US/docs/Web/JavaScript/Reference/Statements/function*) 语法编写。当通过调用生成器的 `next` 方法消费一个值时，Generator 函数会一直执行，直到遇到 `yield` 关键字。

```js
function* makeRangeIterator(start = 0, end = Infinity, step = 1) {
let iterationCount = 0;
for (let i = start; i < end; i += step) {
iterationCount++;
yield i;
}
return iterationCount;
}
```

### 可迭代对象

如果一个对象定义了它的迭代行为，那么它就是**可迭代的**。一些内置类型，例如 [`Array`](https://mdn.org.cn/en-US/docs/Web/JavaScript/Reference/Global_Objects/Array) 或 [`Map`](https://mdn.org.cn/en-US/docs/Web/JavaScript/Reference/Global_Objects/Map)，具有默认的迭代行为，而其他类型（例如 [`Object`](https://mdn.org.cn/en-US/docs/Web/JavaScript/Reference/Global_Objects/Object)）则没有。

* 用户定义的可迭代对象可以在 `for...of` 循环或扩展语法中照常使用。

```js
const myIterable = {
  *[Symbol.iterator]() {
    yield 1;
    yield 2;
    yield 3;
  },
};
```

```js
for (const value of myIterable) {
console.log(value);
}
// 1
// 2
// 3

[...myIterable]; // [1, 2, 3]
```

## JavaScript模块

你可以导出函数、var、let、const和类。它们必须是顶层项目，你不能在函数内部使用 `export`。一个更方便的导出所有项目的方法是在模块文件末尾使用单个 `export`语句后跟大括号包裹的、逗号分隔的功能列表。例如:

```js
export { name, draw, reportArea, reportPerimeter };
```

### 加载非Js资源

统一模块架构带来的一个令人兴奋的特性是能够将非 JavaScript 资源作为模块加载。例如，你可以将 JSON 作为 JavaScript 对象导入，或者将 CSS 作为 [`CSSStyleSheet`](https://mdn.org.cn/en-US/docs/Web/API/CSSStyleSheet) 对象导入。

要导入 JSON、CSS 或其他类型的资源，请使用[导入属性](https://mdn.org.cn/en-US/docs/Web/JavaScript/Reference/Statements/import/with)语法：

```js
import colors from "./colors.json" with { type: "json" };
import styles from "./styles.css" with { type: "css" };
```

### 在HTML中应用模块

1.

   ```html
   <script type="module" src="main.js"></script>
   ```
2. 你也可以通过将 JavaScript 代码放在 `<script>` 元素的主体中，将模块的脚本直接嵌入到 HTML 文件中：

```html
<script type="module">
  /* JavaScript module code here */
</script>
```

你只能在模块内部使用 `import` 和 `export` 语句，而不能在常规脚本中使用。如果你的 `<script>` 元素没有 `type="module"` 属性并试图导入其他模块，将会抛出错误。例如：

```html
<script>
  import _ from "lodash"; // SyntaxError: import declarations may only appear at top level of a module
  // …
</script>
<script src="a-module-using-import-statements.js"></script>
<!-- SyntaxError: import declarations may only appear at top level of a module -->
```

🚀️备注:模块及其依赖项可以通过在 [`<link>`](https://mdn.org.cn/en-US/docs/Web/HTML/Element/link) 元素中指定 [`rel="modulepreload"`](https://mdn.org.cn/en-US/docs/Web/HTML/Attributes/rel/modulepreload) 来进行预加载。这可以在模块被使用时显著减少加载时间。

### 重命名导入和导出

在 `import` 和 `export` 语句的大括号内，你可以使用关键字 `as` 加上一个新的特性名称，来改变你在顶层模块中将使用的特性标识名称。

```js
// -- module.js --
export { function1 as newFunctionName, function2 as anotherNewFunctionName };

// -- main.js --
import { newFunctionName, anotherNewFunctionName } from "./modules/module.js";
```

```js
// -- module.js --
export { function1, function2 };

// -- main.js --
import {
  function1 as newFunctionName,
  function2 as anotherNewFunctionName,
} from "./modules/module.js";
```

### 创建模块对象

一个更好的解决方案是将每个模块的功能导入到一个模块对象中。以下语法形式可以做到这一点：

```js
import * as Module from "./modules/module.js";
```

这会获取 `module.js`中所有可用的导出，并将它们作为对象 `Module`的成员提供，从而有效地为它创建了自己的命名空间。例如:

```js
Module.function1();
Module.function2();
```

### 模块与类

正如我们前面提到的，你也可以导出和导入类.

```js
class Square {
  constructor(ctx, listId, length, x, y, color) {
    // …
  }

  draw() {
    // …
  }

  // …
}
```

然后我们导出它:

```js
export { square };
```

导入时

```js
import { Square } from "./modules/square.js";
```

### 模块聚合

有时，你会想要将多个模块聚合在一起。你可能会有多层级的依赖关系，而你希望简化这些关系，将几个子模块合并到一个父模块中。

在每个子模块中，导出的形式都是相同的。接下来是聚合部分。在 [`shapes.js`](https://github.com/mdn/js-examples/blob/main/module-examples/module-aggregation/modules/shapes.js) 文件内部，我们包含了以下代码行：

```js
export { Square } from "./shapes/square.js";
export { Triangle } from "./shapes/triangle.js";
export { Circle } from "./shapes/circle.js";
```

这些代码行从各个子模块中获取导出，并有效地使它们可以从 `shapes.js` 模块中获得。所以现在在 `main.js` 文件中，我们可以通过替换,用下面这一行代码来访问所有三个模块类：

```js
import { Square, Circle, Triangle } from "./modules/shapes.js";
```

### 动态模块加载

这允许你只在需要时动态加载模块，而不必预先加载所有内容。这个新功能允许你将 [`import()`](https://mdn.org.cn/en-US/docs/Web/JavaScript/Reference/Operators/import) 作为函数调用，并将模块的路径作为参数传递给它。它返回一个 [`Promise`](https://mdn.org.cn/en-US/docs/Web/JavaScript/Reference/Global_Objects/Promise)，该 Promise 会兑现为一个模块对象（参见[创建模块对象](https://mdn.org.cn/en-US/docs/Web/JavaScript/Guide/Modules#creating_a_module_object)），从而让你能够访问该对象的导出。

```js
import("./modules/myModule.js").then((module) => {
  // Do something with the module.
});
```

🚀️**备注：** 动态导入在浏览器主线程、共享 worker 和专用 worker 中是允许的。但是，如果在 service worker 或 worklet 中调用 `import()`，将会抛出错误。

动态导入的另一个优点是它们始终可用，即使在脚本环境中也是如此。因此，如果你在 HTML 中有一个现有的 `<script>` 标签，且没有 `type="module"`，你仍然可以通过动态导入来重用以模块形式分发的代码。

```html
<script>
  import("./modules/square.js").then((module) => {
    // Do something with the module.
  });
  // Other code that operates on the global scope and is not
  // ready to be refactored into modules yet.
  var btn = document.querySelector(".square");
</script>
```

### 顶层await

它允许模块像大型[异步函数](https://mdn.org.cn/en-US/docs/Learn/JavaScript/Asynchronous/Introducing)一样工作，这意味着代码可以在父模块使用前被求值，但不会阻塞兄弟模块的加载。

```js
// fetch request
const colors = fetch("../data/colors.json").then((response) => response.json());

export default await colors;
```

我们在指定要导出的常量 `colors` 之前使用了关键字 `await`。这意味着任何包含此模块的其他模块都会等到 `colors` 下载并解析完毕后才会使用它。

### 循环导入

一些常见的消除循环的技术有：

* 将两个模块合并成一个。
* 将共享代码移动到第三个模块中。
* 将一些代码从一个模块移动到另一个模块。
  然而，如果库之间相互依赖，也可能出现循环导入，这种情况更难修复。

### 故障排除

* `.mjs` 文件需要以 `text/javascript` 的 MIME 类型（或其他与 JavaScript 兼容的 MIME 类型，但推荐使用 `text/javascript`）加载，否则你会收到一个严格的 MIME 类型检查错误，如“服务器响应了非 JavaScript MIME 类型”。
* 如果你尝试在本地加载 HTML 文件（即，使用 `file://` URL），由于 JavaScript 模块的安全要求，你会遇到 CORS 错误。你需要通过服务器进行测试。GitHub Pages 是理想的选择，因为它还会以正确的 MIME 类型提供 `.mjs` 文件。


---

## 相关文档

- JavaScript面试题 — 对应的面试题汇总
- [React学习](react.md) — 基于 JavaScript 的主流前端框架
- [TypeScript学习](typescript.md) — JavaScript 的超集，添加静态类型
- AI Agent学习路线 — 本笔记是 Agent 路线的前置编程基础
- 前端学习索引 — 编程学习总导航
