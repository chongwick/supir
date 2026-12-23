    cls1 = Class.new
    cls1.const_set :Foo, true
    cls2 = Class.new(cls1)

    -> do
      cls2.send :private_constant, :Foo
    end.should.raise(NameError)
