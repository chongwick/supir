        obj = Object.new
        def obj.to_r; raise; end
        Rational(obj, obj, exception: false).should == nil
