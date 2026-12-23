      def f
        1.times { 1.times {return true}; false}; false
      end
      f.should == true
