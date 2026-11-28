import express from "快速";
import cors from "科尔斯";
import { Server } from "@modelcontextprotocol/sdk/server/index.js";
import { SSEServerTransport } from "@modelcontextprotocol/sdk/server/sse.js";
import {
  CallToolRequestSchema,
  ListToolsRequestSchema,
} from "@modelcontextprotocol/sdk/types.js";

const app = express();
app.use(cors());

const MOBILE_UA =
  "Mozilla/5.0(iPhone；CPU iPhone OS17_0，如Mac OS X)AppleWebKit/605.1.15(KHTML，如Gecko)版本/17.0Mobile/15E148Safari/604.1";

// 初始化 MCP 服务器
const mcpServer = new Server(
  { name: "xhs-reader", version: "1.0.0" },
  { capabilities: { tools: {} } }
);

// 注册工具定义
mcpServer.setRequestHandler(ListToolsRequestSchema, async () => {
  return {
    tools: [
      {
        name: "read_xhs_note",
        description: "读取小红书笔记的完整文本（标题、正文、作者、热评）并把所有配图直接喂给模型看",
        inputSchema: {
          类型: "object",
          properties: {
            url: { 类型: "string", description: "小红书链接 (xhslink.com 或 xiaohongshu.com)" },
            maxImages: { 类型: "number", description: "最多加载几张图片，默认 4 张", default: 4 }
          },
必填项：["url"]，
        },
      },
    ],
  };
});

