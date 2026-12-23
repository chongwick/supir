    Hash.new(5).should.empty?
    Hash.new { 5 }.should.empty?
    Hash.new { |hsh, k| hsh[k] = k }.should.empty?
