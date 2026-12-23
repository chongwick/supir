      x92 = [0x92].pack('C').force_encoding('utf-8')
      -> { "a#{x92}b".gsub!(/[^\x00-\x7f]/u, '') }.should.raise(ArgumentError)
