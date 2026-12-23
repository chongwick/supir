      proc do |a, (*), b|
        [a, b]
      end.call([1, 2, 3]).should == [1, 3]
