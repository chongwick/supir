      r = w = nil
      -> do
        IO.pipe do |_r, _w|
          r = _r
          w = _w
          raise RuntimeError
        end
      end.should.raise(RuntimeError)
      r.should.closed?
      w.should.closed?
