---
title: "React 官方文档学习"
---

# React官方文档学习

## 创建和嵌套组件

* React组件是返回标签的JavaScript函数。

```js
function
return (
  <button>我是一个按钮</button>
  );

}
```

* React组件必须以大写字母开头，而HTML标签则必须是小写字母。

## 使用JSX编写标签

* JSX必须闭合标签，如`<br />`。
* 组件不能返回多个JSX标签。必须将他们包裹到一个共享的父级中，比如使用`<div>...</div>`或空的`<>...</>`包裹。

```js
function AboutPage() {

  return (

    <>
      <h1>关于</h1>
      <p>你好。<br />最近怎么样？</p>
    </>

  );

}
```

这个空标签被称作 [Fragment](https://zh-hans.react.dev/reference/react/Fragment)。React Fragment 允许你将子元素分组，而不会在 HTML 结构中添加额外节点。

* JSX 虽然看起来很像 HTML，但在底层其实被转化为了 JavaScript 对象，你不能在一个函数中返回多个对象，除非用一个数组把他们包装起来。这就是为什么多个 JSX 标签必须要用一个父元素或者 Fragment 来包裹。

## 添加样式

* 使用`className`来指定CSS的class，然后可以单独在一个CSS文件中为它编写CSS规则：

```css
<img className="avatar" />
```

```css
\* 在你的 CSS 文件中修改 \*

.avatar {
  border-radius: 50%;
}
```

## 显示数据

* JSX中的大括号{...}会让“你”回到JavaScript中，这样就可以从代码中嵌入变量并展示给用户。
  
  ```js
  return (
  <h1>
    {user.name}
  </h1>
  );
  ```
  
  * 你也可以把更为复杂的表达式放入 JSX 的大括号内，例如 [字符串拼接](https://javascript.info/operators#string-concatenation-with-binary)：

```js
const user={
  name: 'Hedy Lamarr',
  imageUrl: 'https://i.imgur.com/yXOvdOSs.jpg',
  imageSize: 90,
};

export default function Profile() {
  return (
    <>
      <h1>{user.name}</h1>
      <img
        className="avatar"
        src={user.imageUrl}
     🎉️ alt={'Photo of ' + user.name}
        style={{
          width: user.imageSize,
          height: user.imageSize
        }}
      />
    </>
  );
}
```

## 响应事件

* 可以通过在组件中声明**事件处理**函数来响应事件。

```js
function MyButton() {

  function handleClick() {
    alert('You clicked me!');
  }

  return (
    <button onClick={handleClick}>
      点我
    </button>
  );
}
```

事件处理函数有如下特点:

* 通常在你的组件**内部**定义。
* 名称以`handle`开头，后跟事件名称。

或者可以在JSX中定义一个内联的事件处理函数：

```js
<button onClick={function handleClick() {

  alert('你点击了我！');

}}>
```

或者，直接使用更为简洁的箭头函数:

```js
<button onClick={() => {

  alert('你点击了我！');

}}>
```

🚀️ **Attention**
传递给事件处理函数的函数应直接传递，而非调用。

| 传递一个函数（正确）           | 调用一个函数（错误）              |
| ------------------------------ | --------------------------------- |
| `button onClick={handleClick}` | `button onClick={handleClick( )}` |

在第一个实例中，handleClick函数作为事件处理函数传递。这只会在用户点击按钮时调用函数。而第二个例子中，handleClick（ ）中最后的（ ）会在渲染过程中**立即**触发函数，即使没有用户点击。这是因为位于 [JSX `{}`](https://zh-hans.react.dev/learn/javascript-in-jsx-with-curly-braces) 之间的 JavaScript 会立即执行。

## 更新界面

* 希望组件“记住”一些信息并展示出来可以在组件中添加 **state**。
  从React引入**useState**
  ```js
  import{ useState } from 'react';
  ```

在组件中声明**state**变量:

```js
function MyButton() {
  //第一次会将0传递给count
  const [count, setCount] = useState(0);

  // ...
```

你将从 `useState` 中获得两样东西：当前的 state（`count`），以及用于更新它的函数（`setCount`）。你可以给它们起任何名字，但按照惯例会像 `[something, setSomething]` 这样为它们命名。在 React 中，通常使用 `onSomething` 命名代表事件的 props，使用 `handleSomething` 命名处理这些事件的函数。

## 使用Hook

*Hook* 是能让你的组件使用 React 功能的特殊函数（状态是这些功能之一）。只在 React [渲染](https://zh-hans.react.dev/learn/render-and-commit#step-1-trigger-a-render)时有效。

* 以**use开头的函数**被称为Hook。你也可以通过组合现有的Hook来编写属于你自己的Hook。
* 只能在组件（或其他Hook）的**顶层**调用Hook。
  ## 组件间共享数据

```mermaid
graph TD
A[MyApp]-->|count++|B[MyButton]
A[MyApp]-->|count++|C[MyButton]
```

将 `MyButton` 的 **state 上移到** `MyApp` 中,使用这种方式传递的信息被称作 **prop**。此时 `MyApp` 组件包含了 `count` state 以及 `handleClick` 事件处理函数，并将它们作为 **prop 传递给** 了每个按钮。

```js
export default function MyApp() {

const [count, setCount] = useState(0);

function handleClick() {
  setCount(count + 1);
}

return (
  <div>
    <h1>共同更新的计数器</h1>
    <MyButton count={count} onClick={handleClick} />
    <MyButton count={count} onClick={handleClick} />
  </div>
);
}
```

## 教程:井字棋游戏

* JavaSript的`export`关键字可以让该函数可以在此文件之外访问。
* `function Square({ value })` 表示可以向 Square 组件传递一个名为 `value` 的 props。现在你如果想要显示对应的 `value` 而不是 `1`，可以试一下像下面这样：
  
  ```js
  function Square({ value }) {
  return <button className="square">{value}</button>;
  }
  ```
* JavaScript 支持 [闭包](https://developer.mozilla.org/zh-CN/docs/Web/JavaScript/Closures)，这意味着内部函数（例如 `handleClick`）可以访问外部函数（例如 `Board`）中定义的变量和函数。
* `handleClick(0)` 调用将成为渲染 Board 组件的一部分。因为 `handleClick(0)` 通过调用 `setSquares` 改变了棋盘组件的 state，所以你的整个棋盘组件将再次重新渲染。但这再次运行了 `handleClick(0)`，导致无限循环：
  
  ```js
  <Square value={squares[0]} onSquareClick={handleClick(0)} />
  ```
  
  为什么这个问题没有早点发生？

当你传递 `onSquareClick={handleClick}` 时，你将 `handleClick` 函数作为 props 向下传递。你不是在调用它！但是现在你立即调用了该函数——注意 `handleClick(0)` 中的括号——这就是它运行得太早的原因。你不想在用户点击之前调用 `handleClick`！

你可以通过创建调用 `handleClick(0)` 的函数（如 `handleFirstSquareClick`）、调用 `handleClick(1)` 的函数（如 `handleSecondSquareClick`）等来修复。你可以将这些函数作为 `onSquareClick={handleFirstSquareClick}` 之类的 props 传递（而不是调用）。这将解决无限循环的问题。

* **为什么不变性很重要？**
  不变性使复杂的功能更容易实现。撤消和重做某些操作的能力是应用程序的常见要求。避免数据直接突变可以让你保持以前版本的数据完好无损，并在以后重用它们。*默认情况下*，当父组件的 state 发生变化时，所有子组件都会自动重新渲染。*这甚至包括未受变化影响的子组件。*
* key不需要是全局唯一的；只需要在组件及其同级组件是唯一的即可。

## React哲学

* Props 是从父组件向子组件传递数据的一种方式。
  
  * 不要在静态版本中使用 state 进行构建。state 只是为交互提供的保留功能，即数据会随着时间变化。
  * 在简单的例子中，自上而下构建通常更简单；而在大型项目中，自下而上构建更简单。
  * props vs state
    [**props** 像是你传递的参数](https://react.docschina.org/learn/passing-props-to-a-component) 至函数。它们使父组件可以传递数据给子组件，定制它们的展示。举个例子，`Form` 可以传递 `color` prop 至 `Button`。
    [**state** 像是组件的内存](https://react.docschina.org/learn/state-a-components-memory)。它使组件可以对一些信息保持追踪，并根据交互来改变。举个例子，`Button` 可以保持对 `isHovered` state 的追踪。
    
    props 和 state 是不同的，但它们可以共同工作。父组件将经常在 state 中放置一些信息（以便它可以改变），并且作为子组件的属性 **向下** 传递至它的子组件。如果第一次了解这其中的差别感到迷惑，也没关系。通过大量练习即可牢牢记住！

## 在React组件中使用TypeScript

* 每个包含 JSX 的文件都必须使用 `.tsx` 文件扩展名。这是一个 TypeScript 特定的扩展，告诉 TypeScript 该文件包含 JSX。

### Hooks实例

### `useState`

[`useState` Hook](https://react.docschina.org/reference/react/useState) 会重用作为初始 state 传入的值以确定值的类型。例如：

```js
const [enabled, setEnabled] = useState(false);
```

这将为 `enabled` 分配 `boolean` 类型，而 `setEnabled` 将是一个接受 `boolean` 参数的函数，或者返回 `boolean` 的函数。如果你想为 state 显式提供一个类型，你可以通过为 `useState` 调用提供一个类型参数来实现：

```js
// 显式设置类型为 "boolean"

const [enabled, setEnabled] = useState<boolean>(false);
```

### `useReducer`

它接受一个 reducer 函数和一个初始 state 作为参数，并将从初始 state 推断出 reducer 函数的类型。你可以选择性地为 `useReducer` 提供类型参数以为 state 提供类型。但是更好的做法仍然是在初始 state 上添加类型：

```js
import {useReducer} from 'react';

interface State {
   count: number
};

type CounterAction =
  | { type: "reset" }
  | { type: "setCount"; value: State["count"] }

const initialState: State = { count: 0 };

function stateReducer(state: State, action: CounterAction): State {
  switch (action.type) {
    case "reset":
      return initialState;
    case "setCount":
      return { ...state, count: action.value };
    default:
      throw new Error("Unknown action");
  }
}
```

### 样式属性

当在 React 中使用内联样式时，你可以使用 `React.CSSProperties` 来描述传递给 `style` 属性的对象。这个类型是所有可能的 CSS 属性的并集，它能确保你传递给 `style` 属性的是有效的 CSS 属性，并且你能在编辑器中获得样式编码提示。

```js
interface MyComponentProps {
  style: React.CSSProperties;
}
```

## React Compiler

React Compiler 是一个新编译器。它是一个仅在构建时使用的工具，可以自动优化你的 React 应用程序。它可以与纯 JavaScript 一起使用，并且了解 [React 规则](https://react.docschina.org/reference/rules)，因此你无需重写任何代码即可使用它。编译器利用其对 JavaScript 和 React 规则的了解，自动对组件和钩子中的值或值组进行记忆化。如果它检测到规则的破坏，它将自动跳过那些组件或钩子，并继续安全地编译其他代码。

React Compiler 会自动应用等效的手动记忆，确保只有应用的相关部分在状态发生变化时重新渲染，这有时被称为“细粒度反应”。

* React Compiler 只记住 React 组件和钩子，而不是每个函数
* React Compiler 的记忆不会在多个组件或钩子之间共享
  
  ## 渐进式采用的方法

有三种主要方法可以逐步采用React编译器：

1. **覆盖Babel** - 将编译器应用于特定目录
2. **通过“use memo”选择加入** - 仅编译明确选择加入的组件
3. **运行时控制** - 通过功能标志控制编译
   * 基于目录的采用与Babel覆盖
     Babel 的 `overrides` 选项允许你将不同的插件应用于代码库的不同部分。
     ```js
     // babel.config.js
     module.exports = {
     plugins: [
     // Global plugins that apply to all files
     ],
     overrides: [
     {
     test: './src/modern/**/*.{js,jsx,ts,tsx}',
     plugins: [
     'babel-plugin-react-compiler'
     ]
     }
     ]
     };
     ```

* 使用“use memo”的选择加入模式
  如需最大程度的控制，你可以使用 `compilationMode: 'annotation'`，仅编译那些通过 `"use memo"` 指令显式选择加入的组件和 Hook。
  
  在要编译的函数开头添加 `"use memo"`：
  
  ```js
  function TodoList({ todos }) {
  "use memo"; // 这个组件在编译里的选项
  const sortedTodos = todos.slice().sort();
  ...
  }
  ```

使用 `compilationMode: 'annotation'` 时，你必须：

* 在每个需要优化的组件中添加 `"use memo"`
* 在每个自定义 Hook 中添加 `"use memo"`
* 记得在新组件中也添加它

## 运行时控制

`gating`选项使你能够在运行时使用功能标志控制编译。

## 运行时控制工作原理

编译器会在优化后的代码周围添加运行时检查。如果开关(上面设置的gating选项)返回true，则运行优化版本；否则运行原始代码。

## 组件的导入与导出

* 默认导出和具名导出
  **一个文件里有且仅有一个默认导出，但是可以有任意多个具名导出。**

| 语法 | 导出语句                              | 导入语句                                |
| ---- | ------------------------------------- | --------------------------------------- |
| 默认 | `export default function Button() {}` | `import Button from './Button.js';`     |
| 具名 | `export function Button() {}`         | `import { Button } from './Button.js';` |

当使用默认导入时，你可以在 `import` 语句后面进行任意命名。比如 `import Banana from './Button.js'`。相反，对于具名导入，导入和导出的名字必须一致。这也是称其为 **具名** 导入的原因！

## 将Props传递给组件

React 组件函数接受一个参数，一个 `props` 对象：

```js
function Avatar(props) {
  let person = props.person;
  let size = props.size;
  // ...
}
```

上述从函数参数中读取属性的方式与下面“解构”的方式等价:

```js
function Avatar({ person, size }) {

  // ...

}
```

## 选择性地返回null

在一些情况下，你不想有任何东西进行渲染。

```js
if (isPacked) {
  return null;
}
return <li className="item">{name}</li>;
```

在这种情况下，你可以直接返回null。

## 与运算符（&&）

在 React 组件里，通常用在当条件成立时，你想渲染一些 JSX，**或者不做任何渲染**。使用 `&&`，你也可以实现仅当 `isPacked` 为 `true` 时，渲染勾选符号。

```js
return (
  <li className="item">
    {name} {isPacked && '✅'}
  </li>
);
```

当 [JavaScript && 表达式](https://developer.mozilla.org/zh-CN/docs/Web/JavaScript/Reference/Operators/Logical_AND) 的左侧（我们的条件）为 `true` 时，它则返回其右侧的值（在我们的例子里是勾选符号）。
🚀️ **Attention**
切勿将数字放在&&左侧。因为JavaScript会自动将左侧的值转换成布尔类型以判断条件成立与否。当左侧是0，整个表达式将变成左侧的值（0），React此时则会渲染0。

## 渲染列表

* 对数组项进行过滤：**filter( )**
  🚀️**Attention**
  箭头函数会隐式地返回位于=>之后地表达式。但是，如果=>后面跟了一对花括号{}，那么你必须使用return来指定返回值！
  
  直接放在map( )方法里的JSX元素一般都要指定key值。用作 key 的值应该在数据中提前就准备好，而不是在运行时才随手生成。
* 为每个列表项显示多个DOM节点：
  Fragment 语法的简写形式 `<> </>` 无法接受 key 值，所以你只能要么把生成的节点用一个 `<div>` 标签包裹起来，要么使用长一点但更明确的 `<Fragment>` 写法：
  
  ```js
  import { Fragment } from 'react';
  //...
  const listItems = people.map(person =>
  
  <Fragment key={person.id}>
  
    <h1>{person.name}</h1>
  
    <p>{person.bio}</p>
  
  </Fragment>
  );
  ```

这里的 Fragment 标签本身并不会出现在 DOM 上，这串代码最终会转换成 `<h1>`、`<p>`、`<h1>`、`<p>`…… 的列表。

## 纯函数:组件作为公式

[纯函数](https://wikipedia.org/wiki/Pure_function) 通常具有如下特征：

* **只负责自己的任务**。它不会更改在该函数调用前就已存在的对象或变量。
* **输入相同，则输出相同**。给定相同的输入，纯函数应总是返回相同的结果。
  
  **React 假设你编写的所有组件都是纯函数**。若组件改变了 **预先存在的** 变量的值，我们将这种现象称为 **突变（mutation）** 。
  
  * 在 React 中，**副作用通常属于 [事件处理程序](https://zh-hans.react.dev/learn/responding-to-events)**。事件处理程序是 React 在你执行某些操作（如单击按钮）时运行的函数。即使事件处理程序是在你的组件 **内部** 定义的，它们也不会在渲染期间运行！ **因此事件处理程序无需是纯函数**。
  * 记住数组上的哪些操作会修改原始数组、哪些不会，这非常有帮助。例如，`push`、`pop`、`reverse` 和 `sort` 会改变原始数组，但 `slice`、`filter` 和 `map` 则会创建一个新数组。

## 渲染树

React创建的UI树是由渲染过的组件构成的，被称为渲染树。这颗树由节点组成，每个节点代表一个组件。在React渲染树中，根节点是应用程序的[根组件](https://zh-hans.react.dev/learn/importing-and-exporting-components#the-root-component-file)，它是React渲染的第一个组件。树中的每个箭头从父组件指向子组件。

* 在条件渲染中，父组件可以根据传递的数据渲染不同的子组件。
* 顶级组件是离根组件最近的组件，它们影响其下所有组件的渲染性能，通常包含最多复杂性。

## 依赖树

依赖树表示React应用程序中的模块依赖关系。有助于调试大型捆绑包带来的渲染速度过慢的问题，以及发现哪些捆绑代码可以被优化。

## 添加交互

### 更新state中的对象

不应该直接改变你在React状态中持有的对象和数组。当你想更新一个对象和数组时，你需要创建一个新的对象（或者复制现有的对象），然后用这个副本来更新状态。

```js
function handleNameChange(e) {
    setPerson({
      ...person,
      name: e.target.value
    });
  }
```

### 命名事件处理函数prop

内置组件(\<button>和\<div>)仅支持浏览器事件名称，例如onClick。
🚀️ **Attention**
在React中所有事件都会传播，除了onScroll，它仅适用于你附加到的JSX标签。

### 阻止传播

如果你想阻止一个事件到达父组件，你需要像下面 `Button` 组件那样调用 `e.stopPropagation()` ：

```js
<button onClick={e => {
      e.stopPropagation();
      onClick();
    }}>
```

### 阻止默认行为

某些浏览器事件具有与事件相关联的默认行为。例如，点击\<form>表单内部的按钮会触发表单提交事件，默认情况下将重新加载整个页面。调用事件对象中的`e.preventDefault（）`来阻止。

* [`e.stopPropagation()`](https://developer.mozilla.org/docs/Web/API/Event/stopPropagation) 阻止触发绑定在外层标签上的事件处理函数。
* [`e.preventDefault()`](https://developer.mozilla.org/docs/Web/API/Event/preventDefault) 阻止少数事件的默认浏览器行为。

### State:组件的记忆

要使用新数据更新组件，需要做两件事:

1. 保留渲染之间的数据。
2. 触发React使用新数据渲染组件（重新渲染）。

## 渲染和提交

有两种原因会导致组件的渲染：

1. 组件的**初次渲染**。初次渲染时，React会调用根组件。
2. 组件（或其祖先之一）的**状态发生了改变。**

React仅在渲染之间存在差异时才会更改DOM节点。 如果渲染结果与上次一样，那么 React 将不会修改 DOM。在渲染完成并且更新DOM之后，浏览器就会重新绘制屏幕。这个过程被称为“浏览器渲染”。

### 渲染会及时生成一张快照

你的组件会在其 JSX 中返回一张包含一整套新的 props 和事件处理函数的 UI 快照 ，其中所有的值都是 **根据那一次渲染中 state 的值** 被计算出来的！

## 更新state中的对象

### Mutation

在 JavaScript 中，无法对内置的原始值，如数字、字符串和布尔值，进行任何更改。
现在考虑 state 中存放对象的情况：

```js
const [position, setPosition] = useState({ x: 0, y: 0 });
```

从技术上来讲，可以改变对象自身的内容。**当你这样做时，就制造了一个 mutation**：

```js
position.x = 5;
```

虽然严格来说 React state 中存放的对象是可变的，但你应该像处理数字、布尔值、字符串一样**将它们视为不可变**的。换句话说，你应该 **把所有存放在 state 中的 JavaScript 对象都视为只读的**。因此你应该替换它们的值，而不是对它们进行修改。

### 使用展开语法复制对象

🚀️ **Attention**
`...`展开语法本质是”浅拷贝“——它只会复制一层。

### 使用Immer更新逻辑

[Immer](https://github.com/immerjs/use-immer) 是一个非常流行的库，它可以让你使用简便但可以直接修改的语法编写代码，并会帮你处理好复制的过程。通过使用 Immer，你写出的代码看起来就像是你“打破了规则”而直接修改了对象：

```js
updatePerson(draft => {
  draft.artwork.city = 'Lagos';
});
```

尝试使用Immer时用`import { useImmer } from 'use-immer'` 替换掉 `import { useState } from 'react'`：

```js
const [person, updatePerson] = useImmer({
    name: 'Niki de Saint Phalle',
    artwork: {
      title: 'Blue Nana',
      city: 'Hamburg',
      image: 'https://react.dev/images/docs/scientists/Sd1AgUOm.jpg',
    }
  });
```

你可以随意在一个组件中同时使用 `useState` 和 `useImmer`。Immer 会是一个不错的选择，尤其是当你的 state 中有嵌套，并且复制对象会带来重复的代码时。

👀️ **为什么在React中不推荐直接修改state？**

* 便于调试。如果你使用 `console.log` 并且不直接修改 state，你之前日志中的 state 的值就不会被新的 state 变化所影响。这样你就可以清楚地看到两次渲染之间 state 的值发生了什么变化。
* 优化策略。React 常见的 [优化策略](https://zh-hans.react.dev/reference/react/memo) 依赖于如果之前的 props 或者 state 的值和下一次相同就跳过渲染。如果你从未直接修改 state ，那么你就可以很快看到 state 是否发生了变化。
* 有助于需求变更。有些应用功能在不出现任何修改的情况下会更容易实现，比如实现撤销/恢复、展示修改历史，或是允许用户把表单重置成某个之前的值。这是因为你可以把 state 之前的拷贝保存到内存中，并适时对其进行再次使用。

## 更新state中的数组

要替换一个元素，请使用 `map` 创建一个新数组。在你的 `map` 回调里，**第二个参数是元素的索引**。

* **即使你拷贝了数组，你还是不能直接修改其内部的元素**。这是因为数组的拷贝是浅拷贝——新的数组中依然保留了与原始数组相同的元素。因此，如果你修改了拷贝数组内部的某个对象，其实你正在直接修改当前的 state。
  
  ```js
  const nextList = [...list];
  nextList[0].seen = true; // 问题：直接修改了 list[0] 的值
  setList(nextList);
  ```

虽然 `nextList` 和 `list` 是两个不同的数组，**`nextList[0]` 和 `list[0]` 却指向了同一个对象**。

## 状态管理

### 对state进行保留和重置

**只要一个组件还被渲染在UI树的相同位置，React就会保留它的state。** 否则，React就会丢掉它的state。

🚀️ **Attention**
**对React来说重要的是组件在UI树中的位置，而不是在JSX中的位置.**

### 相同位置的不同组件会使state重置

当你切换新组件时，React将旧组件从UI树中移除并销毁它的状态。并且，**当你在相同位置渲染不同的组件时，组件的整个子树都会被重置。**

* **在 JSX 表达式中**：`null`/`false` 占据了一个位置，确保了后续组件的“下标”或“顺序”在比对时能够对齐。
* 当key更改时，React将从头开始重新创建组件的DOM节点。
  ## 迁移状态逻辑至Reducer中

Reducer 是处理状态的另一种方式。你可以通过三个步骤将 `useState` 迁移到 `useReducer`：

1. 将设置状态的逻辑 **修改** 成 dispatch 的一个 action；
2. **编写** 一个 reducer 函数；它接受两个参数，分别为当前 state 和 action 对象，并且返回的是更新后的 state：
   
   ```js
   function yourReducer(state, action) {
   // 给 React 返回更新后的状态
   }
   ```
   
   React会将状态设置为你从reducer返回的状态。
3. 在你的组件中 **使用** reducer。
   `useReducer` 钩子接受 2 个参数：
   
   * 一个 reducer 函数
   * 一个初始的 state
     编写 `reducer` 时最好牢记以下两点：

**reducer 必须是纯粹的。** 这一点和 [状态更新函数](https://zh-hans.react.dev/learn/queueing-a-series-of-state-updates) 是相似的，`reducer` 是在渲染时运行的！它们不应该包含异步请求、定时器或者任何副作用（对组件外部有影响的操作）。
**每个 action 都描述了一个单一的用户交互，即使它会引发数据的多个变化。**

### 使用Immer简化reducer

[`useImmerReducer`](https://github.com/immerjs/use-immer#useimmerreducer) 让你可以通过 `push` 或 `arr[i] =` 来修改 state 。

### 使用Context深层传递参数

**Context 让你可以编写“适应周围环境”的组件，并且根据 在哪 （或者说 在哪个 context 中）来渲染它们不同的样子。**

🚀️**Context的使用场景**

* **主题：** 如果你的应用允许用户更改其外观（例如暗夜模式），你可以在应用顶层放一个 context provider，并在需要调整其外观的组件中使用该 context。
* **当前账户：** 许多组件可能需要知道当前登录的用户信息。将它放到 context 中可以方便地在树中的任何位置读取它。某些应用还允许你同时操作多个账户（例如，以不同用户的身份发表评论）。在这些情况下，将 UI 的一部分包裹到具有不同账户数据的 provider 中会很方便。
* **路由：** 大多数路由解决方案在其内部使用 context 来保存当前路由。这就是每个链接“知道”它是否处于活动状态的方式。
* **状态管理：** 随着你的应用的增长，最终在靠近应用顶部的位置可能会有很多 state。许多遥远的下层组件可能想要修改它们。通常 [将 reducer 与 context 搭配使用](https://zh-hans.react.dev/learn/scaling-up-with-reducer-and-context)来管理复杂的状态并将其传递给深层的组件来避免过多的麻烦。

### 使用Reducer和Context拓展应用

1. **创建** context。
2. 将 state 和 dispatch **放入** context。
3. 在组件树的任何地方 **使用** context。

## 脱围机制

### 使用ref值

当你希望组件“记住”某些信息但又不想触发新的渲染时，可以使用**ref**。

```js
const ref = useRef(0);
```

useRef返回一个这样的对象:

```js
{
   current:0  //你向useRef传入的值
}
```

你可以用`ref.current`属性访问该ref的当前值。这个值是有意被设置为可变的。

```js
function handleClick() {
    ref.current = ref.current + 1;
    alert('你点击了 ' + ref.current + ' 次！');
  }
```

像 [state](https://zh-hans.react.dev/learn/state-a-components-memory) 一样，你可以让它指向任何东西：字符串、对象，甚至是函数。**与 state 不同的是，ref 是一个普通的 JavaScript 对象，具有可以被读取和修改的 `current` 属性。**

请注意，**组件不会在每次递增时重新渲染。** 与 state 一样，React 会在每次重新渲染之间保留 ref。但是，设置 state 会重新渲染组件，更改 ref 不会！

### 何时使用ref

* 当你的组件需要“跳出"React并与外部API通信时（不会影响组件外观的浏览器API），你会用到ref。
  1. 存储timeout ID.
  2. 存储和操作DOM元素。
  3. 存储不需要被用来计算JSX的其他对象。

### 使用ref操作DOM

```HTML
<div ref={myRef}>
```

`useRef` Hook 返回一个对象，该对象有一个名为 `current` 的属性。最初，`myRef.current` 是 `null`。当 React 为这个 `<div>` 创建一个 DOM 节点时，React 会把对该节点的引用放入 `myRef.current`。然后，你可以从 [事件处理器](https://zh-hans.react.dev/learn/responding-to-events) 访问此 DOM 节点，并使用在其上定义的内置[浏览器 API](https://developer.mozilla.org/docs/Web/API/Element)。

### 使用Effect进行同步

Effect允许你在渲染结束后执行一些代码，以便将组件与React外部的某个系统相同步。
**Effect允许你指定由渲染自身引起的副作用。（而不是特定事件引起的）**

```js
function MyComponent() {

  useEffect(() => {

    // 每次渲染后都会执行此处的代码

  });

  return <div />;

}
```

每当组件渲染时，React会先更新页面，然后再运行`useEffect`中的代码。换句话说，**useEffect**会”延迟“一段代码的运行，直到渲染结果反映在页面上。

### 跳过不必要地重新运行Effect

通过在调用`useEffect`时指定一个**依赖数组**作为第二个参数，你可以让React跳过不必要地重新运行Effect。

```js
useEffect(() => {
 if(isPlaying){
     //...
}else{
    //...
}
    // ...

  }, [isPlaying]);  //显示声明Effect内部代码依赖于`isPlaying` prop来决定该做什么
```

指定 `[isPlaying]` 作为依赖数组会告诉 React：如果 `isPlaying` 与上次渲染时相同，就跳过重新运行 Effect。这样一来，输入框的输入不会触发 Effect 重新运行，只有按下播放/暂停按钮会触发。

🚀️**Attention**
没有依赖数组和使用空数组 `[]` 作为依赖数组，行为是不同的：

```js
useEffect(() => {

  // 这里的代码会在每次渲染后运行

});
```

```js
useEffect(() => {

  // 这里的代码只会在组件挂载（首次出现）时运行

}, []);
```

```js
useEffect(() => {

  // 这里的代码不但会在组件挂载时运行，而且当 a 或 b 的值自上次渲染后发生变化后也会运行

}, [a, b]);
```

## 将事件从Effect中分开

即使它在 Effect 内部（这是响应式的），你也不想让这行代码变成响应式。你需要一个将这个非响应式逻辑和周围响应式 Effect 隔离开来的方法。

* 使用 [`useEffectEvent`](https://zh-hans.react.dev/reference/react/useEffectEvent) 这个特殊的 Hook 从 Effect 中提取非响应式逻辑。

你可以将 Effect Event 看成和事件处理函数相似的东西。主要区别是事件处理函数只在响应用户交互的时候运行，而 Effect Event 是你在 Effect 中触发的。Effect Event 让你在 Effect 响应性和不应是响应式的代码间“打破链条”。

### Effect Event的局限性

* **只在Effect内部调用它们。**
* **永远不要把它们传给其他组件或者Hook。**
  取而代之的是，永远直接在使用它们的Effect旁边声明Effect Event。
* **在 JavaScript 中，每个新创建的对象和函数都被认为与其他所有对象和函数不同。即使他们的值相同也没关系。**
  
  ```js
  //第一次渲染
  const options1 = { serverUrl: 'https://localhost:1234', roomId: '音乐' };
  
  //下一次渲染
  const options2 = { serverUrl: 'https://localhost:1234', roomId: '音乐' };
  
  //这是两个不同的对象
  console.log(Object.is(options1, options2)); // false
  ```
* 如果对象依赖于一些可能因重新渲染而改变的响应式值，例如 `roomId` props，那么你不能将它放置于组件 **外部**。你可以在 Effect **内部** 创建它。由于 `roomId` 不是对象或函数，你可以确定它不会 **无意间** 变不同。在 JavaScript 中，数字和字符串根据它们的内容进行比较。
* 你可以编写自己的函数来组织 Effect 中的逻辑。只要将这些函数声明在 Effect **内部**，它们就不是响应式值，因此它们也不是 Effect 的依赖。
  
  ## 使用自定义Hook复用逻辑
* **只有 Hook 和组件可以调用其他 Hook**、
  必须遵循以下这些命名公约：

1. **React 组件名称必须以大写字母开头**，比如 `StatusBar` 和 `SaveButton`。React 组件还需要返回一些 React 能够显示的内容，比如一段 JSX。
2. **Hook 的名称必须以 `use` 开头，然后紧跟一个大写字母**，就像内置的 [`useState`](https://zh-hans.react.dev/reference/react/useState) 或者本文早前的自定义 `useOnlineStatus` 一样。Hook 可以返回任意值。
   ### 自定义Hook共享的是状态逻辑，而不是状态本身

**自定义 Hook 共享的只是状态逻辑而不是状态本身。对 Hook 的每个调用完全独立于对同一个 Hook 的其他调用**。


---

## 相关文档

- React面试题 — 对应的面试题汇总
- JavaScript文档学习 — React 的基石
- [TypeScript学习](./typescript.md) — 在 React 中使用 TypeScript
- Excalidraw项目拷打 — React 技术栈实战项目分析
- Excalidraw项目优化方向 — React 性能与架构优化
- AI Agent学习路线 — Agent 前端界面开发可基于 React
- 前端学习索引 — 编程学习总导航
