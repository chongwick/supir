    [4, 100].each do |n|
      wm = ObjectSpace::WeakMap.new
      keys = n.times.map { Object.new }
      keys.each { |k| wm[k] = k }
      added = []
      seen = []
      wm.each do |k, v|
        seen << k
        if seen.size == n / 2
          wm.delete(k)
          64.times { o = Object.new; added << o; wm[o] = o }
        end
      end
      assert_equal(keys, seen, "with #{n} entries")
    end
