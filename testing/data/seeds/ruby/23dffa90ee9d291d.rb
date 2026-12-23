    input  = 'foo'.freeze
    output = -input

    output.should.equal?(input)
    output.should.frozen?
