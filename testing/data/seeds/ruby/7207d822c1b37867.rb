    obj = {first: 1, second: 2, third: 3}
    -> { Marshal.load(Marshal.dump(obj)[0, 5]) }.should.raise(ArgumentError, "marshal data too short")
