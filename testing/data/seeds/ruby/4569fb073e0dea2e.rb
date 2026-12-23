      obj = Object.new
      def obj.to_int; 1; end

      Rational(obj).should == 1r
