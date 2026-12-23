      def a; 1; end
      proc { |a=a()| a }.call.should == 1
