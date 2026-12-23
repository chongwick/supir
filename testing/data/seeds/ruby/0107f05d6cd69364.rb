    rs = []
    2.times do |i|
      rs << /foo/
    end
    rs[0].should.equal?(rs[1])
