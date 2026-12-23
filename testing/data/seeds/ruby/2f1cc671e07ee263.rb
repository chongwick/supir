    klass = Class.new

    begin
      klass.foo
    rescue NoMethodError => error
      error.message.should =~ /\Aundefined method [`']foo' for class #<Class:0x\h+>\Z/
    end
