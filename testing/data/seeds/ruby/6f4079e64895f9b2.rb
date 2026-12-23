    expected_file = 'speccing.rb'
    -> {
      eval('if true', TOPLEVEL_BINDING, expected_file, -100)
    }.should.raise(SyntaxError) { |e|
      e.message.should =~ /#{expected_file}:-100:.+/
    }
