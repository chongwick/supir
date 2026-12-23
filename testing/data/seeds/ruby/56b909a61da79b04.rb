        obj = Object.new
        def obj.to_r; raise; end
        Rational(obj, 1, exception: false).should == nil
