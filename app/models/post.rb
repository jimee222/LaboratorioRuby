class Post < ApplicationRecord
  belongs_to :author,
             class_name: "User",
             inverse_of: :posts

  has_many :comments, dependent: :destroy

  validates :title,
            presence: true,
            length: { maximum: 120 }

  validates :excerpt,
            presence: true,
            length: { maximum: 280 }

  validates :body, presence: true

  scope :recent_first, -> { order(created_at: :desc) }
end