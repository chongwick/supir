  module Include
    CONST = :INCLUDE
  end

  class Parent
    CONST = :PARENT
  end

  class Child < Parent
    def const
      CONST
    end

    new.const

    include Include
  end

  Child.new.const
