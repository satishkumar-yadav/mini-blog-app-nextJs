//  pages/api - info.ts
import type { NextApiRequest, NextApiResponse } from "next";

export default function handler( req: NextApiRequest, res: NextApiResponse<{ name: string; author: string }> ) {
  res.status(200).json({
    name: "Mini Blog App",
    author: "Intern",
  });
}
