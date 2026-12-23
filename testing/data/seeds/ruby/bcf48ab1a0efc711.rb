    -> do
      Module.new.const_set("થBB", 1)
    end.should.raise(NameError, /wrong constant name/)
