    c = Class.new do
      eval('def m; end', nil, "foo", 100)
    end
    c.instance_method(:m).source_location.should == ["foo", 100]
