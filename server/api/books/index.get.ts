import { serverSupabaseClient } from "#supabase/server";
export default defineEventHandler(async (event) => {
  // handle GET requests for the `.../api/books` endpoint

  try {
    const client = await serverSupabaseClient(event);
    const { data, error } = await client
      .from("books")
      .select(`
        id,
        title,
        author,
        isbn,
        library_code,
        category:categories(name)
      `)
      .order("created_at", { ascending: false });

    if (error) throw error;
    return {
      data,
      message: "Books Fetched Successfully",
      success: true,
      error: null,
    };
  } catch (error: any) {
    return {
      error: error.message,
      success: false,
      data: null,
      message: "Something went wrong",
    };
  }
});
