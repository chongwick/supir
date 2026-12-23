    def self.yield_size(*args)
      yield args.size
      flunk "break should exit the proc call"
    end

    pr = method(:yield_size).to_proc
    args = Array.new(256, :a)
    result = [
      :before,
      pr.call(:a) { |size| break size },
      pr.call(*args) { |size| break size },
    ]
    assert_equal([:before, 1, args.size], result)
