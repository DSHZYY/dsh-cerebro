# dsh-cerebro

仿人脑记忆插件 for DSH：海马体只读索引、皮层分级记忆（P0–P3）、程序性 Skills、睡眠巩固交接文档、模型可调时钟、通知与导出。

## 安装

```bash
pnpm add github:<你的账号>/dsh-cerebro
```

在 `cordis.patch.yml` 中已声明：

```yaml
- insert:
    - id: dsh-cerebro
      plugin: dsh-cerebro
```

## 构建

```bash
pnpm install
pnpm run build
pnpm test
```

## 工具

- `set_timer`：设一个定时器，到点通知
- `memory_propose` / `memory_commit`：候选记忆 → 显著性闸门 → 长期记忆
- `skill_upsert`：记录/更新 skill 卡片，版本自增
- `consolidate_memory`：整理记忆并生成交接文档（锁 + 冷却）

## 平台

- 桌面：托盘加载指示、系统通知、自定义铃声
- 安卓：直接发系统通知，无托盘、无自定义铃声

## 许可

MIT
