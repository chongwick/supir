    -> do
      [BasicObject.new, BasicObject.new].min
    end.should.raise(NoMethodError)
