    enum = "abca".gsub!(/a/)
    enum.should.instance_of?(Enumerator)
    enum.to_a.should == ["a", "a"]
