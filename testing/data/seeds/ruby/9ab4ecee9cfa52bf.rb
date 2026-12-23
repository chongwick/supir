    p = proc { true }
    p.curry.should.instance_of?(Proc)
