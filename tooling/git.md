---
title: "Git 学习文档"
---

# 起步
## 用户信息

安装完Git后设置用户名和邮件地址:
```powershell
$ git config --global user.name "Cherryi"
$ git config --global user.email 
cherryi@example.com
```
当你想针对特定项目使用不同的用户名称与邮件地址时，可以在那个项目目录下运行没有`-global`选项的命令来配置。
## 检查配置信息

```powershell
$ git config --list
```
通过输入`git config <key>`来检查Git的某一项配置:
```powershell
$ git config user.name
```
## 自定义喜欢的编辑器

```powershell
$ git config --global core.editor
```
## 获取帮助

```powershell
$ git help config
```
# Git基础
## 获取Git仓库

通常有两种获取Git仓库的方式：
* 将尚未进行版本控制的本地目录转换为Git仓库：
进入本地目录后执行
```powershell
$ git init
```
该命令将在目录中创建一个子目录`.git`。
* 从其他服务器上**克隆**一个已经存在的Git仓库
## 克隆现有的仓库

```powershell
$ git clone <url>
```
如果想在克隆远程仓库的时候自定义本地仓库的名字，可以通过额外的参数指定新的目录名：
```powershell
$ git clone <url> mylibgit
```
## 检查当前文件状态

```powershell
$ git status
```
**如果你使用`git status -s`命令或`git status --short`命令，你将得到一种格式更为紧凑的输出**。
## 暂存已修改的文件

==**提交以最后一次运行`git add`命令时暂存的那个版本，而不是你运行`git commit`时，在工作目录中的当前版本。**==

**Git提供了一个跳过使用暂存区域的方式，只要在提交的时候，给`git commit`加上-a选项，Git就会自动把所有已跟踪的文件暂存起来一并提交。**
```powershell
$ git commit -a 
```
-m选项表示添加提交备注。若没有显示指定，Git 会自动打开一个文本编辑器（默认是 vim 或配置的 `core.editor`），让你在编辑器中写提交消息。保存退出后才会真正提交。

### 取消暂存的文件

```powershell
$ git reset HEAD <file>
```
### 取消对文件的修改

将文件还原成上次提交的样子（刚克隆完的样子，或者刚把它放入工作目录时的样子）：
```powershell
$ git checkout -- <file>
```
## 忽略文件

我们可以创建一个名为`.gitignore`的文件，列出要忽略的文件的模式。
## 查看已暂存和未暂存的修改

此命令比较的是==工作目录中当前文件==和==暂存区快照==之间的差异，也就是修改之后还没有暂存起来的内容：
```powershell
$ git diff 
```
若要查看已暂存的将要添加到下次提交里的内容，可以用`git diff --staged`命令。
```powershell
$ git diff --staged
```
## 移除文件

连带从工作目录中删除指定文件：
```powershell
$ git rm
```
另外一种情况是，我们想把文件从Git仓库中删除（暂存区删除），但仍然希望保留在当前工作目录中（想让文件保留在磁盘中，但不想让Git继续跟踪）：
```powershell
$ git rm --cached README
```
## 查看提交历史

```powershell
$ git log
```
* `-p/-patch`会显示每次提交所引入的差异（按补丁的格式输出），你也可以限制显示的日志条目数量，例如使用`-2`选项来只显示最近的两次提交。

* `-stat`选项为`git log`附带一系列的总结性选项。在每次提交的下面列出所有被修改的文件、有多少文件被修改了以及被修改过的文件哪些行被移除或是添加了。在每次提交的最后还有一个总结。

* `-pretty`选项可以使用不同于默认格式的方式显示提交历史。这个选项有一些内建的子选项供你使用。比如`oneline`会将每个提交放在一行显示，在大量浏览时非常有用。`format`还可以定制记录的显示格式。
```powershell
$ git log --pretty=format:"%h -%an,%ar:%s"
```
* `--since`和`--until`可以按照时间作限制。
```powershell
$ git log --since=2.weeks
```
假设你想找出添加或删除了对某一个特定函数的引用的提交：
```powershell
$ git log -S function_name
```
### 撤销操作

运行带有amend选项的提交命令来重新提交：
```powershell
$ git commit --amend
```
## 作者和提交者的区别

作者指的是实际作出修改的人，提交者指的是最后将此工作成果提交到仓库的人。
# 远程仓库的使用

