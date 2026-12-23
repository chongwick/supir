    klass = Class.new
    obj = klass.new
    sclass = obj.singleton_class
    sclass.to_s.should == "#<Class:#{obj}>"
    sclass.to_s.should =~ /\A#<Class:#<#{klass}:0x\h+>>\z/
    sclass.to_s.should =~ /\A#<Class:#<#<Class:0x\h+>:0x\h+>>\z/
