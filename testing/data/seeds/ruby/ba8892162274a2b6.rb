        obj = Object.new
        def obj.to_int; raise; end
        Rational(obj, 1, exception: false).should == nil
