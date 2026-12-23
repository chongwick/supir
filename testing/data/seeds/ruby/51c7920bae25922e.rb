      IO.pipe do |r, w|
        r.should.is_a?(IO)
        w.should.is_a?(IO)
      end
