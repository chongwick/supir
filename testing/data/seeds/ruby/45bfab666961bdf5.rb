    ["", "abcd", "THX1138"].each do |s|
      s = +s
      r = s.dup.succ!
      s.succ!.should.equal?(s)
      s.should == r
    end
