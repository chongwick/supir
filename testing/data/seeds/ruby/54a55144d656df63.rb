    h = {'one' => {'two' => {'three' => 0}}}
    -> { Marshal.dump(h, 3) }.should.raise(ArgumentError)
    -> { Marshal.dump([h], 4) }.should.raise(ArgumentError)
    -> { Marshal.dump([], 0) }.should.raise(ArgumentError)
    -> { Marshal.dump([[[]]], 1) }.should.raise(ArgumentError)
