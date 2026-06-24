module Users
    class SessionsController < Devise::SessionsController
      def new
        return redirect_to posts_path if user_signed_in?
  
        render inertia: "Sessions/New"
      end
  
      def create
        user = User.find_for_database_authentication(
          email: params.dig(:user, :email)
        )
  
        if user&.valid_password?(params.dig(:user, :password))
          sign_in(:user, user)
  
          redirect_to posts_path,
                      notice: "Bienvenido al Atlas, #{user.name}."
        else
          redirect_to new_user_session_path,
                      inertia: {
                        errors: {
                            "user.email": "El correo o la contraseña no son válidos."
                          },
                          "user.password": "El correo o la contraseña no son válidos."
                      },
                      alert: "No pudimos iniciar la sesión."
        end
      end
  
      def destroy
        sign_out(:user)
  
        redirect_to posts_path,
                    notice: "Sesión cerrada."
      end
    end
  end