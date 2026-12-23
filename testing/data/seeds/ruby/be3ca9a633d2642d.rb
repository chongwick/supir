  class Container
    CONST = 1

    def const
      CONST
    end

    def self.const_missing(name)
      'missing'
    end

    new.const
    remove_const :CONST
  end

  Container.new.const
