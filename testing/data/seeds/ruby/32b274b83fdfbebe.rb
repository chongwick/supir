    a = [1, 2, 3]
    enum = a.map!
    enum.should.instance_of?(Enumerator)
    enum.each{|i| "#{i}!" }
    a.should == ["1!", "2!", "3!"]
