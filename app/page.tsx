"use client";
import { useState, useEffect } from "react";
interface Tweet {
 id: number;
 content: string;
 createdAt: string;
}
export default function Home() {
 const [tweets, setTweets] = useState<Tweet[]>([]);
 const [text, setText] = useState("");
 useEffect(() => {
   async function fetchTweets() {
     try {
       const response = await fetch("/api/tweets", { cache: "no-store" });
       if (response.ok) {
         const data = await response.json();
         if (Array.isArray(data)) {
           setTweets(data);
         }
       }
     } catch (error) {
       console.error("ツイートの取得に失敗しました", error);
     }
   }
   fetchTweets();
 }, []);
 const handleSubmit = async (e: React.FormEvent) => {
   e.preventDefault();
   if (!text.trim()) return;
   try {
     const response = await fetch("/api/tweets", {
       method: "POST",
       headers: { "Content-Type": "application/json" },
       body: JSON.stringify({ content: text }),
     });
     if (response.ok) {
       setText("");
       window.location.reload();
     }
   } catch (error) {
     console.error("送信エラー:", error);
   }
 };
 return (
<div style={{ backgroundColor: "#000", color: "#fff", minHeight: "100vh", padding: "20px" }}>
<div style={{ maxWidth: "600px", margin: "0 auto" }}>
<h1 style={{ fontSize: "20px", fontWeight: "bold", marginBottom: "20px" }}>ホーム</h1>
<form onSubmit={handleSubmit} style={{ marginBottom: "30px" }}>
<textarea
           value={text}
           onChange={(e) => setText(e.target.value)}
           placeholder="いまどうしてる？"
           style={{ width: "100%", padding: "10px", backgroundColor: "#111", color: "#fff", border: "1px solid #333", borderRadius: "8px", resize: "none" }}
           rows={3}
         />
<button type="submit" style={{ backgroundColor: "#1d9bf0", color: "#fff", padding: "8px 16px", borderRadius: "20px", border: "none", fontWeight: "bold", cursor: "pointer", marginTop: "10px", float: "right" }}>
           ツイートする
</button>
<div style={{ clear: "both" }}></div>
</form>
<div style={{ borderTop: "1px solid #333" }}>
         {Array.isArray(tweets) && tweets.length > 0 ? (
           tweets.map((tweet) => (
<div key={tweet.id} style={{ padding: "15px", borderBottom: "1px solid #333" }}>
<p style={{ whiteSpace: "pre-wrap" }}>{tweet.content}</p>
</div>
           ))
         ) : (
<p style={{ color: "#888", textAlign: "center", marginTop: "20px" }}>まだツイートはありません</p>
         )}
</div>
</div>
</div>
 );
}