## 添加远程仓库

运行`git remote add <shortname> <url>`添加一个新的远程Git仓库，同时指定一个方便使用的简写：
```powershell
$ git remote add <shortname> <url>
```
如果你想==拉取Paul的仓库中有但你没有==的信息，可以运行：
```powershell
$ git fetch pb
```
## 从远程仓库中抓取与拉取

*`git fetch origin`命令只会将数据下载到你的本地仓库，它并==不会自动合并或修改==你当前的工作。*
```powershell
$ git fetch <remote>
```
如果你使用`clone`命令克隆了一个仓库，命令会自动将其添加为远程仓库并*默认以"origin"为简写。*

**使用`git pull`命令来自动抓取后合并该远程分支到当前分支。**

### 推送到远程仓库

当你想分享你的项目时，必须将其推送到上游：
```powershell
git push <remote> <branch>
```
```ad-info
如果并不想让远程仓库上的分支叫做serverfix，可以运行：git push origin serverfix:awesomebranch 来将本地的分支推送到远程仓库上。
```

### 查看某个远程仓库的更多信息
```powershell
$ git remote show <remote>
```
### 远程仓库的重命名与删除
```powershell
$ git remote rename pb paul
```
```powershell
$ git remote remove paul
```
## 打标签

### 列出标签

这个命令以字母顺序列出标签：
```powershell
$ git tag
```
## 创建标签

Git支持两种标签：轻量标签与附注标签。
#### 轻量标签
```powershell
$ git tag v1.4-lw
```
#### 附注标签
```powershell
$ git tag -a v1.4 -m "my version 1.4"
```
### 后期打标签

假设你忘记给项目打标签，你可以在之后补上标签。要在那个提交上打标签，需要在命令的末尾指定提交的验证和(或者部分校验和)：
```powershell
$ git tag -a v1.2 9fceb02
```
### 共享标签
默认情况下，`git push`命令并不会传送标签到远程仓库上。==在创建完标签后你必须显示地推送标签到共享服务器上。==
```powershell
$ git push origin <tagname>
```
如果想要一次性推送很多标签，使用带有`--tags`选项的`git push`命令。这将会把所有不在远程仓库服务器上的标签全部传送到那里
```powershell
$ git push origin --tags
```
### 删除标签

使用以下命令删除轻量标签（不会从远程仓库中删除）：

```powershell
$ git tag -d v1.4-lw
```
使用`git push <remote> :refs/tags/<tagname>`来更新你的远程仓库：
```powershell
$ git push origin :refs/tags/<tagname>
```

### 检出标签

如果你想查看某个标签所指向的文件版本：
```powershell
$ git checkout 2.0.0
```
虽然这会使你的仓库处于”分离头指针"的状态。在“分离头指针"状态下，如果你做了更改然后提交他们，标签不会发生变化，但你的提交将不属于任何分支，并且无法访问，除非通过确切的提交哈希才能访问。因此，如果你要进行更改（比如修改旧版本中的错误），那么你需要创建一个新分支：
```powershell
$ git checkout -b version2 v2.0.0
```

## 分支简介

Git的分支实质上仅是<u>包含所指对象校验和（长度为40的SHA-1值字符串）的文件</u>，所以它的创建和销毁都异常高效。创建一个新分支就相当于往一个文件中写入41个字节（40个字符和1个换行符）。

### 分支创建

Git创建分支只是为你创建了一个可以移动的新指针。`git branch`命令仅仅创建一个新分支，并不会自动切换到新分支中去：
```powershell
$ git branch testing
```
*名为==HEAD的特殊指针==指向当前所在的本地分支*（将HEAD想象为当前分支的别名）
### 分支删除

```powershell
$ git branch -d hotfix
```
### 分支切换

切换到一个已存在的分支：
```powershell
$ git checkout testing
```
这样HEAD就指向`testing`分支了。


> [!NOTE] 注意
> 分支切换会改变你工作目录中的文件

创建分支同时切换过去：
```powershell
$ git checkout -b <newbranchname>
```
## 分支的新建与合并

```powershell
$ git checkout master
Swtched to branch 'master'
$ git merge iss53
```
### 一次合并 提交（不止一个父提交）

