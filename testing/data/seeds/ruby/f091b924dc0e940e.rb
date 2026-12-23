    str = 'test1-test2-test3-test4-test_5'
    re = '^([0-9a-zA-Z\-/]*){1,256}$'
    100.times do
      assert !Regexp.new(re).match?(str)
    end
