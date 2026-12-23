    klass = Class.new
    obj = klass.new
    def obj.to_s
      "to_s"
    end
    def obj.inspect
      "inspect"
    end
    sclass = obj.singleton_class
    sclass.to_s.should =~ /\A#<Class:#<#{Regexp.escape klass.to_s}:0x\h+>>\z/
