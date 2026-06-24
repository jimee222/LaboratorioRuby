class PostPolicy < ApplicationPolicy
    def index?
      true
    end
  
    def show?
      true
    end
  
    def create?
      user.present? && (user.editor? || user.admin?)
    end
  
    def update?
      user.present? && (record.author == user || user.admin?)
    end
  
    def destroy?
      update?
    end
  
    class Scope < ApplicationPolicy::Scope
      def resolve
        scope.all
      end
    end
  end