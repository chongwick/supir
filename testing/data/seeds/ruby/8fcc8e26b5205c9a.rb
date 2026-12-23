    klass = Class.new(RuntimeError)
    klass.new("").detailed_message.should =~ /\A#<Class:0x\h+>\z/
