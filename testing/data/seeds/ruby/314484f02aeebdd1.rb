    -> do
      [BasicObject.new, BasicObject.new].max
    end.should.raise(NoMethodError)
