    'set last match' =~ /set last (.*)/
    [:a, 'b', 'z', :c, 42, nil].grep(/[a-d]/).should == [:a, 'b', :c]
    $1.should == 'match'

    o = Object.new
    def o.to_str
      'hello'
    end
    [o].grep(/ll/).first.should.equal?(o)
