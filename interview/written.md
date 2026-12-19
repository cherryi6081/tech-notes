---
title: 笔试查漏补缺
---

2026.9.10 百度笔试
OSI七层网络模型，ARP（地址解析协议）位于数据链路层，最底层才是物理层。

SFJ算法（最短作业优先调度算法）计算平均周转时间=所有任务执行时的等待时间/总任务数

2026.9.12 React专项
React.memo使用浅比较来检测props变化，新引用会触发Child重新渲染。==React.memo的第二个参数是可选的比较函数==，而不是依赖项数组（依赖项数组用于React hooks如useEffect或useMemo）

Hook 只能在函数组件或自定义 Hook 且在最外层调用；普通自定义函数中不可调用。

在React事件处理函数中，多次同步调用setState会被批处理。代码中==两次setCount(count+1)都基于当前count值0执行==，得到count+1=1。

关于 React 18 的自动批处理（automatic batching），即使在== setTimeout 等原生异步回调==中，多个状态更新也会自动批处理。

<Route />中的path属性可以使用通配符，\*匹配任意字符，直到模式里面的下一个字符为止。匹配方式是非贪婪模式。(==贪婪模式和非贪婪模式==：贪婪模式在整个表达式匹配成功的前提下，尽可能多的匹配，而非贪婪模式在整个表达式匹配成功的前提下，尽可能少的匹配。)

错误边界是一种 React 组件，这种组件可以捕获并打印发生在其==子组件树==任何位置的JavaScript错误。

从DOM中卸载组件时，如果指定容器上没有要删除的组件，这个函数什么也不会做，并且返回false，如果组件被移除将会返回true。
StrictMode组件的作用是：为其后代元素触发额外的检查和警告。

2026.9.13 Js输出题
W3C制定的JavaScript事件模型采用三个阶段进行事件传播:事件捕获阶段(capture phase)、事件处理阶段(target phase)、事件冒泡阶段(bubble phase)。

![Pasted image 20260913142800](../assets/interview/20260913142800.png)
1. 当使用let声明变量时,该变量会被提升到当前作用域的顶部,但在声明语句之前,变量会处于"暂时性死区"中。
2. 在foo函数中,局部变量x的声明会被提升,但在console.log(x)执行时,由于还未到达let x = 20这行代码,x仍在暂时性死区内。
3. 虽然外部作用域存在x = 10,但由于函数内部使用let声明了同名变量x,产生了==变量遮蔽==(shadowing),导致无法访问外部的x。
4. 在暂时性死区内访问变量会触发ReferenceError错误。

==delete操作符只能删除对象的属性==，不能删除通过var、let、const声明的变量以及函数参数。

Object.keys 用于返回对象上所有可枚举的键，但是 ==Symbol 类型是不可枚举的。==

如果能ping通127.0.0.1,说明本机的网络协议栈工作正常。

虚拟局域网(VLAN)是通过软件方式来实现逻辑工作组的划分与管理,而不是硬件方式。

主机域名 for.zj.edu.cn 来说，其中 for表示主机名。"zj"是二级域名,"edu"是表示教育机构的顶级域名,"cn"是表示中国的国家顶级域名。

令牌环网是一种==单令牌==协议

2026.9.14
useEffect的执行顺序是在浏览器完成布局与绘制后异步执行。

在React中，React.lazy用于实现组件的懒加载（即代码分割），而Suspense组件的作用是在懒加载组件加载过程中提供回退UI（fallback UI），即加载中的降级展示。

findDOMNode 只在已挂载的组件上可用（即，已经放置在 DOM 中的组件）。如果你尝试调用未挂载的组件（例如在一个还未创建的组件上调用 render() 中的 findDOMNode()）将会引发异常。

关于Reducer如果不需要做任何工作，==它将返回以前的状态，==而不是当前状态的浅拷贝。

不属于React支持的触摸事件的是：onTouchOver

JavaScript 中getter 与构造函数之间的冲突问题。当在类中同时定义了与 getter 同名的构造函数参数时，会产生命名冲突，从而抛出异常。

