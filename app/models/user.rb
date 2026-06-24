class User < ApplicationRecord
  devise :database_authenticatable,
         :rememberable,
         :validatable

  has_many :posts,
           foreign_key: :author_id,
           inverse_of: :author,
           dependent: :restrict_with_error

  has_many :comments, dependent: :destroy

  validates :name, presence: true

  validates :role,
            inclusion: {
              in: %w[explorer editor admin]
            }

  def editor?
    role == "editor"
  end

  def admin?
    role == "admin"
  end
end