# 不服来 Say · Say It Back

刷到想反驳的帖子时，用英语回一句。在双语评论区看懂别人怎么说，再试着表达自己的观点。

**[打开在线演示](https://say-it-back.tastyjuice8.chatgpt.site/)**

## 公开演示版

[public-demo/](public-demo/) 对应 2026 年 12 月 14 日发布的静态网页，无需 API Key。

1. 在发现页打开「买了行程，没上去打扰也算私生吗？」并切到英文评论。
2. 点「神评拆招」，听原句、慢速跟读，选择「跟着说」或「怼回去」，编辑后发送。
3. 在「练习」中完成每日挑战，在「我」里回看评论、收藏的好句和笔记。

帖子、接话和讲解使用预设内容。练习记录保存在当前浏览器，回复不会发到真实社交平台。图片和音频来源见 [配图](public-demo/assets/pics/SOURCES.md)、[头像与表情](public-demo/assets/faces/SOURCES.md) 和 [语音](public-demo/assets/audio/SOURCES.md)。

在仓库根目录运行以下命令，打开 [本地演示](http://127.0.0.1:8080/)。

```sh
python3 -m http.server 8080 --bind 127.0.0.1 --directory public-demo
```

## 本地 AI 原型

[dist/](dist/) 配合 Python 服务运行，界面与公开演示版有所不同。以下功能和启动说明适用于本地 AI 原型。

- 双列瀑布流发现页：粉圈、游戏、综艺争议话题
- 根据帖子生成英语评论区，支持点赞和楼层回复
- 私人英语 Coach：表达分析、改写、独立问答
- 新表达提示，手动插入草稿；浏览器语音听写
- 导入文字、链接或截图（粘贴、拖入、上传）

## 本机启动

需要 Python 3.10+。

```sh
python3 -m pip install -r requirements-local.txt
cp .env.example .env
# 在本机编辑 .env，填写模型 API Key，不要提交或分享密钥。
python3 local_service.py --port 4174
```

打开 http://127.0.0.1:4174/ 。链接采集依赖额外的浏览器环境，详见 [试用说明](TRY_IT.md)。

## 隐私与边界

模型由 DeepSeek 提供，输入的帖子、截图和发言会发送给该服务并产生调用费用。
帖子和评论为模拟练习，不会发布到原平台，也不代表真实用户或已核实事实。
照片为练习角色示意头像，来源见 `dist/assets/avatars/SOURCES.md`。

`.env`、`.local/`、缓存和打包文件已由 `.gitignore` 排除。不要将密钥放进前端代码。
当前 AI 服务在本机 Python 进程中运行，不能只部署静态文件就获得完整功能。
