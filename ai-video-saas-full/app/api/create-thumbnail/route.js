import OpenAI from "openai";
import { supabase } from "@/lib/supabase";

export async function POST(req) {
  try {
    const body = await req.json();
    const { userId, prompt } = body;

    if (!userId || !prompt) {
      return Response.json(
        { error: "Missing required fields (userId, prompt)" },
        { status: 400 }
      );
    }

    // Voorbeeld: check user
    const { data, error } = await supabase
      .from("users")
      .select("id")
      .eq("id", userId)
      .single();

    if (error) return Response.json({ error: error.message }, { status: 500 });

    // TODO: OpenAI image gen hier
    return Response.json({ success: true });
  } catch (err) {
    return Response.json({ error: err.message }, { status: 500 });
  }
}