      th = Thread.new {}
      th.join
      -> { th.fetch(:cat) }.should.raise(KeyError)
