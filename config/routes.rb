Rails.application.routes.draw do
  get "up" => "rails/health#show", as: :rails_health_check

  root "posts#index"

  devise_for :users,
             controllers: {
               sessions: "users/sessions"
             },
             skip: %i[
               registrations
               passwords
               confirmations
               unlocks
             ]

  resources :posts

  get "guide", to: "guide#show", as: :guide
end