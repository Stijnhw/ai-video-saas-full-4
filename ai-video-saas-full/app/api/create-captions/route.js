import OpenAI from "openai";
import { supabase } from "@/lib/supabase";

export async function POST(req) {
  try {
    const body = await req.json();
    const { audioUrl, userId } = body;

    if (!audioUrl || !userId) {
      return Response.json(
        { error: "Missing required fields (audioUrl, userId)" },
        { status: 400 }
      );
    }

    // Voorbeeld: haal user info op
    const { data, error } = await supabase
      .from("users")
      .select("*")
      .eq("id", userId)
      .single();

    if (error) {
      return Response.json({ error: error.message }, { status: 500 });
    }

    // TODO: OpenAI transcript code hier
    return Response.json({ success: true });
  } catch (err) {
    return Response.json({ error: err.message }, { status: 500 });
  }
}