IIFE内部的a指向函数本身。![Pasted image 20260914225113](../assets/interview/20260914225113.png)

在函数fn中的语句 var a = b = 1 实际上等价于:  
var a = 1;  
b = 1;  

var a = 1,b = 2等价于var a = 1;var b = 2；
  
这里==b没有使用var声明,所以它会成为一个全局变量==。而a是使用var声明的局部变量,其作用域仅限于函数fn内部。

GET和POST方法的主要区别：  
1. GET请求参数会显示在URL中，POST请求参数在请求体中  
2. GET请求有URL长度限制，POST请求理论上没有限制  
3. GET主要用于获取数据，POST主要用于提交数据  
4. GET请求可以被缓存，POST通常不被缓存

URL传递多个参数时，参数之间是使用=="&"==符号连接，而不是"$"。

for...of循环会自动遍历Generator函数运行时生成的Iterator对象。

普通对象不可迭代（没有 `Symbol.iterator`），`[...a]` 会抛出 TypeError。

为了加快网站的解析速度，可以把静态页面和动态页面由不同的服务器来解析，加快解析速度，降低原来单个服务器的压力，这个做法叫做动静分离。

FQDN(完全限定域名)查询IP地址的操作被称为正向名称查询,这是因为它遵循了从域名到IP地址的自然解析方向。

当客户端调用connect()后才会发送SYN包给服务器,开始三次握手过程。

2026.9.20 
CLOSE_WAIT是被动关闭方的状态,主动关闭方不会出现此状态。
TCP报文段长度的确定主要取决于对端的接收能力和网络状况。
曼彻斯特编码的最大特点是本身具备同步信号。

2026.9.21
history属性，一共可以设置三种值:==browserHistory==、==hashHistory==和==createMemoryHistory==。

如果熟悉 React class 的生命周期函数，你可以把 useEffect Hook 看做 componentDidMount，componentDidUpdate 和 componentWillUnmount 这==三个函数的组合==。

JSX 仅仅只是 ==React.createElement(component, props, ...children)== 函数的语法糖。

2026.9.30
url==没有使用任何声明关键字==（var、let、const），因此==它被创建为全局对象的属性==。

map方法不是用来筛选数组元素的,而是用来遍历数组并对每个元素进行转换操作。

在JavaScript引擎中，词法解析（Lexical Analysis）是编译过程的第一步，它负责将源代码字符串转换成一系列的令牌（tokens）。

属性name是通过构造函数挂载在对象实例上的，而方法name是在father原型上的。在实例化时，实例上的==属性name覆盖了原型上的方法name==。

for in循环是以==字符类型=='0'、'1'...作为键名，for in循环不仅可以遍历原有键，还可以遍历手动添加的键与原型链上的键，for of循环不同，它只能返回==具有数字索引==的属性。

箭头函数没有自己的arguments对象。如果要访问参数，需要使用剩余参数（rest parameters）语法或者从外层函数获取arguments。

==Object的原型没有实现Symbol.iterator所以不算做可迭代对象==。Object的属性是没有先后顺序的，要开发者自己指定遍历顺序，这是没有内置Iterator的原因之一。另外就是es6的map已经满足了需要迭代Object的场景，不需要再给Object实现该方法。  

ES2023引入了数组的不可变操作方法：toSorted()、toReversed()、toSpliced()和with()。这些方法返回新数组而不修改原数组。

typeof null 的结果是 "object"。

Object.keys()只返回可枚举的字符串键，不包含Symbol键。

在严格模式下，普通函数直接调用时，函数体内的 this 为 undefined（而非 window）。

Array.isArray()在跨iframe/realm场景下仍然可靠。

forEach方法只会遍历数组中的数字索引元素，而且会跳过空位(empty)。

空数组转换为布尔值是true。

