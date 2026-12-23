    a = BasicObject.new
    a.instance_exec(1) { |b| b }.should.equal?(1)
