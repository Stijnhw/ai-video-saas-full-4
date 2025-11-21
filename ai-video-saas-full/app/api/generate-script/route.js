import { supabase } from "@/lib/supabase";
import OpenAI from "openai";

export async function POST(req) {
  try {
    const { userId, topic } = await req.json();

    if (!userId || !topic) {
      return Response.json(
        { error: "Missing required fields (userId, topic)" },
        { status: 400 }
      );
    }

    // Supabase example
    const { data, error } = await supabase
      .from("users")
      .select("*")
      .eq("id", userId)
      .single();

    if (error) return Response.json({ error: error.message }, { status: 500 });

    // TODO: Gen script via OpenAI

    return Response.json({ success: true });
  } catch (err) {
    return Response.json({ error: err.message }, { status: 500 });
  }
}