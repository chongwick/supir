        remains_lazy = (0..Float::INFINITY).lazy.chunk { |n| n }
        remains_lazy.chunk { |n| n }.first(2).size.should == 2
