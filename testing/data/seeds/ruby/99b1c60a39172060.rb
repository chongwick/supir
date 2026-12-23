    cls1 = Class.new { def foo; yield; end }
    cls2 = Class.new(cls1) { def foo; super { break 1 }; end }

    -> do
      cls2.new.foo.should == 1
    end.should_not.raise
