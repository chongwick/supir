    c = Class.new do
      eval('def self.m; end', nil, "foo", 100)
    end
    c.method(:m).source_location.should == ["foo", 100]
