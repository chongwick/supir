    Class.new do
      (attr :foo, 'bar').should == [:foo, :bar]
      (attr :baz, false).should == [:baz]
      (attr :qux, true).should == [:qux, :qux=]
    end
