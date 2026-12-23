    IO.pipe do |r, w|
      w.sync = false
      w.write("data")
      w.close
      assert_equal("data", r.read)
    end
