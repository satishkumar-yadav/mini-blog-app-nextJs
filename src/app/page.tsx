//  app - page.tsx
"use client";
import { useEffect, useState } from "react";

type Info = {
  name: string;
  author: string;
};

 export default function Home() {
  const [info, setInfo] = useState<Info | null>(null);

  useEffect(() => {
    fetch("/api/info")
      .then((res) => res.json())
      .then(setInfo);
  }, []);

  return (
    <div className="text-center py-8">
      <h1 className="text-3xl mb-4">Welcome to the Mini Blog App!</h1>
      {info && (
        <div>
          <p>
            <b>Name:</b> {info.name} | <b>Author:</b> {info.author}
          </p>
        </div>
      )}
      <div>
        Last Updated:{" "}
        {new Date().toLocaleString("en-IN", { timeZone: "Asia/Kolkata" })} IST
      </div>
    </div>
  );
}


 



 




