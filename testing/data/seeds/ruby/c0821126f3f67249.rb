  class Container
    CONST1 = 1

    def self.const_missing(name)
      'missing'
    end
  end

  def const1
    Container::CONST1
  end

  const1

  begin
    Container.private_constant :CONST1, :CONST2
  rescue NameError
  end

  const1
