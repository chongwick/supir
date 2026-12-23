      def x(a) a end

      (a, b = x []).should == []
      [a, b].should == [nil, nil]
