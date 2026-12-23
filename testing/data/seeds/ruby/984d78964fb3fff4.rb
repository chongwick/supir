    hash_a = Hash.new { |h, k| k * 5 }
    hash_b = Hash.new(-> { raise "Should not invoke lambda" })
    hash_a.replace(hash_b)
    hash_a.default.should == hash_b.default
