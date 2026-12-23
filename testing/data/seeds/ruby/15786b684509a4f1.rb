    klass = Class.new { def self.name; "MyClass"; end }
    instance = klass.new

    begin
      instance.bar
    rescue NoMethodError => error
      error.message.should =~ /\Aundefined method [`']bar' for an instance of MyClass\Z/
    end
