class GuideController < ApplicationController
    def show
      render inertia: "Guide/Show"
    end
  end