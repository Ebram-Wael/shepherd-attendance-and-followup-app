import AsyncStorage from "@react-native-async-storage/async-storage";
import { Image } from "react-native";
import { supabase } from "../src/lib/supabase";

export const imagesService = {

  async uploadPersonImage(personId: string, imageUri: string) {
    try {
      const response = await fetch(imageUri);
      const blob = await response.blob();


      const fileName = `${personId}.webp`;
      const { error: uploadError } = await supabase.storage
        .from("avatars")
        .upload(`${personId}/${fileName}`, blob, {
          contentType: "image/webp",
          upsert: true,
        });

      if (uploadError) throw uploadError;


      const { data: urlData } = supabase.storage
        .from("avatars")
        .getPublicUrl(`${personId}/${fileName}`);

      const { error: updateError } = await supabase
        .from("persons")
        .update({
          image_url: urlData.publicUrl,
          image_storage_path: `avatars/${personId}/${fileName}`,
          image_upload_date: new Date().toISOString(),
        })
        .eq("id", personId);

      if (updateError) throw updateError;

      return { success: true, imageUrl: urlData.publicUrl };
    } catch (error: any) {
      return { success: false, error: error.message };
    }
  },


  async deletePersonImage(personId: string) {
    try {

      const { error: deleteError } = await supabase.storage
        .from("avatars")
        .remove([`${personId}/`]);


      const { error: updateError } = await supabase
        .from("persons")
        .update({
          image_url: null,
          has_image: false,
        })
        .eq("id", personId);

      if (updateError) throw updateError;
      return { success: true };
    } catch (error: any) {
      return { success: false, error: error.message };
    }
  },

  async cacheImages(persons: any[]) {
    try {
      const cache = await AsyncStorage.getItem("image_cache");
      const cached = cache ? JSON.parse(cache) : {};

      persons.forEach((person) => {
        if (person.image_url && !cached[person.id]) {
          Image.prefetch(person.image_url);
          cached[person.id] = true;
        }
      });

      await AsyncStorage.setItem("image_cache", JSON.stringify(cached));
      return { success: true };
    } catch (error: any) {
      return { success: false, error: error.message };
    }
  },
};
