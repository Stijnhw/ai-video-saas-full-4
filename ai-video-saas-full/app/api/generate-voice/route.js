import OpenAI from "openai";
import { supabase } from "@/lib/supabase";

export async function POST(req) {
  try {
    const { userId, text } = await req.json();

    if (!userId || !text) {
      return Response.json(
        { error: "Missing required fields (userId, text)" },
        { status: 400 }
      );
    }

    // Check user
    const { data, error } = await supabase
      .from("users")
      .select("*")
      .eq("id", userId)
      .single();

    if (error) return Response.json({ error: error.message }, { status: 500 });

    // TODO: Gen voice here
    return Response.json({ success: true });
  } catch (err) {
    return Response.json({ error: err.message }, { status: 500 });
  }
}