Git会使用两个分支的末端所指的快照以及这两个分支的公共祖先做一个简单的三方合并，Git将此次三方合并的结果做了一个新的快照并且自动创建一个新的提交指向它。

### 遇到冲突时的分支合并

在你解决了所有文件里的冲突后，对每个文件使用`git add`命令来将其标记为冲突已解决。

> [!NOTE] 使用图形化工具解决冲突
> ```powershell
> $ git mergetool
> ```
> Git默认使用`opendiff`作为合并工具

### 分支管理

不加任何参数运行`git branch`会得到当前所有分支的一个列表:
```powershell
$ git branch
```
* 查看每一个分支的最后一次提交:
```powershell
$ git branch -v
```
* 查看哪些分支已经/没有合并到当前分支:
```powershell
$ git branch --merged <！branchname>
$ git branch --no-merged 
```
### 跟踪分支

设置已有的本地分支追踪远程分支可以使得它自动地拉取更新：
```powershell
$ git checkout -b <branch> <remote>/<branch>
```
### 删除远程分支

从服务器上删除serverfix分支：
```powershell
$ git push origin --delete serverfix
```
```ad-note
基本上这个命令做的只是从服务器上移除这个指针。Git服务器通常会保留数据一段时间直到垃圾回收运行。
```
## 变基

之前介绍过，整合分支最容易的方法是merge命令，它会把两个分支的最新快照以及二者最近的公共祖先进行三方合并，合并的结果是生成一个新的快照（并提交）。其实，还有一种方法：==使用`rebase`命令将提交到某一分支上的所有修改都移至另一分支上。==
在这个例子中，你可以检出experiment分支然后将它变基到`master`分支上：
![Pasted image 20260808120453](../assets/git/20260808120453.png)
```powershell
$ git checkout experiment
$ git rebase master
```
原理是首先找到这两个分支的最近公共祖先C2，然后对比当前分支相对于该祖先的历次提交，提取相应的修改并存为临时文件，然后将当前分支指向目标基底C3，最后以此将之前另存为临时文件的修改依序应用。
![Pasted image 20260808120805](../assets/git/20260808120805.png)
现在回到`master`分支，进行一次快进合并。
![Pasted image 20260808121732](../assets/git/20260808121732.png)

```ad-note
变基使得提交历史更加整洁。 
```

> [!NOTE] 更有趣的变基例子
> ![Pasted image 20260807124317](../assets/git/20260807124317.png)
假设你希望将client中的修改合并到主分支中并发布，但暂时不想合并server中的修改，这时可以使用:
> ```powershell
> $ git rebase --onto master server client
> ```
> 在`master`分支上重放。

### 用变基解决变基

```powershell
$ git pull --rebase
```

`--rebase` 将本地的提交"摘下来"，放到远程最新提交的**之上**重新应用（本地提交排在远程之后）：
```
远程: A → B → C
本地: A → B → D

git pull --rebase 后:
A → B → C → D'
```

历史变成**干净的线性记录**，没有多余的 merge commit。
# 服务器上的GIT

## 协议

Git可以使用四种不同的协议来传输资料：
1. 本地协议(Local)[最快的]
2. HTTP协议
3. SSH(Secure Shell)协议[需要加密授权]
4. Git协议
### 本地协议

其中的远程版本库就是<mark style="background: #ADCCFFA6;">同一主机上的另一个目录</mark>。

# 向一个项目贡献
## 提交准则

1. 你的提交不应该包含任何空白错误。提交前，运行：
```powershell
$ git diff --check
```
它将尽可能找到空白错误并为你列出来。
## 维护项目
### 应用来自邮件的补丁
#### 使用`apply`命令应用补丁

如果你收到了一个使用`git diff`或`Unix diff`命令的变体创建的补丁，可以使用`git apply`命令来应用：
```powershell
$ git apply /tmp/patch-ruby-client.patch
```
```ad-tip
`git apply`采用了一种"全部应用，否则就全部撤销"的模型。并且，它不会为你创建提交——在运行之后，你需要手动暂存并提交补丁所引入的修改。在实际应用补丁前，你可以使用`git aplly --check`命令检查补丁是否可以顺利应用，如果没有产生输出则该补丁可以顺利应用。
```

#### 使用`am`命令应用补丁

