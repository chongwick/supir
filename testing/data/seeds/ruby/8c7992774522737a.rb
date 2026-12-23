    klass = Class.new
    instance = klass.new

    begin
      instance.bar
    rescue NoMethodError => error
      error.message.should =~ /\Aundefined method [`']bar' for an instance of #<Class:0x\h+>\Z/
    end
