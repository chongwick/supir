    class DefineMethodSpecClass
      define_method(:block_test1) { self }
      define_method(:block_test2, &-> { self })
    end

    o = DefineMethodSpecClass.new
    o.block_test1.should == o
    o.block_test2.should == o
