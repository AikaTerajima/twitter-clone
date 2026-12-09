import { NextResponse } from "next/server";
import { prisma } from "../../db"; // 👈 先ほど作った安全なdb.tsから読み込みます
// ① ツイートの一覧を取得する処理（GET）
export async function GET() {
 try {
   const tweets = await prisma.tweet.findMany({
     orderBy: {
       createdAt: "desc", // 新しいツイート順に並べる
     },
   });
   return NextResponse.json(tweets);
 } catch (error) {
   console.error("GETエラー:", error);
   return NextResponse.json({ error: "ツイートの取得に失敗しました" }, { status: 500 });
 }
}
// ② ツイートを新しく保存する処理（POST）
export async function POST(request: Request) {
 try {
   const body = await request.json();
   const { content } = body;
   // 文字が空っぽならエラーにする
   if (!content || !content.trim()) {
     return NextResponse.json({ error: "中身が空っぽです" }, { status: 400 });
   }
   // データベースにツイートを保存
   const newTweet = await prisma.tweet.create({
     data: {
       content: content,
       // user や handle は、とりあえずエラーにならないようダミー文字を入れておきます
       user: "ユーザー",
       handle: "user_handle",
     },
   });
   return NextResponse.json(newTweet);
 } catch (error) {
   console.error("POSTエラー:", error);
   return NextResponse.json({ error: "ツイートの保存に失敗しました" }, { status: 500 });
 }
}
