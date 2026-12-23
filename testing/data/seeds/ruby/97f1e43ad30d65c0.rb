    -> do
      Module.new do
        refine("foo") {}
      end
    end.should.raise(TypeError, "wrong argument type String (expected Class or Module)")
