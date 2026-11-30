
const SUPABASE_URL = "https://kvhuuqugqiqgvpobzmgg.supabase.co";

const SUPABASE_KEY = "sb_publishable_jjihEK04RQQ8j9n-ZJNPQA_bd_N-hv-";

const supabaseClient = window.supabase.createClient(
  SUPABASE_URL,
  SUPABASE_KEY
);

console.log("GB Marketplace Supabase Connected");
supabaseClient
  .from("products")
  .select("id")
  .limit(1)
  .then(({ data, error }) => {
    if (error) {
      console.error("Supabase Error:", error.message);
    } else {
      console.log("GB Marketplace Database Connected Successfully!");
    }
  });
