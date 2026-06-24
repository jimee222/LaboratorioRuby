class PostsController < ApplicationController
  before_action :authenticate_user!, except: %i[index show]
  before_action :set_post, only: %i[show edit update destroy]

  def index
    posts = policy_scope(Post)
      .includes(:author)
      .recent_first

    render inertia: "Posts/Index", props: {
      posts: posts.map { |post| post_payload(post) },
      canCreatePost: policy(Post).create?
    }
  end

  def show
    authorize @post

    render inertia: "Posts/Show", props: {
      post: post_details_payload(@post),
      comments: comments_payload(@post),
      permissions: {
        update: policy(@post).update?,
        destroy: policy(@post).destroy?
      }
    }
  end

  def new
    post = Post.new
    authorize post

    render inertia: "Posts/New", props: {
      post: post_form_payload(post)
    }
  end

  def edit
    authorize @post

    render inertia: "Posts/Edit", props: {
      post: post_form_payload(@post)
    }
  end

  def create
    post = current_user.posts.build(post_params)
    authorize post

    if post.save
      redirect_to post_path(post),
                  notice: "Reporte creado correctamente."
    else
      redirect_to new_post_path,
                  inertia: {
                    errors: post.errors.to_hash
                  },
                  alert: "Revisa los datos del formulario."
    end
  end

  def update
    authorize @post

    if @post.update(post_params)
      redirect_to post_path(@post),
                  notice: "Reporte actualizado correctamente."
    else
      redirect_to edit_post_path(@post),
                  inertia: {
                    errors: @post.errors.to_hash
                  },
                  alert: "Revisa los datos del formulario."
    end
  end

  def destroy
    authorize @post
    @post.destroy

    redirect_to posts_path,
                notice: "Reporte eliminado correctamente."
  end

  private

  def set_post
    @post = Post.includes(:author, comments: :user).find(params[:id])
  end

  def post_params
    params.require(:post).permit(
      :title,
      :excerpt,
      :body,
      :published
    )
  end

  def post_payload(post)
    {
      id: post.id,
      title: post.title,
      excerpt: post.excerpt,
      published: post.published,
      createdAt: post.created_at.iso8601,
      author: {
        id: post.author.id,
        name: post.author.name
      }
    }
  end

  def post_details_payload(post)
    post_payload(post).merge(
      body: post.body
    )
  end

  def post_form_payload(post)
    {
      id: post.id,
      title: post.title.to_s,
      excerpt: post.excerpt.to_s,
      body: post.body.to_s,
      published: post.published || false
    }
  end

  def comments_payload(post)
    post.comments.order(created_at: :asc).map do |comment|
      {
        id: comment.id,
        body: comment.body,
        createdAt: comment.created_at.iso8601,
        user: {
          id: comment.user.id,
          name: comment.user.name
        }
      }
    end
  end
end