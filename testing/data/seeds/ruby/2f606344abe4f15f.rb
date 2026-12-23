    -> { ("foo" < 7) }.should.raise(ArgumentError) { |e|
      e.message.should.include? "String with 7 failed"
    }