* 如果补丁的贡献者是一个Git用户，并且其能熟练使用`format-patch`命令来生成补丁。
* 只有对老式的补丁你才必须使用`git apply`命令。
要应用一个`format-patch`命令生成的补丁，你应该使用`git am`命令。
```ad-hint
a(Apply)m(Mailbox)
```

### 变基与拣选工作流

Git中的拣选类似于对特定的某次提交的变基。这种方式在你只想引入<mark style="background: #FFB86CA6;">主题分支中的某个提交</mark>，或者主题分支中只有一个提交，而你不想运行变基时很有用：

假设你的项目提交历史类似:
![Pasted image 20260808122226](../assets/git/20260808122226.png)
如果你希望提交`e43a6`到`master`分支，你可以运行:
```powershell
$ git cherry-pick e43a6
```
现在你的历史会变成这样：
![Pasted image 20260808122628](../assets/git/20260808122628.png)
```ad-tip
`git revert`本质上是一个逆向的`git cherry-pick`操作，本质上是撤销或者倒转。可以实现撤销一个合并提交。
```

### Rerere

重用已记录的冲突解决方案，启用rerere时，Git将会维护一些成功合并之前和之后的镜像，<mark style="background: #ABF7F7A6;">当Git发现之前已经修复过类似的冲突时，便会使用之前的修复方案</mark>，无需你的干涉。
```powershell
$ git config --global rerere.enabled true
```
### 为发布打标签
```powershell
$ git tag -s v1.5 -m 'my signed 1.5 tag'
```
### 生成一个构建号

```powershell
$ git describe master
```
### 准备一次发布
```powershell
$ git archive master --prefix='project/' | gzip
```
也可以以类似的方式创建一个zip压缩包:
```powershell
$ git archive master --prefix='project/' --format=zip > 'git describe master'.zip
```
### 制作提交简报

使用`git shortlog`命令可以快速生成一份包含从上次发布之后项目新增内容的修改日志类文档，它会对你给定范围内的所有提交进行总结：
```powershell
$ git shortlog --no--merges master --not v1.0.1
```
```ad-tip
比如，你的上一次发布名称是v1.0.1 那么下面的命令可以给出上次发布以来所有提交的总结。
```

```ad-info
SSH(Secure Shell)
```

# GITHUB

```ad-note
如果仅仅克隆共有项目，那么你就不用注册——刚刚我们创建账户是为了以后fork其他项目，以及推送我们自己的修改。
```

## 对项目作出贡献

### 派生项目

如果你想要参与某个项目，但是并没有推送权限，这时可以对这个项目进行“派生(Fork)”。GitHub会在你的空间中创建一个完全属于你的项目副本，并且你对其具有推送权限。
```ad-note
通过这种方式，项目的管理者不再需要忙着把用户添加到贡献者列表并给予它们推送权限。人们可以通过创建拉取请求（Pull Request）来让他们的改动进入源版本库。
```

## 维护项目

### 创建新的版本库
```ad-attention
通常对于公开的项目可以优先分享基于HTTPS的URL，因为用户克隆项目不需要有一个GitHub账号。如果你分享SSH URL，用户必须有一个账号并且上传SSH密钥才能访问你的项目。
```

### 特殊文件

#### README

可以是几乎任何GitHub可以识别的格式。例如，它可以是 README，README.md，README.asciidoc。如果GitHub在你的版本库中找到README文件，会把它在项目的首页渲染出来。它一般包含这些内容：
* 该项目的作用
* 如何配置与安装
* 如何使用和运行的例子
* 项目的许可证
* 如何向项目贡献力量
### 贡献CONTRIBUTING

另一个GitHub可以识别的特殊文件是CONTRIBUTING文件。当有人开启一个合并请求时，GitHub会显示开启合并请求时有这个文件存在。这个的作用就是你可以在这里指出对于你的项目开启的合并请求你想要的/不想要的各种事情。
```ad-tip
别人在开启合并请求前可以读到这些指导方针。
```

# Git工具

## 简短的SHA-1

Git可以为SHA-1值生成出简短且唯一的缩写。如果你在`git log`后加上`--abbrev-commit`参数，默认使用7个字符，不过有时为了避免SHA-1的歧义，会增加字符数：
```powershell
$ git log --abbrev-commit --pretty=online
```
通常8到10个字符就已经足够在一个项目中避免SHA-1的歧义。

