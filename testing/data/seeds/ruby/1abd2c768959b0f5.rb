      -> do
        Marshal.load("\x04\bo:\tFile\001\001:\001\005@path\"\x10/etc/passwd")
      end.should.raise(ArgumentError)
