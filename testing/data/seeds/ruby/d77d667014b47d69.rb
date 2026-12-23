    c = Class.new
    c.to_s.should =~ /\A#<Class:0x\h+>\z/
