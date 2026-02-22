import { supabase } from "../config/supabaseClient";

export const profileService = {
  updateUserProfile: async (userId, profileData) => {
    const { data, error } = await supabase
      .from('users')
      .update({
        name: profileData.name,
        is_pregnant: profileData.is_pregnant,
        is_mother: profileData.is_mother,
        last_period_date: profileData.last_period_date || null,
        baby_birth_date: profileData.baby_birth_date || null,
        mother_birth_date: profileData.mother_birth_date || null,
        city: profileData.city || null,
        area: profileData.area || null,
        profession: profileData.profession || null,
        interests: profileData.interests || null,
        special_groups: profileData.special_groups || null,
        onboarding_completed: profileData.onboarding_completed,
        updated_at: new Date(),
      })
      .eq('id', userId);

    if (error) throw error;
    return data;
  },

  getUserProfile: async (userId) => {
    const { data, error } = await supabase
      .from('users')
      .select('*')
      .eq('id', userId)
      .single();

    if (error) throw error;
    return data;
  },

  checkOnboardingStatus: async (userId) => {
    const { data, error } = await supabase
      .from('users')
      .select('onboarding_completed')
      .eq('id', userId)
      .single();

    if (error) throw error;
    return data?.onboarding_completed || false;
  },
  completePregnancy: async (userId, becameMother) => {
  const { data, error } = await supabase
    .from('users')
    .update({
      is_pregnant: false,
      is_mother: becameMother,
      updated_at: new Date(),
    })
    .eq('id', userId);

  if (error) throw error;
  return data;
},
};

