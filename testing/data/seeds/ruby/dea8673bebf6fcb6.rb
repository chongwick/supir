    obj = Object.new
    singleton_class = obj.singleton_class

    begin
      singleton_class.foo
    rescue NoMethodError => error
      error.message.should =~ /\Aundefined method [`']foo' for class #<Class:#<Object:0x\h+>>\Z/
    end
