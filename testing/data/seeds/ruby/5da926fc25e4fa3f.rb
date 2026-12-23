  class Container
    CONST = 1

    def self.const_missing(name)
      'missing'
    end
  end

  def const
    Container::CONST
  end

  const

  Container.private_constant :CONST

  const
