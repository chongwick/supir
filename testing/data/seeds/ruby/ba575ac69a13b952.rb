        enum = Enumerator.new do |y|
          y << 1 << 2
        end
        enum.to_a.should == [1, 2]
