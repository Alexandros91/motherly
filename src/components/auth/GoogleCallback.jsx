import { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import { supabase } from "../../config/supabaseClient";
import ErrorMessage from "../user_page_components/ErrorMessage";

function GoogleCallback() {
  const navigate = useNavigate();
  const [error, setError] = useState('');

  useEffect(() => {
    const handleGoogleCallback = async () => {

      try {
        const { data: { session }, error: sessionError } = await supabase.auth.getSession();
        

        if (sessionError) {
          console.error("Session error:", sessionError);
          setError('Σφάλμα σύνδεσης. Παρακαλώ δοκιμάστε ξανά.');
          setTimeout(() => navigate("/login"), 2000);
          return;
        }

        if (!session) {

          const { data: { subscription } } = supabase.auth.onAuthStateChange(async (event, session) => {

            if (event === 'SIGNED_IN' && session) {
              subscription.unsubscribe();
              await processSession(session);
            } else if (event === 'SIGNED_OUT' || event === 'USER_DELETED') {
              subscription.unsubscribe();
              navigate("/login");
            } else {
              console.log('Other auth event:', event);
            }
          });

          setTimeout(() => {
            subscription.unsubscribe();
            setError('Λήξη χρόνου σύνδεσης. Παρακαλώ δοκιμάστε ξανά.');
            setTimeout(() => navigate("/login"), 2000);
          }, 10000);
        } else {
          await processSession(session);
        }
      } catch (err) {
        console.error('Google callback error:', err);
        setError('Σφάλμα: ' + err.message);
        setTimeout(() => navigate("/login"), 2000);
      }
    };

    const processSession = async (session) => {
      try {
        const user = session.user;
        const { data: existingUser, error: fetchError } = await supabase
          .from('users')
          .select('*')
          .eq('id', user.id)
          .maybeSingle();

        console.log('Database check result:', { 
          userExists: !!existingUser, 
          error: fetchError 
        });

        if (fetchError && !fetchError.message.includes('0 rows')) {
          console.error("Error checking user:", fetchError);
        }

        if (!existingUser) {
          const { error: insertError } = await supabase
            .from('users')
            .insert({
              id: user.id,
              email: user.email,
              created_at: new Date().toISOString(),
              updated_at: new Date().toISOString(),
            });

          if (insertError) {
            if (!insertError.message.includes('duplicate') && !insertError.message.includes('already exists')) {
              setError('Σφάλμα δημιουργίας χρήστη: ' + insertError.message);
              setTimeout(() => navigate("/login"), 2000);
              return;
            } else {
              console.log('User already exists (duplicate error - OK)');
            }
          }

          navigate("/onboarding");
        } else {
          
          if (existingUser.onboarding_completed) {
            navigate("/user-page");
          } else {
            navigate("/onboarding");
          }
        }
      } catch (err) {
        console.error('Process session error:', err);
        setError('Σφάλμα επεξεργασίας σύνδεσης: ' + err.message);
        setTimeout(() => navigate("/login"), 2000);
      }
    };

    handleGoogleCallback();
  }, [navigate]);

  return (
  <div
    className="min-h-screen font-sans flex items-center justify-center px-6"
    style={{
      background: "linear-gradient(135deg, #D3DFF2 0%, #F6DCE7 50%, #D3DFF2 100%)",
    }}
  >
    <div className="w-full max-w-md">
      <div 
        className="rounded-3xl shadow-2xl p-8 text-center"
        style={{
          background: "rgba(255,255,255,0.8)",
          backdropFilter: "blur(10px)",
        }}
      >
        {error && <ErrorMessage message={error} />}
        
        {!error && (
          <>
            <div 
              className="inline-block animate-spin rounded-full h-12 w-12 border-b-2 mb-4"
              style={{ borderColor: "#E8B4C8" }}
            ></div>
            <p className="text-lg" style={{ color: "#5A6B8C" }}>
              Σύνδεση με Google...
            </p>
            <p className="text-sm mt-2" style={{ color: "#7B8AAA" }}>
              Παρακαλώ περίμενε
            </p>
          </>
        )}
      </div>
    </div>
  </div>
);
}

export default GoogleCallback;