// 处理调用
mcpServer。setRequestHandler(CallToolRequestSchema，async(request)=>{
if(request.params.name！=="read_XHS_note"){
    throw new Error("未知工具");
  }

  const { url, maxImages = 4 } = request.params.arguments;
  try {
常量res=等待提取(url，{
标题：{
"用户代理"：MOBILE_UA，
接受："text/html，application/xhtml+xml，application/xml；q=0.9，*/*；q=0.8"，
      },
    });

    const html = await res.文本();
常量匹配=超文本标记语言。匹配(/window\.__INITIAL_STATE__\s*=\s*(\{[\s\S]*？\})\s*<\/script>/)；
    if (!match) throw new Error("未能从小红书页面提取到数据");

Const state=JSON.parse(匹配[1].replace(/undefined/g，"null"))；
const noteData=state？.noteData？.数据？.noteData||state？.noteData？.normalNotePreloadData；
if(！noteData)掷回新错误("解析笔记内容失败")；

常量图像=(noteData.imageList||[]).map((IMG)=>{
让u=IMG.urlDefault||IMG.URL||""；
U=u.替换(/\\u002F/g，"/")；
      return u.startsWith("//") ? "https:" + u : u;
}).filter(Boolean).slice(0，maxImages)；

//下载图片base64// 下载图片 base64
Const已下载=等候 Promise.all(const 已下载 = 等候 Promise.all(
images.map(异步(imgurl)=>{图像。map(异步(imgurl)=>{(异步(imgurl)=>{(imgurl)=>{(async (imgUrl) => {
尝试
常数resp=等待提取(imgurl，{=等待提取(imgurl，{=等待提取(imgurl，{=等待提取(imgurl，{
标头：{"用户代理"：MOBILE_UA，Referer："https://www.xiaohongshu.com/"}，{"用户代理"：MOBILE_UA，Referer："https://www.xiaohongshu.com/"}，{"用户代理"：MOBILE_UA，Referer："https://www.xiaohongshu.com/"}，{"用户代理"：MOBILE_UA，Referer："https://www.xiaohongshu.com/"}，
          });
if(！resp.ok)返回null；(！resp.ok)返回null；(！resp.ok)返回null；(！resp.ok)返回null；
Const mimetype=对应的标头。get("内容类型")||"图像/jpeg"；mimetype=RESP.页眉.得到("内容类型")||"图像/jpeg"；mimetype=RESP.页眉.得到("内容类型")||"图像/jpeg"；mimetype=RESP.页眉.得到("内容类型")||"图像/jpeg"；
const buf=等候 RESP.ArrayBuffer()；buf=等候 RESP.ArrayBuffer()；buf=等候 RESP.ArrayBuffer()；buf=等候 RESP.ArrayBuffer()；
          return { mimetype, 数据: Buffer.from(buf).功能 功能 功能 功能 功能 功能 功能 功能 功能 功能 功能 功能 功能 功能 功能 功能 功能 功能 功能 功能 功能 功能 功能 功能 功能 功能 功能 功能 功能 功能 功能 功能 功能 功能 功能 功能 功能 功能 功能 功能 功能 功能 功能 功能 功能 功能 功能 功能 功能 功能 功能 功能 功能 功能 功能 funreturn { mimetype, 数据: Buffer.from(buf).功能 功能 功能 功能 功能 功能 功能 功能 功能 功能 功能 功能 功能 功能 功能 功能 功能 功能 功能 功能 功能 功能 功能 功能 功能 功能 功能 功能 功能 功能 功能 功能 功能 功能 功能 功能 功能 功能 功能 功能 功能 功能 功能 功能 功能 功能 功能 功能 功能 功能 功能 功能 功能 功能 功能 功能 功能 功能 功能 功能 功能 功能 功能 功能 功能 功能 功能 功能 功能 function toString() { [native code] }() { [native 代码] }() { [native 代码] }() { [native 代码] }() { [native 代码] }() { [native 代码] }() { [native 代码] }() { [native 代码] }() { [native 代码] }() { [native 代码] }()  功能 功能 功能 功能 功能 功能 功能 功能 功能 功能 功能 功能 功能 功能 功能 功能 功能 功能 功能 功能 功能 功能 功能 功能 功能 功能 功能 功能 功能 功能 功能 功能 功能 功能 功能 功能 功能 功能 功能 功能 功能 功能 功能 功能 功能 功能 功能 功能 功能 功能 功能 功能 功能 功能 funreturn { mimetype, 数据: Buffer.from(buf).功能 功能 功能 功能 功能 功能 功能 功能 功能 功能 功能 功能 功能 功能 功能 功能 功能 功能 功能 功能 功能 功能 功能 功能 功能 功能 功能 功能 功能 功能 功能 功能 功能 功能 功能 功能 功能 功能 功能 功能 功能 功能 功能 功能 功能 功能 功能 功能 功能 功能 功能 功能 功能 功能 功能 功能 功能 功能 功能 功能 功能 功能 功能 功能 功能 功能 功能 功能 功能 功能 function toString() { [native code] }() { [native 代码] }() { [native 代码] }() { [native 代码] }() { [native 代码] }() { [native 代码] }() { [native 代码] }() { [native 代码] }() { [native 代码] }() { [native 代码] }() { [native 代码] }()  功能 功能 功能 功能 功能 功能 功能 功能 功能 功能 功能 功能 功能 功能 功能 功能 功能 功能 功能 功能 功能 功能 功能 功能 功能 功能 功能 功能 功能 功能 功能 功能 功能 功能 功能 功能 功能 功能 功能 功能 功能 功能 功能 功能 功能 功能 功能 功能 功能 功能 功能 功能 功能 功能 功能 功能 功能 功能 功能 功能 功能 function toString() { [native code] }() { [native 代码] }() { [native 代码] }() { [native 代码] }() { [native 代码] }() { [native 代码] }() { [native 代码] }() { [native 代码] }() { [native 代码] }() { [native 代码功能 功能 功能 功能 功能 功能 功能 功能 功能 function toString() { [native code] }() { [native 代码] }() { [native 代码] }() { [native 代码] }() { [native 代码] }() { [native 代码] }() { [native 代码功能 功能 功能 功能 功能 功能 功能 function toString() { [native code] }() { [native 代码] }() { [native 代码] }() { [native 代码] }() { [native 代码] }() { [native 代码] }() { [native 代码] }() { [native 代码] }() { [native 代码] }() { [native 代码] }() { [native 代码] }() { [native 代码] }() { [native 代码] }()  功能 功能 功能 功能 功能 功能 功能 功能 功能 功能 功能 功能 功能 功能 功能 功能 功能 功能 功能 功能 功能 功能 功能 功能 功能 功能 功能 功能 功能 功能 功能 功能 功能 功能 功能 功能 功能 功能 功能 功能 功能 功能 功能 功能 功能 功能 功能 功能 功能 功能 功能 功能 功能 功能 功能 功能 功能 功能 功能 功能 功能 功能 function toString() { [native code] }() { [native 代码] }() { [native 代码] }() { [native 代码] }() { [native 代码] }() { [native 代码] }() { [native 代码] }() { [native 代码] }() { [native 代码] }() { [native 代码] }() { [native 代码功能 功能 功能 功能 功能 功能 功能 功能 功能 function toString() { [native code] }() { [native 代码] }() { [native 代码] }() { [native 代码] }() { [native 代码] }() { [native 代码] }() { [native 代码] }() { [native 代码] }() { [native 代码] }() { [native 代码){[本机代码]}(){[本机代码]}(){[本机代码]}(){[本机代码]}(){[本机代码]}(){[本机代码]}(){[本机代码]}(){[本机代码]}(){[本机代码]}(){[本机代码]}(){[本机代码]}(){[本机代码]}(){[本机代码]}(){[本机代码]}(){[本机代码]}(){[本机代码]}(){[本机代码]}(){[本机代码]}native 代码] }() { [native 代码] }() { [native 代码] }() { [native 代码] }() { [native 代码] }() { [native 代码] }() { [native 代码] }() { [native 代码] }() { [native 代码] }() { [native 代码] }() { [native 代码] }() { [native 代码] }() { [native 代码] }() { [native 代码] }() { ative代码]}(){[本机代码]}(){[本机代码]}(){[本机代码]}(){[本机代码]}(){[本机代码]}(){[本机代码]}(){[本机代码]}(){[本机代码]}(){[本机代码]}(){[本机代码]}(){[本机代码]}(){[本机代码]}(){[本机代码]}(){[本机代码]}(){[本机代码]}(){[本机代码](){[本机代码]}(){[本机代码]}(){[本机代码]}(){[本机代码]}(){[本机代码]}(){[本机代码]}(){[本机代码]}(){[本机代码]}(){[本机代码]}(){[本机代码]}(){[本机代码]}(){[本机代码]}(){[本机代码]}(){[本机代码]}(){[本机代码]}(){[本机代码]}(){[本机代码]}(){[本机代码]}(){[本机代码]}("base64")}；(){[本机代码]}(){[本机代码]}(){[本机本地的代码]}(){[本机代码]}(){[本机代码]}(){[本机代码]}(){[本机代码]}(){[本机代码]}(){[本机代码]}(){[本机代码]]}(){[本机代码]}(){[本机代码]}(){[本机代码]}(){[本机代码]}(){[本机代码]}(){[本机代码]}(){[本机代码]}(){[本机代码]}(){[本机代码]}(){[本机代码]}(){[本机代码]}(){[本机代码]}(){[本机代码]}(){[本机代码](){[本机代码]}(){[本机代码]}(){[本机代码]}(){[本机代码]}(){[本机代码]}(){[本机代码]}(){[本机代码]}(){[本机代码]}(){[本机代码]}(){[本机代码]}(){[本机代码]}(){[本机代码]}(){[本机代码]}(){[本机代码]}(){[本机代码]}(){[本机代码]}(){[本机代码]}(){[本机代码]}(){[本机代码]}("base64")}；(){[本机代码]}(){[本机代码]}(){[本机native 代码] }() { [native 代码] }() { [native 代码] }() { [native 代码] }() { [native 代码] }() { [native 代码] }() { [native 代码] }() { [native 代码]}(){[本机代码]}(){[本机代码]}(){[本机代码]}(){[本机代码]}(){[本机代码]}(){[本机代码]}(){[本机代码](){[本机代码]}(){[本机代码]}(){[本机代码]}(){[本机代码]}(){[本机代码]}(){[本机代码]}(){[本机代码]}(){[本机代码]}(){[本机代码]}(){[本机代码]}(){[本机代码]}(){[本机代码]}(){[本机代码]}(){[本机代码]}(){[本机代码]}(){[本机代码]}(){[本机代码]}(){[本机代码]}(){[本机代码]}("base64")}；(){[本机代码]}(){[本机代码]}(){代码]}(){[本机代码]}(){[本机代码]}(){[本机代码]}(){[本机代码]}(){[本机代码]}(){[本机代码]}(){[本机代码]}(){[本机代码]}(){[本机代码]}(){[本机代码]}(){[本机代码]}(){[本机代码]}(){[本机代码]}("base64}() { [native 代码] }() { [native 代码] }() { [native 代码] }() { [native 代码] }() { [native 代码] }() { [native 代码] }() { [native 代码] (){[本机代码]}(){[本机代码]}(){[本机代码]}(){[本机代码]}(){[本机代码]}(){[本机代码]}(){[本机代码]}(){[本机代码]}(){[本机代码]}(){[本机代码]}(){[本机代码]}(){[本机代码]}(){[本机代码]}(){[本机代码]}(){[本机代码]}(){[本机代码]}(){[本机代码]}(){[本机代码]}(){[本机代码]}("base64")}；() { [native 代码] }() { [native 代码] }() { ")}；本机代码]}(){[本机代码]}(){[本机代码]}(){[本机代码]}(){[本机代码]}(){[本机代码]}(){[本机代码]}(){[本机代码]}(){[本机代码]}(){[本机代码]}(){[本机代码]}(){[本机代码]}(){[本机代码]}(){[本机代码]}(){[本机代码]}(){[本机代码]}("base64")}；]}(){[本机代码]}(){[本机代码]}(){[本机代码]}(){[本机代码]}(){[本机代码]}(){[本机代码]}(){[本机代码]}(){[本机代码]}(){[本机代码]}(){[本机代码]}(){[本机代码]}(){[本机代码]}(){[本机代码]}("base64")}；native 代码] }() { [native 代码] }() { [native 代码] }() { [native 代码] }() { [native 代码] }() { [native 代码] }() { [native 代码] }() { [native 代码] }() { [native 代码] }() { [native 代码] }() { [native 代码] }() { [native 代码] }() { [native 代码] }() { [native 代码] }("base64") };
}catch{}catch{}catch{}catch{}catch{}catch{}catch{}catch{}catch{}catch{}catch{catch{}catch{catch{} catch {
返回null；
        }
      })
    );

常量title=noteData.Title||"(无标题)"；const title=noteData。Title||"(无标题)"；=noteData。title||"(无标题)"；const title=noteData.title||"(无标题)"；
Const DESC=noteData.DESC||"(无正文)"；Const DESC=noteData.DESC||"(无正文)"；DESC=noteData.DESC||"(无正文)"；常量DESC=noteData.DESC||"(无正文)"；DESC=noteData.DESC||"(无正文)"；const DESC=noteData。DESC||"(无正文)"；DESC=noteData.DESC||"(无正文)"；常量DESC=noteData.DESC||"(无正文)"；
常量作者=noteData.user？.nickname||"未知作者"；=noteData.user？.nickname||"未知作者"；

Const文本='[小红书笔记]\n标题：${title}\n作者：${author}\n\n正文：\n${desc}'；const 文本 = `【小红书笔记】\n标题: ${title}\n作者: ${author}\n\n正文:\n${DESC}`;='[小红书笔记]\n标题：${title}\n作者：${author}\n\n正文：\n${desc}'；const 文本 = `【小红书笔记】\n标题: ${title}\n作者: ${author}\n\n正文:\n${DESC}`;
    const content = [{ 类型: "文本", 文本 }];const content = [{ 类型: "文本", 文本 }];

    // 附带多模态图片// 附带多模态图片
for(常量IMGof已下载){(常量IMGof已下载){(常量IMGof已下载){(常量IMGof已下载){
      if (IMG) content.push({ 类型: "图像", 数据: IMG.数据, mimetype: IMG.mimetype });if (IMG) content.push({ 类型: "图像", 数据: IMG.数据, mimetype: IMG.mimetype });if (IMG) content.push({ 类型: "图像", 数据: IMG.数据, mimetype: IMG.mimetype });if (IMG) content.push({ 类型: "图像", 数据: IMG.数据, mimetype: IMG.mimetype });if (IMG) content.push({ 类型: "图像", 数据: IMG.数据, mimetype: IMG.mimetype });if (IMG) content.push({ 类型: "图像", 数据: IMG.数据, mimetype: IMG.mimetype });if (IMG) content.push({ 类型: "图像", 数据: IMG.数据, mimetype: IMG.mimetype });ifif (IMG) content.push({ 类型: "图像", 数据: IMG.数据, mimetype: IMG.mimetype });if (IMG) content.push({ 类型: "图像", 数据: IMG.数据, mimetype: IMG.mimetype });if (IMG) content.push({ 类型: "图像", 数据: IMG.数据, mimetype: IMG.mimetype });if (IMG) content.push({ 类型: "图像", 数据: IMG.数据, mimetype: IMG.mimetype });if (IMG) content.push({ 类型: "图像", 数据: IMG.数据, mimetype: IMG.mimetype });if (IMG) content.push({ 类型: "图像", 数据: IMG.数据, mimetype: IMG.mimetype });if (IMG) content.push({ 类型: "图像", 数据: IMG.数据, mimetype: IMG.mimetype });if (IMG) content.push({ 类型: "图像", 数据: IMG.数据, mimetype: IMG.mimetype });(IMG) content.push({ 类型: "图像", 数据: IMG.数据, mimetype: IMG.mimetype });
    }

返回{content}；{content}；{content}；{content}；{content}；{content}；{content}；{content}；
}catch(犯错){}catch(犯错){} catch (犯错) {} catch (犯错) {catch(犯错){}catch(犯错){} catch (犯错) {} catch (犯错) {
    return { content: [{ 类型: "文本", 文本: `抓取失败: ${犯错.消息}` }], ISERROR: true };return { content: [{ 类型: "文本", 文本: `抓取失败: ${犯错.消息}` }], ISERROR: true };return { content: [{ 类型: "文本", 文本: `抓取失败: ${犯错.消息}` }], ISERROR: true };return { content: [{ 类型: "文本", 文本: `抓取失败: ${犯错.消息}` }], ISERROR: true };return { content: [{ 类型: "文本", 文本: `抓取失败: ${犯错.消息}` }], ISERROR: true };return { content: [{ 类型: "文本", 文本: `抓取失败: ${犯错.消息}` }], ISERROR: true };return { content: [{ 类型: "文本", 文本: `抓取失败: ${犯错.消息}` }], ISERROR: true };return { content: [{ 类型: "文本", 文本: `抓取失败: ${犯错.消息}` }], ISERROR: true };
  }
});

//SSE端点维护
让transport=null； 运输 = null;=null； 运输 = null;=null； 运输 = null;=null； 运输 = null;=null； 运输 = null;=null； 运输 = null;=null； 运输 = null;=null； 运输 = null;

app.得到("/sse"，异步(req，res)=>{.得到("/sse"，异步(req，res)=>{.得到("/sse"，异步(req，res)=>{.得到("/sse"，异步(req，res)=>{.得到("/sse"，异步(req，res)=>{.得到("/sse"，异步(req，res)=>{.得到("/sse"，异步(req，res)=>{.得到("/sse"，异步(req，res)=>{.得到("/sse"，异步(req，res)=>{.得到("/sse"，异步(req，res)=>{.得到("/sse"，异步(req，res)=>{.得到("/sse"，异步(req，res)=>{.得到("/sse"，异步(req，res)=>{.得到("/sse"，异步(req，res)=>{.得到("/sse"，异步(req，res)=>{.得到("/sse"，异步(req，res)=>{
运输=新建SSEServerTransport("/messages"，res)；=新建SSEServerTransport("/messages"，res)；=新建SSEServerTransport("/messages"，res)；=新建SSEServerTransport("/messages"，res)；=新建SSEServerTransport("/messages"，res)；=新建SSEServerTransport("/messages"，res)；=新建SSEServerTransport("/messages"，res)；=新建SSEServerTransport("/messages"，res)；
等待mcpServer。connect(运输)；connect(运输)；(运输)；connect(运输)；
应用程序。post("/消息",异步(req,res)=>{.邮件("/消息",异步(req,res)=>{.邮件("/消息",异步(req,res)=>{.邮件("/消息",异步.

应用程序。post("/消息",异步(req,res)=>{.邮件("/消息",异步(req,res)=>{.邮件("/消息",异步(req,res)=>{.邮件("/消息",异步.邮件("/messages"，异步(req，res)=>{.邮件("/messages"，异步(req，res)=>{.邮件("/messages"，异步(req，res)=>{.邮件("/messages"，异步(req，res)=>{
if(运输){(运输){(运输){(运输){运输){(运输){
    await 运输.handlePostMessage(req, res);
}else{
    res.status(400).send("会话没有启动");res.status(400).send("会话没有启动");
  }
});

Const 港口=process.Env.港口||3000； 港口 = process.env.港口 || 3000;港口=process.Env.港口||3000； 港口 = process.env.港口 || 3000;
应用程序。朗读(PORT，()=>console.日志('在端口${PORT}上运行的MCP SSE服务器'))；.朗读(港口, () => 控制台.日志.朗读(PORT，()=>console.日志('在端口${PORT}上运行的MCP SSE服务器'))；.朗读(港口, () => 控制台.);.朗读(PORT，()=>console.日志('在端口${PORT}上运行的MCP SSE服务器'))；.朗读(港口, () => 控制台.日志.朗读(PORT，()=>console.日志('在端口${PORT}上运行的MCP SSE服务器'))；.朗读...朗读(PORT，()=>console.日志('在端口${PORT}上运行的MCP SSE服务器'))；.朗读(港口, () => 控制台.日志.朗读(PORT，()=>console.日志('在端口${PORT}上运行的MCP SSE服务器'))；.朗读(港口, () => 控制台.);.朗读(PORT，()=>console.日志('在端口${PORT}上运行的MCP SSE服务器'))；.朗读(港口, () => 控制台.日志.朗读(PORT，()=>console.日志('在端口${PORT}上运行的MCP SSE服务器'))；.朗读..朗读(PORT，()=>console.日志('在端口${PORT}上运行的MCP SSE服务器'))；.朗读(港口, () => 控制台.日志.朗读(PORT，()=>console.日志('在端口${PORT}上运行的MCP SSE服务器'))；.朗读(港口, () => 控制台.);.朗读(PORT，()=>console.日志('在端口${PORT}上运行的MCP SSE服务器'))；.朗读(港口, () => 控制台.日志.朗读(PORT，()=>console.日志('在端口${PORT}上运行的MCP SSE服务器'))；.朗读.朗读(PORT，()=>console.日志('在端口${PORT}上运行的MCP SSE服务器'))；.朗读(港口, () => 控制台.日志.朗读(PORT，()=>console.日志('在端口${PORT}上运行的MCP SSE服务器'))；.朗读(港口, () => 控制台.);.朗读(PORT，()=>console.日志('在端口${PORT}上运行的MCP SSE服务器'))；.朗读(港口, () => 控制台.日志.朗读(PORT，()=>console.日志('在端口${PORT}上运行的MCP SSE服务器'))；.朗读(港口, () => 控制台.);(());
