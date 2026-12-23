        arr = []
        s = +'hi'
        s.instance_variable_set(:@foo, 5)
        st = Struct.new("Brittle", :a).new
        st.instance_variable_set(:@clue, 'none')
        st.a = 0.0
        h = Hash.new('def')
        h['nine'] = 9
        a = [:a, :b, :c]
        a.instance_variable_set(:@two, 2)
        obj = [s, 10, s, s, st, a]
        obj.instance_variable_set(:@zoo, 'ant')
        proc = Proc.new { |o| arr << o; o}

        Marshal.load(
          "\x04\bI[\vI\"\ahi\a:\x06EF:\t@fooi\ni\x0F@\x06@\x06IS:\x14Struct::Brittle\x06:\x06af\x060\x06:\n@clueI\"\tnone\x06;\x00FI[\b;\b:\x06b:\x06c\x06:\t@twoi\a\x06:\t@zooI\"\bant\x06;\x00F",
          proc,
          freeze: true,
        )

        arr.should == [
          false, 5, "hi", 10, "hi", "hi", 0.0, false, "none", st,
          :b, :c, 2, a, false, "ant", ["hi", 10, "hi", "hi", st, [:a, :b, :c]],
        ]

        arr.each do |v|
          v.should.frozen?
        end

        Struct.send(:remove_const, :Brittle)
