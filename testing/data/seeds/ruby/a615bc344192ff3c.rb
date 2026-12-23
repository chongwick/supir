    subclass = Class.new(Time)
    instance = subclass.at(0)
    instance.class.should.equal? subclass
    instance.ceil.should.instance_of?(Time)
