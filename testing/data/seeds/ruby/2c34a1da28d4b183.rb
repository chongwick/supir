    IO.pipe do |r, w|
      w.sync = false
      w.write("buffered")

      # Enabling sync marks the write buffer as non-authoritative, so close
      # must abandon the pending bytes rather than replaying them.
      w.sync = true
      assert_nothing_raised { w.close }

      assert_equal("", r.read)
    end
