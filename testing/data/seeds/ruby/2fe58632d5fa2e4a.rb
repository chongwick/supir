        obj = Object.new
        def obj.to_int; raise; end
        Rational(obj, exception: false).should == nil
