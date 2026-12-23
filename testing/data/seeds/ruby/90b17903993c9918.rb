    obj = BasicObject.new

    -> { "#{obj}" }.should.raise(NoMethodError)
