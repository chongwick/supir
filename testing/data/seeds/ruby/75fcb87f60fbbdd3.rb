    -> { "%s %1$s" % "foo" }.should.raise(ArgumentError)
    -> { "%1$s %s" % "foo" }.should.raise(ArgumentError)

    -> { "%s %2$s" % ["foo", "bar"] }.should.raise(ArgumentError)
    -> { "%2$s %s" % ["foo", "bar"] }.should.raise(ArgumentError)

    -> { "%*2$s" % [5, 5, 5]     }.should.raise(ArgumentError)
    -> { "%*.*2$s" % [5, 5, 5]   }.should.raise(ArgumentError)
    -> { "%*2$.*2$s" % [5, 5, 5] }.should.raise(ArgumentError)
    -> { "%*.*2$s" % [5, 5, 5]   }.should.raise(ArgumentError)
