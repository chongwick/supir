    receiver = Object.new

    -> {
      receiver.doesnt_exist
    }.should.raise(NameError) {|e| e.receiver.should.equal?(receiver) }
