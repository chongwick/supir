    ary = []
    2.times do
      ary.push(1..3)
    end
    ary[0].should.equal?(ary[1])
