import { supabase } from "@/src/lib/supabase";

export const notificationsService = {

    async getNotifications(personId: string, unreadOnly = false) {
        try {
            let qry = supabase
                .from('notifications')
                .select('*')
                .eq('recipient_person_id', personId)
                .order('created_at', { ascending: false });

            if (unreadOnly) {
                qry = qry.eq('is_read', false);
            }

            const { data, error } = await qry.limit(50);
            if (error) throw error;
            return { success: true, notifications: data };
        } catch (error: any) {
            return { success: false, error: error.message };
        }
    },


    async createNotification(recipientId: string, title: string, body: string, type = 'general') {
        try {
            const { error } = await supabase
                .from('notifications')
                .insert([
                    {
                        recipient_person_id: recipientId,
                        title,
                        body,
                        type,
                    },
                ]);

            if (error) throw error;
            return { success: true };
        } catch (error: any) {
            return { success: false, error: error.message };
        }
    },

    async markAsRead(notificationId: string) {
        try {
            const { error } = await supabase
                .from('notifications')
                .update({ is_read: true })
                .eq('id', notificationId);

            if (error) throw error;
            return { success: true };
        } catch (error: any) {
            return { success: false, error: error.message };
        }
    },


    async deleteNotification(notificationId: string) {
        try {
            const { error } = await supabase
                .from('notifications')
                .delete()
                .eq('id', notificationId);

            if (error) throw error;
            return { success: true };
        } catch (error: any) {
            return { success: false, error: error.message };
        }
    },
};