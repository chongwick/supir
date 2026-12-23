      def x() 1 end

      (a, b = x).should == 1
      [a, b].should == [1, nil]
