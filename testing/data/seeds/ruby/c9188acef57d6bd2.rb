    obj = Object.new
    p = proc { |id| }
    p2 = p.dup

    ret = ObjectSpace.define_finalizer(obj, p)
    ret.should == [0, p]
    ret[1].should.equal?(p)

    ret = ObjectSpace.define_finalizer(obj, p2)
    ret.should == [0, p]
    ret[1].should.equal?(p)
