    symbol_proc = :+.to_proc
    klass = Class.new do
      define_method :foo, &symbol_proc
    end
    klass.new.foo(1, 2).should == 3
