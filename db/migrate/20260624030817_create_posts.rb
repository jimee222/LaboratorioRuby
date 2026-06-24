# frozen_string_literal: true

class CreatePosts < ActiveRecord::Migration[8.1]
  def change
    create_table :posts do |t|
      t.string :title, null: false
      t.string :excerpt, null: false
      t.text :body, null: false
      t.boolean :published, null: false, default: false

      t.references :author,
                   null: false,
                   foreign_key: { to_table: :users }

      t.timestamps
    end
  end
end
