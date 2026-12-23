    subclass = Class.new(Time)
    instance = subclass.at(0)
    instance.class.should.equal? subclass
    instance.floor.should.instance_of?(Time)
