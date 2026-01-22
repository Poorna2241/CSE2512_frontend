
import { createClient } from "@supabase/supabase-js";

const supabase = createClient(
	import.meta.env.VITE_SUPABASE_URL,
	import.meta.env.VITE_SUPABASE_KEY
);

export default async function uploadFile(file) {
	const timeStamp = Date.now();
	const fileName = `${timeStamp}_${file.name}`;

	const { data, error } = await supabase.storage
		.from("images")
		.upload(fileName, file);

	if (error) {
		console.error("SUPABASE UPLOAD ERROR:", error);
		throw error;
	}

	const { data: publicData } = supabase.storage
		.from("images")
		.getPublicUrl(fileName);

	return publicData.publicUrl;
}

