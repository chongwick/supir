    obj = Object.new
    def obj.to_str() "foo" end

    new_class = Class.new { define_method(obj, -> { :called }) }
    new_class.new.foo.should == :called