JavaScript的自动分号插入（ASI）机制会在return后面自动插入分号，因为return和{之间有换行。

==Object 是内置构造函数（本质是函数），函数的 __proto__ 指向 Function.prototype==。

in操作符会触发Proxy的has陷阱，而不是get陷阱。因此只会输出"has: a"。

解构赋值时如果值是复合类型，则拷贝的是这个值的引用而非副本，修改原值也会影响到解构赋值对它的引用。

在JavaScript中，任何正数除以0都会得到Infinity。

Object.is()方法判断两个值是否相同,它认为NaN和NaN是相同的。

Object.assign和展开运算符(...)都只是浅拷贝。

`var` 是**函数作用域**，形参也是函数作用域。

Object.assign 是浅拷贝，对于基本类型，浅拷贝的是值，修改新值时，不会修改原值；对于复杂类型时，浅拷贝的是引用地址，修改新值时，会修改原值。

==普通数组的 sort 方法==是将数组元素强制转换为字符串之后进行字母顺序比较，但是带类数组的 sort 方法默认使用数字排序方法。

setTimeout使用非常普遍，但它实际上是Window对象的方法，而不是JavaScript的全局函数。

2.toString():JavaScript解析器会将点号优先识别为小数点,而不是对象属性访问符。

对象p自身拥有属性a，值为1，该属性本身不具有DontDelete属性，也就是可以使用delete进行删除的属性。同时，其原型对象上也有属性a，其值为2，==原型对象上的属性都具有DontDelete特性==的，不可删除的。因此，当使用delete p.a时，会删除对象p自身的属性a。

eval中声明var变量是唯一一个被添加到变量名列表同时也可以被delete删除的特例，所以删除变量c有效。

在 JS 里，声明函数只有 2 种方法：  
第 1 种： function foo(){...} （函数声明）  
第 2 种： var foo = function(){...} （等号后面必须是匿名函数，这句实质是函数表达式）  
  
除此之外，类似于 var foo = function bar(){...} 这样的东西统一按 2 方法处理，即==在函数外部无法通过 bar 访问到函数==，因为这已经变成了一个表达式。  

**^[abc]$**匹配单个字符。

第二个then抛出错误，后续的then被跳过。catch捕获错误。

在 JavaScript 里，undefined和null在进行宽松相等（==）比较时，它们被当作相等，这是语言本身的特殊设定。

10.4
_array_.splice(_index_,_howmany_,_item1_,.....,_itemX_)
![Pasted image 20261004214919](../assets/interview/20261004214919.png)
`Math.round(x)` 的规则：**四舍五入到最接近的整数，.5 向上取整（==向 +∞ 方向==）**。

JS 字符串中 `\\` 表示一个反斜杠字符 `\`。

arr.splice(0); 方法通过删除或替换现有元素或者原地添加新的元素来修改数组,并以数组形式返回被修改的内容。此方法会改变原数组。

  var obj=/ /; 声明一个正则对象。
  
在JavaScript中DOM元素的属性操作是有一定限制的,tagName属性是只读的,不能被修改。

click(点击事件)是支持冒泡的典型事件。scroll(滚动事件)支持冒泡。
blur(失焦事件): 当元素失去焦点时触发,这个事件不支持冒泡。

 `'AABCA'.replace(/[AB]/, 'a')``[AB]` 匹配单个字符 `A` 或 `B`，==无 `g` 标志 → 只替换第一个匹配。==
 
Flutter是一个完全独立的开发框架，使用Dart语言开发，可以直接编译成原生代码，产出的是纯原生APP，而不是混合开发模式(Hybrid App)的应用。

window.event.cancelBubble = true 是用来阻止事件冒泡的。

JavaScript中逻辑运算符(&&和||)的运算规则：_expr1 || expr2_ 若 _expr1_ 为 truthy，则 _expr2_ 不会被求值，可避免不必要的计算或函数调用。
1. 只要 || 前面为 false，无论 || 后面是true还是 false，结果都返回 || 后面的值。
2. 只要 || 前面为 true，无论 || 后面是true还是 false，结果都返回 || 前面的值。
3. 只要 && 前面是 false，无论 && 后面是true还是 false，结果都将返 && 前面的值;
4. 只要 && 前面是 true，无论 && 后面是true还是false，结果都将返 && 后面的值;

在非严格模式下，当通过 with 语句访问一个不存在于指定对象中的属性时，会在全局作用域中创建该属性。

属性描述符分为==数据==描述符和==访问器==描述符，两者互斥。

在严格模式下，==函数参数不能重名。==函数fn定义时使用了两个相同的参数名a，这在严格模式下会抛出SyntaxError。


2026.10.6

| 写法                   | 类型                     | 值          | `if` 判定                     |
| -------------------- | ---------------------- | ---------- | --------------------------- |
| `new Boolean(false)` | **Boolean 对象**（object） | `false` 对象 | ✅ **true**（所有对象的布尔值都是 true） |
| `Boolean(0)`         | **基本类型布尔值**（boolean）   | `false`    | ❌ false                     |
exec()方法总是返回一个数组，数组的第一个元素是与正则表达式相匹配的字符串。

JavaScript的本质是一门解释型语言,不需要编译成中间代码,而是由解释器直接执行源代码。

使用for...of来遍历数组时，不会跳过空值元素，如果出现空值元素，会被转为undefined。

执行 0/0 运算，得到的结果是NaN(Not a Number)，这是一个合法的数值运算结果，不会抛出异常。

typeof undefined 返回 "undefined。

==Array.prototype.with()方法返回一个新数组==，其中指定索引处的元素被替换为新值。原数组不会被修改。

数组的slice和map方法内部依赖length和数字索引来遍历。

undefined + 1 会进行隐式类型转换,undefined转换为数字类型是NaN。

Symbol值不能与其他类型进行运算。

问号(?)表示匹配前面的子表达式零次或一次,而不是一次或多次。

**`void 运算符` 永远返回 `undefined`，所以 `void 0 === undefined` 为 `true`。`void 0` 是历史上获取可靠 `undefined` 的惯用写法。**

eval 将会返回对最后一个表达式的求值结果。

2026.10.7
history.length 记录的是历史记录栈的总条目数，而非当前所在页面的层级。

offsetHeight属于几何属性,读取这个属性会强制==浏览器重新计算元素的几何信息==,从而触发reflow。

Window 不是 JavaScript 的内置对象，而是浏览器提供的 BOM(Browser Object Model) 的顶级对象。


| 声明方式                 | 是否是 `globalThis`/`window` 的属性 |
| -------------------- | ----------------------------- |
| `var x = 1`（顶层）      | ✅ 是                           |
| `let x = 1`（顶层）      | ❌ 不是                          |
| `function f(){}`（顶层） | ✅ 是                           |
| `class C {}`（顶层）     | ❌ 不是                          |

![Pasted image 20261007171011](../assets/interview/20261007171011.png) 
执行var a=b=3这行代码时，==b没有用var声明，所以会成为全局变量==。

自由变量的查找是在==函数定义的地方==，向上级查找，而不是在执行的地方。

JavaScript中的Ajax异步执行是基于事件和回调(Event & Callback)机制实现的。

==只要有finally，不管try语句里写啥（return,break之类的失效），都会执行finally语句。==

当使用call方法调用函数时,第一个参数会指定函数执行时的this值。但是,如果传入的是null或undefined,在非严格模式下,this会自动指向全局对象window(浏览器环境)。

==ES6并没有直接提供enum(枚举)语法支持==，enum关键字在JavaScript/ES6中并不存在。

解释型语言的程序不能脱离解释器独立运行，执行结果依赖于特定的运行环境。

2026.10.9

==空数组为true，空字符串为假==。

Set使用SameValueZero算法比较值。在SameValueZero中，NaN被视为等于NaN，所以Set中只能存一个NaN。Set对对象比较的是引用而非结构，两个结构相同但引用不同的对象被视为不同元素。Set按照元素插入的顺序进行迭代。

==🟡Promise构造函数中的executor是同步执行的==，只是resolve/reject后的then回调是异步的