## 祖先引用 

在引用的尾部加上一个`^`/`~`字符，Git会将其解析为该引用的上一个提交。
```ad-note
HEAD~与HEAD^是等价的，而区别在于你在后面加数字的时候:HEAD~2代表“第一父提交的第一父提交”，也就是"祖父提交"。d921970^2代表“d921970的第二父提交”，这个语法只适用于合并的提交。
```
```powershell
$ git show HEAD^
```
```ad-attention
在Windows的cmd.exe中，^是一个特殊字符，因此需要双写 它或者将提交引用放在引号中：
$ git show HEAD^^
$ git show "HEAD^"
```
## 提交区间

### 双点 
最常用的指明提交区间的语法是双点，可以让Git选出在一个分支中而不在另一个分支中的提交：
![Pasted image 20260810114241](../assets/git/20260810114241.png)
```powershell
$ git log master..experiment
```
```ad-note
想要查看在experiment分支中而不在master分支中的提交。
```

### 多点

有时候你可能需要两个以上的分支才能确定你所需要的修订，因此下列三个命令是等价的：
```powershell
$ git log refA..refB
$ git log ^refA refB
$ git log refB --not refA
```
### 三点
可以选出被两个引用包含的但不是两者共有的提交：
```powershell
$ git log master...experiment
```

> [!NOTE] 这种情况下，`log`命令的一个常用参数是 --left-right，它会显示每个提交到底处于哪一侧的分支
> ```powershell
> $ git log --left-right master...experiment
> <F
> <E
> >D
> >C
```powershell

```
## 贮藏与清理
贮藏会处理工作目录的脏的状态——跟踪文件的修改与暂存的改动——然后将未完成的修改保存到一个栈上：
```powershell
$ git stash
```
```ad-note
适用于现在想要切换分支，但是还不想要提交之前的工作
```

要查看贮藏的东西，可以使用：
```powershell
$ git stash list
```
运行`git stash drop`加上要移除的贮藏的名字来移除它：
```powershell
$ git stash drop stash@{0}
```
也可以运行`git stash pop`来应用贮藏然后立即从栈上扔掉它

## 清理工作目录

```powershell
$ git clean
```
它被设计为从工作目录中移除未被追踪的文件。

### Git Grep 

Git提供了一个`grep`命令，你可以很方便地从提交历史、巩固走目录、甚至索引中<mark style="background: #ADCCFFA6;">查找一个字符串</mark>或者<mark style="background: #ADCCFFA6;">正则表达式</mark>。默认情况下`git grep`会查找你工作目录的文件。
```powershell
$ git grep -n / --line-number          //让Git找到匹配的行号
```
### Git日志搜索

如果我们想找到某个常量是什么时候引入的，可以使用-S选项：
```powershell
$ git log -S ZLIB_BUF_MAX --oneline
```

## 重写历史

### 核武器级选项：filter-branch

从每一个提交中移除一个文件：
```powershell
$ git filter-branch -tree-filter 'rm -f password.txt' HEAD 
```
## 重置揭秘

### reset

`reset`移动`HEAD`指向的分支，这意味着如果`HEAD`设置为`master`分支，运行`git reset 9e5e6a4`将会使`master`指向`9e5e6a4`。 `reset`会移动`HEAD`分支的指向，而`checkout`则移动`HEAD`自身。
## 合并冲突

### 中断一次合并

你可能不想处理冲突这种情况，完全可以通过`git merge --abort`来简单地退出合并。它会尝试恢复到你运行合并之前的状态。
```powershell
$ git status -abort
```

# Git内部原理

从根本上讲Git是一个<mark style="background: #ADCCFFA6;">内容寻址（content-addressable）文件系统</mark>，并在此之上提供了一个版本控制系统的用户界面。

## 数据恢复

```powershell
$ git reset --hard
```

```ad-note
你还可以在任何时候通过`git reflog`命令来了解你曾经做过什么。为了使显示的信息更加有用，我们可以执行`git log -g`这个命令以标准日志的格式输出引用日志。
```

```ad-info
假设丢失的提交是因为不在引用日志中，那么可以使用`git fsck`检查数据库的完整性。使用`--full`选项运行它，它会向你显示出所有没有被其他对象指向的对象。
```