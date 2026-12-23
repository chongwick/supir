    klass = Module.new do
      define_singleton_method :a do
        42
      end
      define_singleton_method(:b, -> x { 2*x })
    end

    klass.a.should == 42
    klass.b(10).should == 20
