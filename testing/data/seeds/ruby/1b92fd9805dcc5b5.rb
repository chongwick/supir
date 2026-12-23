    m = Module.new do
      const_set :A, "A"
    end
    m.const_get("A").should == "A"
