    klass = Class.new { def self.name; "MyClass"; end }

    begin
      klass.foo
    rescue NoMethodError => error
      error.message.should =~ /\Aundefined method [`']foo' for class MyClass\Z/
    end
