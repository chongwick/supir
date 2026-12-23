    struct = Struct.new(:a)
    def struct.name; "A"; end

    struct.new("").to_s.should == '#<struct a="">'
