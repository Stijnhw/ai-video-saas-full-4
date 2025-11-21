import { supabase } from "@/lib/supabase";
import ffmpegPath from "ffmpeg-static";
import { spawn } from "child_process";

export async function POST(req) {
  try {
    const { userId, assets } = await req.json();

    if (!userId || !assets) {
      return Response.json(
        { error: "Missing required fields (userId, assets)" },
        { status: 400 }
      );
    }

    const { data, error } = await supabase
      .from("users")
      .select("*")
      .eq("id", userId)
      .single();

    if (error) {
      return Response.json({ error: error.message }, { status: 500 });
    }

    // TODO: ffmpeg video output
    return Response.json({ success: true });
  } catch (err) {
    return Response.json({ error: err.message }, { status: 500 });
  }
}