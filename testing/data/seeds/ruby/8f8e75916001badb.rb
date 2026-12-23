    str = 'aac'
    re = '^([ab]{1,3})(a?)*$'
    100.times do
      assert !Regexp.new(re).match?(str)
    end
