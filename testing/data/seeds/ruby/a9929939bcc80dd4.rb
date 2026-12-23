    cls1 = Class.new { def foo(&b); b; end }
    cls2 = Class.new(cls1) { def foo; super { break 1 }.call; end }

    -> do
      cls2.new.foo
    end.should.raise(LocalJumpError)
