# 工具纪律（toolguard）

模型「只说不做」时的补丁，两处用法：

## 手机（dsh-go 原生插件）

目录 `go/toolguard/`，装法：

```sh
dsh plugin --profile web add <path-to>/go/toolguard
```

装上后：输入框上方多一个「工具优先」，点了会往输入框插入一句
「先调工具，再用文字总结。不要只说你要做什么。」
面板「工具纪律」里列了三种典型症状，对照看。

## 电脑（预设/提示词补丁，不需要插件）

把下面这段贴进预设的系统提示或 `AGENTS.md` 末尾：

```
工具优先：需要事实、文件、网络、计算时，先调用工具，再基于结果说话。
禁止仅用文字描述你将要做什么；禁止编造工具结果。
如果一轮里没有真实工具输出，就明说「这轮没查」。
```

## 与记忆插件内嵌

`dsh-cerebro`（电脑）和 `local-cerebro`（手机）的 brain.json 里，
`regions.broca`（布洛卡区）会收录这条口径；改了口径跑一次
`python3 ~/.dsh/cerebro/build_brain.py` 就会同步进大脑，
下次会话我读 brain.json 时自动带上。
