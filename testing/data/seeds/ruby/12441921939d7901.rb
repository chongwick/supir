    IO.pipe do |r, w|
      w.sync = true
      payload = "x" * 200_000
      reader = Thread.new { r.read }
      w.write(payload)
      w.close
      assert_equal(payload, reader.value)
    end
