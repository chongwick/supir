        obj = Object.new
        def obj.to_int; raise; end
        Rational(obj, obj, exception: false).should == nil
