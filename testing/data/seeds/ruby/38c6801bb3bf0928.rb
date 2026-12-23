      p = Proc.new { |a, b| [a, b] }
      p.call(1, 2).should == [1, 2]
      p.call([1, 2]).should == [1, 2]
      p.call([1, 2, 3]).should == [1, 2]
      p.call([1, 2, 3], 4).should == [[1, 2, 3], 4]
