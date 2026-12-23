begin
    verbose_bak, $VERBOSE = $VERBOSE, nil # prevent syntax warnings

    head = ['', '-', '+']
    chars = ['0', '1', '_', '9', 'f', '.']
    head.each {|h|
      6.times {|len|
        a = [h]
        len.times { a = a.product(chars).map {|x| x.join('') } }
        a.each {|s|
          next if s.empty?
          next if /\.\z/ =~ s
          next if /\A[-+]?\./ =~ s
          next if /\A[-+]?0/ =~ s
          begin
            r1 = Float(s)
          rescue ArgumentError
            r1 = :err
          end
          begin
            r2 = eval(s)
          rescue ArgumentError
            # Debug log for a random failure: ArgumentError: SyntaxError#path changed
            $stderr.puts "TestRubyLiteral#test_float failed: %p" % s
            raise
          rescue SyntaxError => e
            r2 = :err
          rescue NameError
            r2 = :err
          end
          r2 = :err if Range === r2
          s = s.inspect
          mesg = "Float(#{s}) != eval(#{s})"
          mesg << ":" << e.message if e
          assert_equal(r1, r2, mesg)
        }
      }
    }
    assert_equal(100.0, 0.0000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000100e100)

  ensure
    $VERBOSE = verbose_bak
end
