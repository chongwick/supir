    origin = "this is a string"
    dynamic = %w(this is a string).join(' ')

    origin.should_not.equal?(dynamic)
    (-origin).should.equal?(-dynamic)
