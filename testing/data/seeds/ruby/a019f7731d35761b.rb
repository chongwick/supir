    'set last match' =~ /set last (.*)/
    [:a, 'b', 'z', :c, 42, nil].grep_v(/[a-d]/).should == ['z', 42, nil]
    $1.should == 'match'

    o = Object.new
    def o.to_str
      'hello'
    end
    [o].grep_v(/mm/).first.should.equal?(o)
