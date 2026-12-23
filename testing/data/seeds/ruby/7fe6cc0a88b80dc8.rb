    expected = 'speccing.rb'
    -> {
      eval('if true', TOPLEVEL_BINDING, expected)
    }.should.raise(SyntaxError) { |e|
      e.message.should =~ /#{expected}:1:.+/
    }
