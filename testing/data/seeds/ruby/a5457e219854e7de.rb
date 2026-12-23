      obj = Object.new
      def obj.to_r; 1/2r; end

      Rational(obj).should == 1/2r
