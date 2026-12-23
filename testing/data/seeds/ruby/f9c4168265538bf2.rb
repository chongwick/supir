        x96 = ([150].pack('C')).force_encoding('utf-8')
        -> { /(.).(.)/.match("Hello, #{x96} world!", -1) }.should.raise(ArgumentError)
