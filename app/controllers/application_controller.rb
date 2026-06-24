class ApplicationController < ActionController::Base
  allow_browser versions: :modern

  include Pundit::Authorization

  inertia_share do
    {
      currentUser: current_user_payload,
      flash: {
        notice: flash[:notice],
        alert: flash[:alert]
      }
    }
  end

  rescue_from Pundit::NotAuthorizedError,
              with: :user_not_authorized

  private

  def current_user_payload
    return unless current_user

    current_user.as_json(
      only: %i[id name email role]
    )
  end

  def user_not_authorized
    destination = request.referer.presence || posts_path

    redirect_to destination,
                alert: "No tienes permiso para realizar esta acción."
  end
end